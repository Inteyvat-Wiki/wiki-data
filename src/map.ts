import type { LocaleCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import { gen_map_catalogue } from './map_catalogue';
import { gen_map_scenes } from './map_scenes';

/** The full export and the standalone map export use the same native pipeline. */
export function gen_map(lang: Lang, directory: string, records?: MapRecord[]) {
    gen_map_catalogue(lang, directory, records);
    gen_map_scenes(lang, directory, records);
}
