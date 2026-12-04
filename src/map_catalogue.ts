import fs from 'node:fs';
import path from 'node:path';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import { get_map_records } from './utils/map_source';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { convert_map_catalogue } from './utils/map_catalogue';
import { GeographyData } from './utils/data';
import geography_list from '~/data/geographies';
import { map_dungeon_pages } from './utils/map_dungeon_links';

export function get_map_catalogue(lang: Lang, records?: MapRecord[]) {
    if (lang !== 'zh_hans' && lang !== 'en') throw new Error(`Unsupported map catalogue language: ${lang}`);
    const dungeonPages = map_dungeon_pages(geography_list.dungeon.map((id: string) => ({ id, record: GeographyData.get_dungeon(id, lang) })));
    return convert_map_catalogue(records ?? get_map_records(lang), lang, dungeonPages);
}

export function gen_map_catalogue(lang: Lang, directory: string, records?: MapRecord[]) {
    if (lang !== 'zh_hans' && lang !== 'en') throw new Error(`Unsupported map catalogue language: ${lang}`);
    const catalogue = get_map_catalogue(lang, records);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'catalogue.json'), JSON.stringify(catalogue, null, 2), 'utf8');
}
