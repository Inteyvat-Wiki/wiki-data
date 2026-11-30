import type { AdapterResult, CatalogueAdapter } from '../types';
import { literalStrings, proposal, queryKey, queryNames } from './classic_helpers';

const adapter: CatalogueAdapter = {
    category: 'characters', file: 'characters.js', folders: ['characters', 'talents'],
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        const maintained = literalStrings(context.directory);
        for (const record of context.records('characters')) {
            const names = queryNames(record.english).map(queryKey);
            const traveler = names.find(name => ['aether', 'lumine', 'traveler'].includes(name));
            if (traveler || record.english.associationType === 'ASSOC_MAINACTOR') {
                if (!traveler || !maintained.some(value => value.startsWith(`${traveler}_`))) {
                    result.issues.push({ source: record.identity, version: record.english.version,
                        reason: traveler ? '旅行者需要按元素关联天赋与命座，不能自动创建角色目录别名'
                            : '玩家自定义角色需要单独核对天赋、命座等关联，不能自动加入角色目录' });
                }
                continue;
            }
            const entry = proposal(context, result, record, []);
            if (entry) result.entries.push(entry);
        }
        // Talent versions reveal new elements even when the base Traveler record is much older.
        for (const record of context.records('talents')) {
            const element = /^Traveler\s*\(([^)]+)\)$/i.exec(record.english.name);
            if (!element) continue;
            const known = ['anemo', 'geo', 'electro', 'dendro', 'hydro', 'pyro', 'cryo'];
            const suffix = element[1].toLowerCase();
            if (!known.includes(suffix) || !['aether', 'lumine'].every(name =>
                context.contains(`${name}_${suffix}`) || maintained.includes(`${name}_${suffix}`))) {
                result.issues.push({ source: record.identity, version: record.english.version, reason: `旅行者元素 ${element[1]} 尚未完整维护，需人工核对角色、天赋与命座的别名` });
            }
        }
        return result;
    },
};
export default adapter;
