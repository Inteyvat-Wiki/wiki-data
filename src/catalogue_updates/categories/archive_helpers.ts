import { disabledReason } from './test_markers';
export { disabledReason } from './test_markers';
import type {
    AdapterContext, AdapterResult, BilingualRecord, DirectoryValue, SourceFolder,
} from '../types';

export type ArchiveFolder = Extract<SourceFolder, 'serenitea' | 'tcg' | 'miliastra' | 'misc'>;
export interface ArchivePolicy { disabledReason?: string; issue?: string; }
interface ArchiveCandidate { record: BilingualRecord; type: string; sourceId: string; base?: string; }
export interface NamedCandidate { type: string; sourceId: string | number; base?: string; }

/** Keep the archive catalogue's established spelling, without its old numeric fallback. */
export function archiveName(name: string): string | undefined {
    // A dynamic name is not a usable English title, even when it contains some Latin text.
    if (/[{}]/.test(name)) return undefined;
    const id = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
        .replace(/<[^>]*>/g, '').replace(/['’]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 110).replace(/_+$/g, '');
    return id || undefined;
}

export function sourceIssue(result: AdapterResult, record: BilingualRecord, reason: string): void {
    result.issues.push({ source: record.identity, version: record.english.version, reason });
}

export function isObject(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function directoryObject(context: AdapterContext, key: string): Record<string, DirectoryValue> | undefined {
    const root = context.directory;
    if (typeof root !== 'object' || Array.isArray(root) || !Object.hasOwn(root, key)) return undefined;
    const child = root[key];
    return typeof child === 'object' && !Array.isArray(child) ? child : undefined;
}

export function catalogueComment(record: BilingualRecord): string {
    return record.chinese.name.replace(/[\r\n\u2028\u2029]/g, ' ').trim();
}


/** All source records participate, including old/disabled records, so prefixes stay stable. */
export function nameGroups(candidates: readonly NamedCandidate[]): Map<string, Map<string, Set<string | number>>> {
    const groups = new Map<string, Map<string, Set<string | number>>>();
    for (const candidate of candidates) {
        if (!candidate.base) continue;
        const types = groups.get(candidate.base) ?? new Map<string, Set<string | number>>();
        const sources = types.get(candidate.type) ?? new Set<string | number>();
        sources.add(candidate.sourceId);
        types.set(candidate.type, sources);
        groups.set(candidate.base, types);
    }
    return groups;
}

export function collectArchives(context: AdapterContext, folder: ArchiveFolder,
    types: Readonly<Record<string, string>>,
    inspect?: (record: BilingualRecord) => ArchivePolicy): AdapterResult {
    const result: AdapterResult = { entries: [], issues: [] };
    const candidates: ArchiveCandidate[] = [];
    for (const record of context.records(folder)) {
        const { id, type } = record.english;
        // Explicitly retired by the Wiki, not a newly discovered unmapped category.
        if (record.chinese.type === type && (folder === 'serenitea' && type === 'host'
            || folder === 'miliastra' && type === 'lore' || folder === 'misc' && type === 'mail_template')) continue;
        if (typeof type !== 'string' || !Object.hasOwn(types, type)) {
            sourceIssue(result, record, `未映射的 ${folder} 类型：${String(type)}`);
            continue;
        }
        if (record.chinese.type !== type) {
            sourceIssue(result, record, '中英文源类型不一致');
            continue;
        }
        if (typeof id !== 'string' || !id.startsWith(`${type}-`) || !/^\d+$/.test(id.slice(type.length + 1))) {
            sourceIssue(result, record, `源 ID 必须属于 ${type} 类型：${String(id)}`);
            continue;
        }
        if (record.chinese.id !== id) {
            sourceIssue(result, record, '中英文源 ID 不一致');
            continue;
        }
        candidates.push({ record, type: types[type]!, sourceId: id, base: archiveName(record.english.name) });
    }
    const names = nameGroups(candidates);
    for (const candidate of candidates) {
        const { record, type, sourceId, base } = candidate;
        // Source identities, never a guessed Wiki key or a shared translated alias.
        if (context.contains(sourceId)) continue;
        const policy = inspect?.(record);
        if (policy?.issue) {
            sourceIssue(result, record, policy.issue);
            continue;
        }
        if (!directoryObject(context, type)) {
            sourceIssue(result, record, `缺少现有对象目录 ${type}，不会自动新增分类`);
            continue;
        }
        if (!base || folder === 'misc' && !/[a-z]/.test(base)) {
            sourceIssue(result, record, '缺少可用英文名称或名称含动态占位，需人工指定目录 ID');
            continue;
        }
        const group = names.get(base)!;
        if (group.get(type)!.size > 1) {
            sourceIssue(result, record, `同类型英文名称生成相同 ID（${base}），需人工区分，不能自动追加数字`);
            continue;
        }
        const comment = catalogueComment(record);
        if (!comment) {
            sourceIssue(result, record, '缺少中文名称，不能生成目录注释');
            continue;
        }
        result.entries.push({
            path: [type], key: group.size > 1 ? `${type}-${base}` : base, value: sourceId,
            comment, version: record.english.version, identity: record.identity, matches: [sourceId],
            disabledReason: policy?.disabledReason ?? disabledReason(record),
        });
    }
    return result;
}
