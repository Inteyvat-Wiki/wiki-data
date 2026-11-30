import type { CatalogueAdapter } from '../types';
import { collectAliased } from './narrative_helpers';

const adapter: CatalogueAdapter = {
    category: 'npcs', file: 'npcs.js', folders: ['npcs'],
    collect: context => collectAliased(context, 'npcs', 'NPC'),
};
export default adapter;
