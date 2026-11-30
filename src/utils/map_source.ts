import { Language, type MapRecord, type QueryFunction } from '@inteyvat-wiki/genshin-db';
import genshindb from './genshin';

export const map_languages = ['zh_hans', 'en'] as const;
export type MapLanguage = typeof map_languages[number];

export function get_map_records(lang: MapLanguage, query: QueryFunction<MapRecord> = genshindb.maps): MapRecord[] {
    const language = lang === 'zh_hans' ? Language.ChineseSimplified : Language.English;
    const records = query('names', { resultLanguage: language, queryLanguages: [language],
        matchCategories: true, verboseCategories: true, matchNames: false, matchAliases: false, matchAltNames: false });
    if (!Array.isArray(records) || !records.length) throw new Error(`Map source snapshot is missing for ${lang}`);
    return records;
}
