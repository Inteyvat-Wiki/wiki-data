import type { MapRecord, QueryFunction } from '@inteyvat-wiki/genshin-db';
import { PUBLISHED_LANGUAGE_CODES, type LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import genshindb from './genshin';
import { pipeline_config } from './config';
import { sourceLanguage } from './language.cjs';
import { assembleMaps, createMapCacheReader, type MapAssemblyOptions, type MapLabelTextInput, type AssembledMapRecord } from '../assembly/maps';

export const map_languages = PUBLISHED_LANGUAGE_CODES;
export type MapLanguage = LocaleCode;

export function get_map_records(lang: MapLanguage, query?: QueryFunction<MapRecord>, read?: MapAssemblyOptions['read']): AssembledMapRecord[] {
    if (query) return assembleMaps(query_map_records(lang, query));
    const caches = pipeline_config.resources.caches;
    const missing = (['worldAreas', 'mapAreaConfigs'] as const).filter(key => !caches[key]);
    if (missing.length) throw new Error('Wiki map assembly requires resources.caches.' + missing.join(' and resources.caches.')
        + '; use an explicit maps query for a read-only snapshot comparison.');
    return assemble_snapshot_maps(lang, genshindb, caches, read);
}

export function create_map_export_reader() {
    const read = createMapCacheReader();
    return (lang: MapLanguage) => get_map_records(lang, undefined, read);
}

function query_map_records(lang: MapLanguage, query: QueryFunction<MapRecord>) {
    const language = sourceLanguage(lang);
    const records = query('names', { resultLanguage: language, queryLanguages: [language],
        matchCategories: true, verboseCategories: true, matchNames: false, matchAliases: false, matchAltNames: false });
    if (!Array.isArray(records) || !records.length) throw new Error(`Map source snapshot is missing for ${lang}`);
    return records;
}

/** Source tables, localized label text and resource references all belong to the supplied generation. */
export function assemble_snapshot_maps(lang: MapLanguage, client: Pick<typeof genshindb, 'maps' | 'getRecord'>,
    caches: NonNullable<MapAssemblyOptions['caches']>, read?: MapAssemblyOptions['read']) {
    const language = sourceLanguage(lang);
    return assembleMaps(query_map_records(lang, client.maps), { caches, read,
        getLabelText: () => client.getRecord<MapLabelTextInput>('maps', 'map-settings-label-text', {language}) });
}
