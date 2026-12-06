import { Language, type MapRecord, type QueryFunction } from '@inteyvat-wiki/genshin-db';
import genshindb from './genshin';
import { pipeline_config } from './config';
import { assembleMaps, type MapAssemblyOptions, type MapLabelTextInput, type AssembledMapRecord } from '../assembly/maps';

export const map_languages = ['zh_hans', 'en'] as const;
export type MapLanguage = typeof map_languages[number];

export function get_map_records(lang: MapLanguage, query?: QueryFunction<MapRecord>): AssembledMapRecord[] {
    if (query) return assembleMaps(query_map_records(lang, query));
    const caches = pipeline_config.resources.caches;
    const missing = (['worldAreas', 'mapAreaConfigs'] as const).filter(key => !caches[key]);
    if (missing.length) throw new Error('Wiki map assembly requires resources.caches.' + missing.join(' and resources.caches.')
        + '; use an explicit maps query for a read-only snapshot comparison.');
    return assemble_snapshot_maps(lang, genshindb, caches);
}

function query_map_records(lang: MapLanguage, query: QueryFunction<MapRecord>) {
    const language = lang === 'zh_hans' ? Language.ChineseSimplified : Language.English;
    const records = query('names', { resultLanguage: language, queryLanguages: [language],
        matchCategories: true, verboseCategories: true, matchNames: false, matchAliases: false, matchAltNames: false });
    if (!Array.isArray(records) || !records.length) throw new Error(`Map source snapshot is missing for ${lang}`);
    return records;
}

/** Source tables, localized label text and resource references all belong to the supplied generation. */
export function assemble_snapshot_maps(lang: MapLanguage, client: Pick<typeof genshindb, 'maps' | 'getRecord'>,
    caches: NonNullable<MapAssemblyOptions['caches']>) {
    const language = lang === 'zh_hans' ? Language.ChineseSimplified : Language.English;
    return assembleMaps(query_map_records(lang, client.maps), { caches,
        getLabelText: () => client.getRecord<MapLabelTextInput>('maps', 'map-settings-label-text', {language}) });
}
