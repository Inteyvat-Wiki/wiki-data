import type { AdapterResult, CatalogueAdapter } from '../types';
import { destination, entry, exactAlias, hasVersion, issue, object, taskType, usableNames } from './narrative_helpers';
import { parse_source_alias } from '../../utils/source_alias';

const adapter: CatalogueAdapter = {
    category: 'tasks', file: 'tasks.js', folders: ['tasks'],
    markVersionSections: true,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        for (const record of context.records('tasks')) {
            const source = exactAlias(record, 'Quest', result);
            if (!source) continue;
            const alias = parse_source_alias(source)!;
            // A legacy short query denotes the canonical file, not every file with the same quest ID.
            const matches = [source, ...(alias.file === String(alias.id) ? [`Quest ${alias.id}`] : [])];
            if (matches.some(value => context.contains(value))) continue;
            const classification = taskType(record);
            if ('reason' in classification) { issue(result, record, classification.reason); continue; }
            const key = usableNames(record, result);
            if (!key || !hasVersion(record, result)) continue;
            const path = [classification.type];
            if (!object(destination(context, path))) {
                issue(result, record, `目标分类 ${classification.type} 不是现有对象`);
                continue;
            }
            const chapter = typeof record.chinese.chapter === 'string' ? record.chinese.chapter.trim() : '';
            result.entries.push(entry(record, path, key, source, matches,
                [record.chinese.name, chapter].filter(Boolean).join(' | ')));
        }
        return result;
    },
};
export default adapter;
