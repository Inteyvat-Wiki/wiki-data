import type { CatalogueAdapter } from '../types';
import { collectAliased } from './narrative_helpers';

const adapter: CatalogueAdapter = {
    category: 'quest_items', file: 'quest_items.js', folders: ['questitems'],
    markVersionSections: true,
    collect: context => collectAliased(context, 'questitems', 'QuestItem'),
};
export default adapter;
