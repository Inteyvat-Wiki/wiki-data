import { disabledReason } from './test_markers';
export { disabledReason } from './test_markers';
import type {
    AdapterContext, AdapterResult, BilingualRecord, DirectoryValue, EntryProposal, SourceRecord,
} from '../types';

/** The same English filename convention as the upstream makeFileName helper. */
export function nameId(name: string): string {
    if (typeof name !== 'string') return '';
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9\s]+/g, '').trim().replace(/\s+/g, '_');
}

export function queryKey(value: string): string {
    // The classic readers remove underscores and the duplicate-name separator.
    return nameId(value).replace(/_/g, '');
}

export function literalStrings(value: DirectoryValue): string[] {
    if (typeof value === 'string') return [value];
    if (typeof value === 'number') return [];
    if (Array.isArray(value)) return value.flatMap(literalStrings);
    return Object.entries(value).flatMap(([key, child]) => [key, ...literalStrings(child)]);
}

export function aliases(record: SourceRecord): string[] {
    return typeof record.alias === 'string' ? [record.alias]
        : Array.isArray(record.alias) ? record.alias.filter(alias => alias.length > 0) : [];
}

export function queryNames(record: SourceRecord): string[] {
    // A base name must not suppress a distinct numbered variant.
    const name = typeof record.dupealias === 'string' && record.dupealias.trim()
        ? record.dupealias : record.name;
    return [name, ...aliases(record)].filter(value => typeof value === 'string' && value.trim().length > 0);
}

export function classicId(record: SourceRecord): string | undefined {
    if (typeof record.dupealias === 'string' && record.dupealias.trim()) {
        const numbered = /^(.*) (\d+)$/.exec(record.dupealias);
        if (!numbered || !nameId(numbered[1])) return undefined;
        return `${nameId(numbered[1])}-${numbered[2]}`;
    }
    return nameId(record.name) || undefined;
}


export function destination(context: AdapterContext, path: string[]): DirectoryValue | undefined {
    let value: DirectoryValue = context.directory;
    for (const key of path) {
        if (typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, key)) return undefined;
        value = value[key];
    }
    return value;
}

export function proposal(context: AdapterContext, result: AdapterResult, record: BilingualRecord,
    path: string[], exactAlias?: string): EntryProposal | undefined {
    const value = exactAlias ?? classicId(record.english);
    if (!value) {
        result.issues.push({ source: record.identity, version: record.english.version, reason: '缺少可用英文名称或重名别名，不能生成可靠的目录 ID' });
        return undefined;
    }
    const names = exactAlias === undefined ? queryNames(record.english) : aliases(record.english);
    const keys = new Set(names.map(queryKey).filter(Boolean));
    const existing = exactAlias === undefined
        ? literalStrings(context.directory).filter(item => keys.has(queryKey(item))) : [];
    const compact = exactAlias === undefined ? [value.replace(/_/g, ''), queryKey(value)] : [];
    const matches = [...new Set([value, ...compact, ...names, ...existing])];
    if (matches.some(match => context.contains(match)) || existing.length > 0) return undefined;
    if (!Array.isArray(destination(context, path))) {
        result.issues.push({ source: record.identity, version: record.english.version, reason: `目标目录 ${path.join('.') || '<root>'} 不是现有数组` });
        return undefined;
    }
    if (typeof record.chinese.name !== 'string' || !record.chinese.name.trim()) {
        result.issues.push({ source: record.identity, version: record.english.version, reason: '缺少中文名称，不能生成目录注释' });
        return undefined;
    }
    return {
        path, value, comment: record.chinese.name, version: record.english.version,
        identity: record.identity, matches, disabledReason: disabledReason(record),
    };
}

export function collectNames(context: AdapterContext, records: readonly BilingualRecord[], path: string[]): AdapterResult {
    const result: AdapterResult = { entries: [], issues: [] };
    for (const record of records) {
        const entry = proposal(context, result, record, path);
        if (entry) result.entries.push(entry);
    }
    return result;
}
