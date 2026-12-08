import type { ArchiveDirectoryTypes } from '../../data/data';
import type { CatalogueAdapter } from '../types';
import { collectArchives } from './archive_helpers';
import { archiveCatalogueOrder } from './catalogue_order';

const types = {
    achievement: 'achievement', achievement_group: 'achievement_group', expedition: 'expedition',
    gallant_path: 'gallant_path', loading_tip: 'loading_tip', namecard: 'namecard',
    profile_frame: 'profile_frame', profile_picture: 'profile_picture', tutorial: 'tutorial', graeae_message: 'graeae_message', lunar_arcana: 'lunar_arcana',
} as const satisfies Readonly<Record<string, ArchiveDirectoryTypes['misc']>>;

const adapter: CatalogueAdapter = {
    category: 'misc', file: 'misc.js', folders: ['misc'],
    collect: context => collectArchives(context, 'misc', types),
    ordering: context => archiveCatalogueOrder('misc', context),
};
export default adapter;
