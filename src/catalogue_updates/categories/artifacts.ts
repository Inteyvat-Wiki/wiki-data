import type { CatalogueAdapter } from '../types';
import { collectNames } from './classic_helpers';

const adapter: CatalogueAdapter = {
    category: 'artifacts', file: 'artifacts.js', folders: ['artifacts'],
    collect: context => collectNames(context, context.records('artifacts'), []),
};
export default adapter;
