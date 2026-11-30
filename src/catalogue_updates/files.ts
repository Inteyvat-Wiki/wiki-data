import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import ts from 'typescript';
import type { CataloguePlan } from './planner';
import { versionParts } from './version';

export function readBaseline(directory: string): string {
    const filename = catalogueFile(directory, 'version.js');
    const source = fs.readFileSync(filename, 'utf8');
    const file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const declarations = file.statements.filter(ts.isVariableStatement).flatMap(statement => [...statement.declarationList.declarations])
        .filter(declaration => ts.isIdentifier(declaration.name) && declaration.name.text === 'version');
    const value = declarations.length === 1 ? declarations[0]!.initializer : undefined;
    if (!value || !ts.isStringLiteral(value) || !versionParts(value.text)) throw new Error('src/data/version.js must declare a numeric major.minor version string');
    return value.text;
}

export function catalogueFile(directory: string, filename: string): string {
    if (!/^[a-z_]+\.js$/.test(filename)) throw new Error('Unsafe catalogue filename');
    const root = fs.lstatSync(directory);
    if (root.isSymbolicLink() || !root.isDirectory()) throw new Error('Catalogue directory must be a regular directory');
    const target = path.resolve(directory, filename);
    if (path.dirname(target) !== path.resolve(directory)) throw new Error('Catalogue is outside the selected directory');
    const stat = fs.lstatSync(target);
    if (stat.isSymbolicLink() || !stat.isFile()) throw new Error(`Catalogue is not a regular file: ${filename}`);
    return target;
}

/** Stage all writes first; each file is replaced atomically, never reprinted. */
export function applyPlans(directory: string, plans: readonly CataloguePlan[], baselineSource: string): string[] {
    const changed = plans.filter(plan => plan.after !== plan.before);
    const versionFile = catalogueFile(directory, 'version.js');
    if (fs.readFileSync(versionFile, 'utf8') !== baselineSource) throw new Error('Baseline changed during preview');
    for (const plan of plans) {
        const target = catalogueFile(directory, plan.file);
        if (fs.readFileSync(target, 'utf8') !== plan.before) throw new Error(`Catalogue changed during preview: ${plan.file}`);
    }
    const staged: {plan: CataloguePlan; target: string; temporary: string}[] = [];
    const written: string[] = [];
    try {
        for (const plan of changed) {
            const target = catalogueFile(directory, plan.file);
            const temporary = path.join(path.dirname(target), `.${plan.file}.${randomUUID()}.tmp`);
            staged.push({plan, target, temporary});
            const handle = fs.openSync(temporary, 'wx', fs.statSync(target).mode);
            try { fs.writeFileSync(handle, plan.after); fs.fsyncSync(handle); }
            finally { fs.closeSync(handle); }
        }
        for (const {plan, target, temporary} of staged) {
            catalogueFile(directory, plan.file);
            if (fs.readFileSync(target, 'utf8') !== plan.before) throw new Error(`Catalogue changed before replacement: ${plan.file}`);
            fs.renameSync(temporary, target);
            written.push(plan.file);
        }
    } catch (error) {
        throw new Error(`Catalogue update stopped; files already applied: ${written.join(', ') || 'none'}`, {cause: error});
    } finally {
        for (const {temporary} of staged) if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
    }
    return written;
}
