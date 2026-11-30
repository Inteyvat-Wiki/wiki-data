import type { AdapterContext, AdapterResult, BilingualRecord, CatalogueAdapter } from '../types';
import {
    destination, entry, hasVersion, issue, leafStrings, nameKey, object, positiveId, taskType, usableNames,
} from './narrative_helpers';

function chapterSource(record: BilingualRecord, result: AdapterResult): string | undefined {
    const key = usableNames(record, result);
    if (!key) return undefined;
    const alias = record.english.dupealias;
    if (alias === undefined) return key;
    const numbered = typeof alias === 'string' ? /^(.*) (\d+)$/.exec(alias) : null;
    if (!numbered || nameKey(numbered[1]) !== key) {
        issue(result, record, '章节重名别名无法按现有查询规则转换，不能生成编号后缀');
        return undefined;
    }
    // Only an upstream-provided duplicate alias can justify a numeric discriminator.
    return `${key}-${numbered[2]}`;
}

function classification(record: BilingualRecord, context: AdapterContext): ReturnType<typeof taskType> {
    if (record.english.type !== undefined || record.chinese.type !== undefined) return taskType(record);
    const ids = record.english.taskIds, chineseIds = record.chinese.taskIds;
    if (!Array.isArray(ids) || !ids.length || ids.some(id => positiveId(id) === undefined)
        || !Array.isArray(chineseIds) || JSON.stringify(ids) !== JSON.stringify(chineseIds))
        return { reason: '章节没有明确源类型，也缺少一致的 taskIds 关系，不能猜测手动分组' };
    const types = new Set<string>();
    for (const id of ids) {
        const related = context.records('tasks').filter(task => positiveId(task.english.id) === positiveId(id));
        if (!related.length) return { reason: `章节关联任务 ${id} 不在公开查询结果中，不能确定章节分类` };
        for (const task of related) {
            const type = taskType(task);
            if ('reason' in type) return { reason: `章节关联任务 ${id} 无法分类：${type.reason}` };
            types.add(type.type);
        }
    }
    if (types.size !== 1) return { reason: '章节关联任务的源分类不一致，不能自动创建章节组' };
    // Reuse the already validated type; no task title/ID-range heuristics.
    return taskType(context.records('tasks').find(task => positiveId(task.english.id) === positiveId(ids[0]))!);
}

const adapter: CatalogueAdapter = {
    category: 'chapters', file: 'chapters.js', folders: ['chapters', 'tasks'],
    markVersionSections: true,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        for (const record of context.records('chapters')) {
            const source = chapterSource(record, result);
            if (!source) continue;
            const aliases = typeof record.english.alias === 'string' ? [record.english.alias] : record.english.alias || [];
            const dupealias = record.english.dupealias;
            const names = typeof dupealias === 'string' ? [dupealias] : [record.english.name];
            const normalize = (value: string) => nameKey(value).replace(/_/g, '');
            const queries = new Set([source, ...aliases, ...names].map(normalize));
            const matches = [source, ...aliases, ...names,
                ...leafStrings(context.directory).filter(value => queries.has(normalize(value)))];
            // The original unnumbered alias denotes the first variant in older hand-maintained groups.
            if (source.endsWith('-0')) matches.push(nameKey(record.english.name));
            if (matches.some(value => context.contains(value))) continue;
            if (dupealias === undefined && context.records('chapters').filter(other =>
                nameKey(other.english.name) === nameKey(record.english.name)).length > 1) {
                issue(result, record, '同名章节缺少上游重名别名，不能保证查询唯一性');
                continue;
            }
            if (!hasVersion(record, result)) continue;
            const type = classification(record, context);
            if ('reason' in type) { issue(result, record, type.reason); continue; }
            const path = [type.type];
            if (type.type === 'commission_quests' || !object(destination(context, path))) {
                issue(result, record, `章节源类型 ${type.type} 没有对应的现有章节分类`);
                continue;
            }
            const number = typeof record.chinese.numberName === 'string' ? record.chinese.numberName.trim() : '';
            // A new one-chapter group is safe; extending an existing manual group is not inferred.
            result.entries.push(entry(record, path, source, [source], matches,
                [number, record.chinese.name].filter(Boolean).join(' | ')));
        }
        return result;
    },
};
export default adapter;
