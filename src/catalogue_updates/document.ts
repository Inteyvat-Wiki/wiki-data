import ts from 'typescript';
import type { CatalogueOrder, DirectoryValue, EntryProposal } from './types';
import { compareOrder } from './ordering';

type Container = ts.ArrayLiteralExpression | ts.ObjectLiteralExpression;
export class CatalogueDestinationError extends Error {}
interface Edit { start: number; end: number; text: string; }
const propertyName = (node: ts.PropertyName): string => {
    if (ts.isIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
    throw new Error('Computed catalogue property names are not supported');
};

/** Parse literals only. Maintained catalogues are never evaluated as JavaScript. */
export class CatalogueDocument {
    readonly file: ts.SourceFile;
    readonly root: Container;
    readonly value: DirectoryValue;
    readonly literals = new Set<string | number>();
    readonly keys = new Set<string>();
    readonly values = new Set<string | number>();
    readonly newline: string;
    private readonly scopes = new Map<string, CatalogueDocument>();

    constructor(readonly source: string, readonly filename: string) {
        const diagnostics = ts.transpileModule(source, {fileName: filename, reportDiagnostics: true,
            compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext}}).diagnostics || [];
        if (diagnostics.some(item => item.category === ts.DiagnosticCategory.Error)) throw new Error(`${filename}: invalid catalogue syntax`);
        this.file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
        const declarations = this.file.statements.filter(ts.isVariableStatement)
            .flatMap(statement => [...statement.declarationList.declarations])
            .filter(declaration => ts.isIdentifier(declaration.name) && declaration.name.text === 'data');
        const root = declarations.length === 1 ? declarations[0]!.initializer : undefined;
        if (!root || (!ts.isObjectLiteralExpression(root) && !ts.isArrayLiteralExpression(root)))
            throw new Error(`${filename}: expected one literal const data array/object`);
        if (!this.file.statements.some(statement => ts.isExportAssignment(statement)
            && !statement.isExportEquals && ts.isIdentifier(statement.expression) && statement.expression.text === 'data'))
            throw new Error(`${filename}: expected export default data`);
        this.root = root;
        this.value = this.readValue(root);
        this.newline = source.includes('\r\n') ? '\r\n' : '\n';
        // Disabled catalogue entries remain reservations; prose comments do not
        // execute, and quoted // text in live string literals is never a comment.
        const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard, source);
        for (let token = scanner.scan(); token !== ts.SyntaxKind.EndOfFileToken; token = scanner.scan()) {
            if (token !== ts.SyntaxKind.SingleLineCommentTrivia && token !== ts.SyntaxKind.MultiLineCommentTrivia) continue;
            const text = scanner.getTokenText().replace(/^\/\/|^\/\*|\*\/$/g, '');
            if (!/(?:["'][^"']+["']\s*[:,]|^\s*\d+\s*,)/m.test(text)) continue;
            const disabled = ts.createScanner(ts.ScriptTarget.Latest, true, ts.LanguageVariant.Standard, text);
            for (let part = disabled.scan(); part !== ts.SyntaxKind.EndOfFileToken; part = disabled.scan()) {
                if (part === ts.SyntaxKind.StringLiteral) {
                    const value = disabled.getTokenValue();
                    this.literals.add(value); this.values.add(value); this.keys.add(value);
                } else if (part === ts.SyntaxKind.NumericLiteral) {
                    const value = Number(disabled.getTokenValue());
                    this.literals.add(value); this.values.add(value);
                }
            }
        }
    }

    private readValue(node: ts.Expression): DirectoryValue {
        if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) {
            const value = ts.isStringLiteral(node) ? node.text : Number(node.text);
            this.literals.add(value); this.values.add(value);
            return value;
        }
        if (ts.isArrayLiteralExpression(node)) return node.elements.map(element => this.readValue(element));
        if (ts.isObjectLiteralExpression(node)) {
            const result: { [key: string]: DirectoryValue } = Object.create(null) as { [key: string]: DirectoryValue };
            for (const property of node.properties) {
                if (!ts.isPropertyAssignment(property)) throw new Error(`${this.filename}: unsupported catalogue property`);
                const key = propertyName(property.name);
                if (Object.hasOwn(result, key)) throw new Error(`${this.filename}: duplicate catalogue key ${key}`);
                this.keys.add(key); this.literals.add(key);
                result[key] = this.readValue(property.initializer);
            }
            return result;
        }
        throw new Error(`${this.filename}: catalogue must contain only string/number/array/object literals`);
    }

    container(path: readonly string[]): Container {
        let node: ts.Expression = this.root;
        for (const key of path) {
            if (!ts.isObjectLiteralExpression(node)) throw new CatalogueDestinationError(`Not an object at ${path.join('.')}`);
            const property = node.properties.find(property => ts.isPropertyAssignment(property) && propertyName(property.name) === key);
            if (!property || !ts.isPropertyAssignment(property)) throw new CatalogueDestinationError(`Missing destination ${path.join('.')}`);
            node = property.initializer;
        }
        if (!ts.isObjectLiteralExpression(node) && !ts.isArrayLiteralExpression(node)) throw new CatalogueDestinationError(`Not a container: ${path.join('.')}`);
        return node;
    }

    scope(path: readonly string[]): CatalogueDocument {
        if (!path.length) return this;
        const key = JSON.stringify(path);
        let document = this.scopes.get(key);
        if (!document) {
            document = new CatalogueDocument(`const data = ${this.container(path).getText(this.file)};\nexport default data;`, this.filename);
            this.scopes.set(key, document);
        }
        return document;
    }

    private lineStart(position: number) { return this.source.lastIndexOf('\n', position - 1) + 1; }
    private indent(position: number) { return /^\s*/.exec(this.source.slice(this.lineStart(position), position))![0].replace(/[\r\n]/g, ''); }

    append(entries: readonly EntryProposal[], ordering?: CatalogueOrder, markVersionSections = false): string {
        const grouped = new Map<string, EntryProposal[]>();
        for (const entry of entries) {
            const key = JSON.stringify(entry.path);
            const group = grouped.get(key) || []; group.push(entry); grouped.set(key, group);
        }
        const edits: Edit[] = [];
        for (const additions of grouped.values()) {
            const path = additions[0]!.path, container = this.container(path);
            const members = ts.isArrayLiteralExpression(container) ? container.elements : container.properties;
            const isArray = ts.isArrayLiteralExpression(container);
            for (const entry of additions) {
                if (isArray !== (entry.key === undefined)) throw new Error(`Entry/destination shape mismatch: ${path.join('.')}`);
            }
            const close = container.getEnd() - 1, closeLine = this.lineStart(close);
            const multilineClose = /^\s*$/.test(this.source.slice(closeLine, close));
            let insertAt = multilineClose ? closeLine : close;
            const closingIndent = multilineClose ? this.source.slice(closeLine, close) : this.indent(container.getStart(this.file));
            const entryIndent = members.length ? this.indent(members[0]!.getStart(this.file)) : closingIndent + '    ';
            const indentation = entryIndent.length > closingIndent.length ? entryIndent : closingIndent + '    ';
            // A whole-container footer stays after new entries. A historical
            // subregion footer (e.g. viewpoint:mondstadt) is not extended.
            if (multilineClose && path.length) {
                let cursor = closeLine;
                while (cursor > container.getStart(this.file)) {
                    const priorStart = this.lineStart(cursor - 1);
                    const line = this.source.slice(priorStart, cursor).trim();
                    if (!line) { cursor = priorStart; continue; }
                    const footer = /^\/\/\s*#endregion\s+(\S+)/.exec(line)?.[1];
                    if (footer === path.at(-1) || footer === path.join(':')) insertAt = priorStart;
                    break;
                }
            }
            interface Placement { start: number; end: number; inline: boolean; continuation: string; entries: EntryProposal[]; }
            const placements = new Map<number, Placement>();
            const existing = !ordering ? [] : ts.isArrayLiteralExpression(container)
                ? container.elements.map(node => ({node, key: ordering(path, this.readValue(node))}))
                : container.properties.filter(ts.isPropertyAssignment)
                    .map(node => ({node, key: ordering(path, this.readValue(node.initializer))}));
            const regions = new Map<string, {start: number; end: number}>();
            if (additions.some(entry => entry.region || entry.fallbackRegion)) {
                const start = container.getStart(this.file) + 1;
                const open = new Map<string, number>();
                for (const match of this.source.slice(start, close).matchAll(/^[ \t]*\/\/[ \t]*#(end)?region[ \t]+(\S+)(?:[ \t]+[^\r\n]*)?\r?$/gm)) {
                    const name = match[2]!, offset = start + match.index;
                    if (!match[1]) open.set(name, offset + match[0].length);
                    else if (open.has(name)) {
                        regions.set(name, {start: open.get(name)!, end: offset});
                        open.delete(name);
                    }
                }
            }
            let appends = false;
            const ordered = ordering ? additions.slice().sort((a, b) => compareOrder(ordering(path, a.value), ordering(path, b.value))) : additions;
            for (const entry of ordered) {
                const region = (entry.region ? regions.get(entry.region) : undefined)
                    ?? (entry.fallbackRegion ? regions.get(entry.fallbackRegion) : undefined);
                const key = ordering?.(path, entry.value);
                const target = ordering ? existing.find(member => {
                    const position = member.node.getStart(this.file);
                    return (!region || position >= region.start && position < region.end) && compareOrder(key, member.key) < 0;
                })?.node : undefined;
                let placement: Placement;
                if (target) {
                    const position = target.getStart(this.file), line = this.lineStart(position);
                    const prefix = this.source.slice(line, position), inline = !/^[ \t]*$/.test(prefix);
                    const start = inline ? position - /[ \t]*$/.exec(prefix)![0].length : line;
                    placement = {start, end: inline ? position : start, inline, continuation: inline ? indentation : '', entries: []};
                } else {
                    const start = region?.end ?? insertAt;
                    appends ||= !members.length || members.at(-1)!.getEnd() <= start;
                    const inline = !region && !multilineClose;
                    placement = {start, end: start, inline, continuation: inline ? closingIndent : '', entries: []};
                }
                const group = placements.get(placement.start) ?? placement;
                group.entries.push(entry); placements.set(group.start, group);
            }
            if (appends && members.length && !members.hasTrailingComma) {
                const lastEnd = members.at(-1)!.getEnd();
                const gap = /^[ \t]+(?=\/\/)/.exec(this.source.slice(lastEnd))?.[0];
                // Keep an existing trailing comment at its original column.
                edits.push({start: lastEnd, end: lastEnd + (gap && gap.length > 1 ? 1 : 0), text: ','});
            }
            const columns: number[] = [];
            // Consider only sibling lines, not nested manual groups. The modal
            // existing // column is stable even when the final line is unusually long.
            const body = this.source.slice(container.getStart(this.file) + 1, insertAt);
            for (const line of body.split(/\r?\n/)) {
                if (!line.startsWith(indentation) || /\s/.test(line[indentation.length] || '')) continue;
                const match = /\S[ \t]+\/\//.exec(line);
                if (match && !line.trimStart().startsWith('//')) columns.push(line.indexOf('//', match.index));
            }
            // A group may contain only disabled entries or nested manual sets.
            // Reuse their label column when there is no active sibling sample.
            if (!columns.length) for (const line of body.split(/\r?\n/)) {
                const match = /[,}\]][ \t]+\/\//.exec(line);
                if (match) columns.push(line.indexOf('//', match.index));
            }
            const frequency = new Map<number, number>();
            for (const column of columns) frequency.set(column, (frequency.get(column) || 0) + 1);
            const commentColumn = [...frequency.keys()].sort((a, b) => frequency.get(b)! - frequency.get(a)! || a - b)[0];
            const regionScope = path.at(-1) ?? this.filename.replace(/^.*[/\\]/, '').replace(/\.[^.]+$/, '');
            for (const placement of placements.values()) {
                const lines: string[] = [];
                let version: string | undefined;
                for (const entry of placement.entries) {
                    if (markVersionSections && entry.version !== undefined && entry.version !== version) {
                        if (version !== undefined) lines.push(`${indentation}// #endregion ${regionScope}:${version}`);
                        lines.push(`${indentation}// #region ${regionScope}:${entry.version}`);
                        version = entry.version;
                    }
                    const prefix = entry.key === undefined ? '' : `${JSON.stringify(entry.key)}: `;
                    const valueLines = JSON.stringify(entry.value, null, 4).split('\n');
                    const code = valueLines.map((line, index) => indentation + (index === 0 ? prefix : '') + line);
                    code[code.length - 1] += ',';
                    if (entry.disabledReason) for (let index = 0; index < code.length; index++) code[index] = indentation + '// ' + code[index]!.slice(indentation.length);
                    const label = [entry.comment, entry.disabledReason ? `[不导出：${entry.disabledReason}]` : ''].filter(Boolean).join(' ')
                        .replace(/[\r\n\u2028\u2029]+/g, ' ').trim();
                    if (label) {
                        const last = code.at(-1)!;
                        code[code.length - 1] = last + ' '.repeat(Math.max(1, (commentColumn ?? (last.length + 1)) - last.length)) + '// ' + label;
                    }
                    lines.push(...code);
                }
                if (markVersionSections && version !== undefined) {
                    lines.push(`${indentation}// #endregion ${regionScope}:${version}`);
                }
                edits.push({start: placement.start, end: placement.end, text: (placement.inline ? this.newline : '')
                    + lines.join(this.newline) + this.newline + placement.continuation});
            }
        }
        // When a final element touches its closing bracket, both insertions have
        // the same offset: insert the new lines before inserting its comma.
        edits.sort((a, b) => b.start - a.start || Number(a.text === ',') - Number(b.text === ','));
        let output = this.source;
        for (const edit of edits) output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
        // Verify generated syntax and shape before any write.
        new CatalogueDocument(output, this.filename);
        return output;
    }
}
