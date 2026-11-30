import type { ArchiveDirectoryTypes } from '../../data/data';
import type { CatalogueAdapter } from '../types';
import { collectArchives } from './archive_helpers';
import { archiveCatalogueOrder } from './catalogue_order';

const types = {
    card: 'card', card_back: 'card_back', card_table: 'card_table', player: 'player', stage: 'stage',
} as const satisfies Readonly<Record<string, ArchiveDirectoryTypes['tcg']>>;

const adapter: CatalogueAdapter = {
    category: 'tcg', file: 'tcg.js', folders: ['tcg'],
    ordering: context => archiveCatalogueOrder('tcg', context),
    collect: context => collectArchives(context, 'tcg', types),
};
export default adapter;
