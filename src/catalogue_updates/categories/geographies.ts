import type { AdapterResult, CatalogueAdapter } from '../types';
import { collectNames } from './classic_helpers';

const adapter: CatalogueAdapter = {
    category: 'geographies', file: 'geographies.js', folders: ['geographies', 'dungeons'],
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        // Regions come from upstream; region comments must not create another hand-maintained hierarchy.
        for (const [folder, kind] of [['geographies', 'viewpoint'], ['dungeons', 'dungeon']] as const) {
            const collected = collectNames(context, context.records(folder), [kind]);
            result.entries.push(...collected.entries);
            result.issues.push(...collected.issues);
        }
        return result;
    },
};
export default adapter;
