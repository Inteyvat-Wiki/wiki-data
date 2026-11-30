import type { AdapterResult, CatalogueAdapter } from '../types';
import { living_being_category } from '../../utils/living_being_order';
import { proposal } from './classic_helpers';
import { livingBeingCatalogueOrder } from './catalogue_order';

const adapter: CatalogueAdapter = {
    category: 'living_beings', file: 'living_beings.js', folders: ['enemies', 'animals'],
    ordering: livingBeingCatalogueOrder,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        for (const [folder, kind] of [['enemies', 'enemy'], ['animals', 'animal']] as const) {
            for (const record of context.records(folder)) {
                const entry = proposal(context, result, record, [kind]);
                if (!entry) continue;
                const category = record.english.categoryType;
                const region = living_being_category(kind, category);
                if (!region || category !== record.chinese.categoryType) {
                    result.issues.push({ source: record.identity, version: record.english.version,
                        reason: `${folder} 源分类未映射或中英文不一致：${String(category)} / ${String(record.chinese.categoryType)}` });
                    continue;
                }
                entry.region = region;
                result.entries.push(entry);
            }
        }
        return result;
    },
};
export default adapter;
