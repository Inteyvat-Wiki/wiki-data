import characters from './categories/characters';
import weapons from './categories/weapons';
import artifacts from './categories/artifacts';
import materials from './categories/materials';
import living_beings from './categories/living_beings';
import geographies from './categories/geographies';
import books from './categories/books';
import readables from './categories/readables';
import quest_items from './categories/quest_items';
import npcs from './categories/npcs';
import tasks from './categories/tasks';
import chapters from './categories/chapters';
import serenitea from './categories/serenitea';
import tcg from './categories/tcg';
import miliastra from './categories/miliastra';
import misc from './categories/misc';
import outfits from './categories/outfits';
import maps from './categories/maps';
import type { CatalogueAdapter } from './types';

export const adapters: readonly CatalogueAdapter[] = [characters, weapons, artifacts, materials, living_beings,
    geographies, books, readables, quest_items, npcs, tasks, chapters, serenitea, tcg, miliastra, misc, outfits, maps];

// These files describe relationships/groups, not independent upstream item lists.
export const manuallyReviewedFiles = ['archive_id_aliases.js', 'book_set_ids.js', 'character_illustrations.js',
    'miliastra_hall_groups.js', 'map_task_dependencies.js'];

export { planCatalogue } from './planner';
export { loadSource } from './source';
