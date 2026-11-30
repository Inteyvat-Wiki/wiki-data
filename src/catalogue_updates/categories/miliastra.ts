import type { ArchiveType } from '@inteyvat-wiki/wiki-contracts/archive';
import type { CatalogueAdapter } from '../types';
import { collectArchives } from './archive_helpers';
import { archiveCatalogueOrder } from './catalogue_order';

const types = {
    costume: 'costume', suit: 'suit', catalog: 'catalog', hall: 'hall',
} as const satisfies Readonly<Record<string, ArchiveType<'miliastra'>>>;

const adapter: CatalogueAdapter = {
    category: 'miliastra', file: 'miliastra.js', folders: ['miliastra'],
    ordering: context => archiveCatalogueOrder('miliastra', context),
    // The legacy commented lore group is not an accepted upstream type.
    // Hall presentation groups remain manual; no ID-offset or name-based pairing.
    collect: context => collectArchives(context, 'miliastra', types),
};
export default adapter;
