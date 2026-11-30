import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { compareVersions, versionParts } from '../catalogue_updates/version';

const version_token = String.raw`(\d+\.(?:\d+|x))`;
const version_header = new RegExp(String.raw`^//\s*(?:@version\s+${version_token}\s*$|${version_token}\s+(?:时期|早期|前后)(?:\s|$)|#region\s+readables:${version_token}(?:\s|$))`);
const version_footer = /^\/\/\s*#endregion\s+readables:/;

function period(value: unknown): string | undefined {
    if (typeof value !== 'string') return undefined;
    const version = value.replace(/^(\d+)\.x$/, '$1.0');
    return versionParts(version) ? version : undefined;
}

/** Only inspect leading section comments on direct catalogue entries, never inline notes or group members. */
export function read_catalogue_periods(source: string, scope?: string): ReadonlyMap<string, string> {
    const file = ts.createSourceFile('catalogue.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const root = file.statements.filter(ts.isVariableStatement).flatMap(statement => [...statement.declarationList.declarations])
        .find(declaration => ts.isIdentifier(declaration.name) && declaration.name.text === 'data')?.initializer;
    const key = (property: ts.PropertyAssignment) => ts.isStringLiteral(property.name) || ts.isIdentifier(property.name)
        ? property.name.text : undefined;
    if (!root || !ts.isObjectLiteralExpression(root)) throw new Error('Expected a literal catalogue object');
    const object = scope === undefined ? root : root.properties.filter(ts.isPropertyAssignment)
        .find(property => key(property) === scope)?.initializer;
    if (!object || !ts.isObjectLiteralExpression(object)) throw new Error(`Missing catalogue scope: ${scope}`);

    const versions = new Map<string, string>();
    let active: string | undefined;
    for (const property of object.properties.filter(ts.isPropertyAssignment)) {
        for (const { pos, end } of ts.getLeadingCommentRanges(source, property.getFullStart()) ?? []) {
            const comment = source.slice(pos, end);
            if (version_footer.test(comment)) active = undefined;
            else {
                const match = version_header.exec(comment);
                if (match) active = period(match[1] ?? match[2] ?? match[3]);
            }
        }
        const id = key(property);
        if (id !== undefined && active !== undefined) versions.set(id, active);
    }
    return versions;
}

const sources = new Map<string, string>();
const periods = new Map<string, ReadonlyMap<string, string>>();
export function catalogue_periods(file: 'tasks' | 'quest_items' | 'readables' | 'chapters', scope?: string) {
    const cache_key = JSON.stringify([file, scope]);
    let result = periods.get(cache_key);
    if (!result) {
        let source = sources.get(file);
        if (source === undefined) {
            source = fs.readFileSync(path.join(__dirname, '..', 'data', `${file}.js`), 'utf8');
            sources.set(file, source);
        }
        result = read_catalogue_periods(source, scope);
        periods.set(cache_key, result);
    }
    return result;
}

export function earliest_period(values: Iterable<unknown>): string | undefined {
    let first: string | undefined;
    for (const value of values) {
        const version = period(value);
        if (version !== undefined && (first === undefined || compareVersions(version, first) < 0)) first = version;
    }
    return first;
}

/** Newer periods first, stable within each period; undated entries stay at the end. */
export function newest_period_first<T>(entries: readonly T[], version_of: (entry: T) => unknown): T[] {
    return entries.map(entry => ({ entry, version: period(version_of(entry)) })).sort((left, right) => {
        if (left.version === undefined) return right.version === undefined ? 0 : 1;
        if (right.version === undefined) return -1;
        return compareVersions(right.version, left.version);
    }).map(({ entry }) => entry);
}
