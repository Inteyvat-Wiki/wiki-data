import type { AdapterResult, CatalogueAdapter } from '../types';
import { classicId, collectNames, literalStrings, proposal, queryKey, queryNames } from './classic_helpers';
import { classifyMaterial, materialUses } from './material_rules';
import { materialCatalogueOrder } from './catalogue_order';

const adapter: CatalogueAdapter = {
    category: 'materials', file: 'materials.js', folders: ['materials', 'foods', 'characters', 'talents'],
    ordering: materialCatalogueOrder,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        if (typeof context.directory !== 'object' || Array.isArray(context.directory)) {
            result.issues.push({ source: 'materials', reason: '材料目录必须为按手工分类组织的对象' });
            return result;
        }
        const records = context.records('materials');
        const uses = materialUses(context);
        const maintainedKeys = new Set(literalStrings(context.directory).map(queryKey).filter(Boolean));
        for (const record of records) {
            const names = queryNames(record.english);
            const id = classicId(record.english);
            if ((id && context.contains(id)) || names.some(name => context.contains(name) || maintainedKeys.has(queryKey(name)))) continue;
            const classification = classifyMaterial(record, uses);
            if ('reason' in classification) {
                result.issues.push({source: record.identity, version: record.english.version,
                    reason: `${classification.reason}，未自动归类`});
                continue;
            }
            const entry = proposal(context, result, record, [classification.category]);
            if (entry) result.entries.push(entry);
        }
        const foods = collectNames(context, context.records('foods'), ['food']);
        result.entries.push(...foods.entries);
        result.issues.push(...foods.issues);
        return result;
    },
};
export default adapter;
