import type {
    AdapterContext, AdapterResult, BilingualRecord, DirectoryValue, EntryProposal, SourceFolder,
} from '../types';
import { disabledReason } from './archive_helpers';
import { parse_source_alias } from '../../utils/source_alias';

// Keep explicit development/disuse markers consistent with the archive catalogues.
export { disabledReason };

export function object(value: unknown): Record<string, unknown> | undefined {
    return value !== null && typeof value === 'object' && !Array.isArray(value)
        ? value as Record<string, unknown> : undefined;
}

export function issue(result: AdapterResult, record: BilingualRecord, reason: string): void {
    result.issues.push({ source: record.identity, version: record.english.version, reason });
}

/** Match the existing English filename convention, without inventing duplicate suffixes. */
export function nameKey(name: string): string {
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9\s]+/g, '').trim().replace(/\s+/g, '_');
}

export function usableNames(record: BilingualRecord, result: AdapterResult): string | undefined {
    const { english, chinese } = record;
    if (!english.name.trim() || !chinese.name.trim()) {
        issue(result, record, '缺少中英文名称，不能生成目录键名及注释');
        return undefined;
    }
    // Unexpanded markup/placeholders must not become a plausible but incorrect route.
    const key = nameKey(english.name);
    if (!/[a-z]/.test(key) || /[<>{}]/.test(english.name)) {
        issue(result, record, '英文名称不足以生成可靠的项目键名，需人工命名');
        return undefined;
    }
    return key;
}

export function hasVersion(record: BilingualRecord, result: AdapterResult): boolean {
    if (!record.english.version?.trim()) {
        issue(result, record, '上游缺少版本，不能判断是否为本轮新增条目');
        return false;
    }
    if (record.chinese.version !== undefined && record.chinese.version !== record.english.version) {
        issue(result, record, '中英文上游版本不一致，需检查');
        return false;
    }
    // The main planner owns version syntax, ordering and the maintained baseline.
    return true;
}

export function destination(context: AdapterContext, path: string[]): unknown {
    let current: unknown = context.directory;
    for (const part of path) {
        const parent = object(current);
        if (!parent || !Object.hasOwn(parent, part)) return undefined;
        current = parent[part];
    }
    return current;
}

export function positiveId(value: unknown): number | undefined {
    const number = typeof value === 'number' ? value
        : typeof value === 'string' && /^[1-9]\d*$/.test(value) ? Number(value) : NaN;
    return Number.isSafeInteger(number) && number > 0 ? number : undefined;
}

export function exactAlias(record: BilingualRecord, prefix: 'Document' | 'QuestItem' | 'NPC' | 'Quest',
    result: AdapterResult): string | undefined {
    const { english, chinese } = record;
    const alias = typeof english.alias === 'string' ? english.alias : '';
    const source = parse_source_alias(alias);
    // Quest file identifiers may be uint64 decimal strings. They are part of
    // the exact alias, not numeric quest IDs, and must never be rounded.
    if (!source || source.kind !== prefix || chinese.alias !== alias || source.id !== positiveId(english.id)
        || positiveId(english.id) === undefined || positiveId(chinese.id) !== positiveId(english.id)) {
        issue(result, record, `缺少一致且可查询的 ${prefix} 别名，不能用标题或新 ID 后缀代替`);
        return undefined;
    }
    return alias;
}

export function entry(record: BilingualRecord, path: string[], key: string | undefined,
    value: DirectoryValue, matches: (string | number)[], comment = record.chinese.name): EntryProposal {
    return { path, ...(key === undefined ? {} : { key }), value, matches, comment,
        identity: record.identity, version: record.english.version, disabledReason: disabledReason(record) };
}

export function collectAliased(context: AdapterContext, folder: SourceFolder,
    prefix: 'Document' | 'QuestItem' | 'NPC', include?: (record: BilingualRecord, result: AdapterResult) => boolean): AdapterResult {
    const result: AdapterResult = { entries: [], issues: [] };
    for (const record of context.records(folder)) {
        const source = exactAlias(record, prefix, result);
        if (!source || context.contains(source) || include && !include(record, result)) continue;
        const key = usableNames(record, result);
        if (!key || !hasVersion(record, result)) continue;
        if (!object(context.directory)) {
            issue(result, record, '目标目录不是现有对象');
            continue;
        }
        // Quest items are appended at the root; membership in existing hand-made groups is not inferred.
        // Do not put the display-name key in matches: a same-name/new-ID collision needs main-planner review.
        result.entries.push(entry(record, [], key, source, [source]));
    }
    return result;
}

export type NarrativeType = 'archon_quests' | 'event_quests' | 'world_quests' | 'commission_quests';
const taskTypes: Readonly<Record<string, NarrativeType>> = {
    AQ: 'archon_quests', EQ: 'event_quests', WQ: 'world_quests', IQ: 'commission_quests',
};

export function taskType(record: BilingualRecord): { type: NarrativeType } | { reason: string } {
    const type = record.english.type;
    if (typeof type !== 'string' || !type || type !== record.chinese.type)
        return { reason: '缺少一致的上游任务类型，不能按 ID、标题或章节编号猜测分类' };
    // LQ is shared by story quests, hangouts and some event quests in the public data.
    if (type === 'LQ') return { reason: '源类型 LQ 同时包含传说、邀约及部分活动任务，缺少明确区分字段' };
    return Object.hasOwn(taskTypes, type) ? { type: taskTypes[type] }
        : { reason: `未处理的上游任务类型：${type}` };
}

export function leafStrings(value: DirectoryValue): string[] {
    if (typeof value === 'string') return [value];
    if (typeof value === 'number') return [];
    return (Array.isArray(value) ? value : Object.values(value)).flatMap(leafStrings);
}
