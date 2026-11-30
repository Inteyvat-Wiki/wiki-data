import type { CatalogueAdapter } from '../types';
import { collectNames } from './classic_helpers';

const adapter: CatalogueAdapter = {
    category: 'weapons', file: 'weapons.js', folders: ['weapons'],
    collect: context => collectNames(context, context.records('weapons'), []),
};
export default adapter;
