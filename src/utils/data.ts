import { Language, type ArchiveRecord, type MiscRecord, type QueryFunction, type RecordVersions, type Outfit, type WeaponSkin, type WindGlider } from '@inteyvat-wiki/genshin-db';
import genshindb from './genshin';
import { catalogue_filename, parse_source_alias, quest_source } from './source_alias';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';

const language_map: Record<Lang, Language> = {
    'zh_hans': Language.ChineseSimplified,
    'zh_hant': Language.ChineseTraditional,
    'de': Language.German,
    'en': Language.English,
    'es': Language.Spanish,
    'fr': Language.French,
    'id': Language.Indonesian,
    'it': Language.Italian,
    'ja': Language.Japanese,
    'ko': Language.Korean,
    'pt': Language.Portuguese,
    'ru': Language.Russian,
    'th': Language.Thai,
    'tr': Language.Turkish,
    'vi': Language.Vietnamese,
}

type NameFolder = 'characters' | 'talents' | 'constellations' | 'stories' | 'voiceovers' | 'weapons' | 'artifacts'
    | 'materials' | 'foods' | 'enemies' | 'animals' | 'geographies' | 'dungeons' | 'chapters';
type SourceRow<F extends NameFolder> = (typeof genshindb)[F] extends QueryFunction<infer R> ? R : never;
function catalogue_record<F extends NameFolder>(folder: F, id: string, lang: Lang) {
    const filename = catalogue_filename(folder, id);
    const row = genshindb.getRecord<SourceRow<F> & RecordVersions>(
        folder, filename, {language: language_map[lang]});
    if (!row) throw new Error(`Missing catalogue record ${folder}/${filename} (${lang}, page ${id})`);
    return row;
}

const alias_query_options = (lang: Lang) => ({
    resultLanguage: language_map[lang],
    matchAliases: true,
});

// wiki-data uses -0, -1, ... for duplicate names while genshin-db exposes
// the same discriminator as the trailing number in its alias.
const normalize_alias_query = (name: string) =>
    name.replace(/-(\d+)$/, '$1').replace(/_/g, '');

const id_query_options = (lang: Lang) => ({
    resultLanguage: language_map[lang],
    queryLanguages: [language_map[lang]],
    matchNames: false,
    matchIds: true,
    matchAltNames: false,
    matchAliases: false,
    matchCategories: false,
});

const id_name_cache = new Map<string, string | null>();

type ArchiveFolder = 'serenitea' | 'tcg' | 'miliastra';
function read_catalogue<T>(category: string, query: QueryFunction<T>, lang: Lang): T[] {
    if (lang !== 'zh_hans' && lang !== 'en') throw new Error(`Archive language not configured: ${lang}`);
    if (typeof query !== 'function') throw new Error(`Update genshin-db: ${category} query is not available`);
    const records = query('names', {
        resultLanguage: language_map[lang],
        queryLanguages: [language_map[lang]],
        matchCategories: true, verboseCategories: true,
        matchNames: false, matchAltNames: false, matchAliases: false,
    });
    if (!Array.isArray(records) || !records.length) {
        throw new Error(`Missing genshin-db data: ${category}/${lang}. Run GenshinData-scripts export and genshin-db makeIndex first.`);
    }
    return records;
}

export const ArchiveData = {
    get_records: (category: ArchiveFolder, lang: Lang): ArchiveRecord[] => {
        const queries = { serenitea: genshindb.serenitea, tcg: genshindb.tcg, miliastra: genshindb.miliastra };
        if (!Object.hasOwn(queries, category)) throw new Error(`Unknown archive category: ${category}`);
        return read_catalogue(category, queries[category], lang);
    },
};

export const MiscData = {
    get_records: (lang: Lang): MiscRecord[] => read_catalogue('misc', genshindb.misc, lang),
};

export type OutfitSourceRecord =
    | { folder: 'outfits'; data: Outfit }
    | { folder: 'weaponskins'; data: WeaponSkin }
    | { folder: 'windgliders'; data: WindGlider };

export const OutfitData = {
    get_records: (lang: Lang): OutfitSourceRecord[] => [
        ...read_catalogue('outfits', genshindb.outfits, lang).map(data => ({ folder: 'outfits' as const, data })),
        ...read_catalogue('weaponskins', genshindb.weaponskins, lang).map(data => ({ folder: 'weaponskins' as const, data })),
        ...read_catalogue('windgliders', genshindb.windgliders, lang).map(data => ({ folder: 'windgliders' as const, data })),
    ],
};

export type NamedDataFolder = 'characters' | 'materials' | 'weapons' | 'tasks';

export function find_data_name_by_id(id: number, lang: Lang, folder: NamedDataFolder): string | null {
    const cache_key = `${lang}:${folder}:${id}`;
    if (id_name_cache.has(cache_key)) return id_name_cache.get(cache_key)!;

    // Only explicitly supported records participate in condition titles; never invoke arbitrary client members.
    const queries = { characters: genshindb.characters, materials: genshindb.materials, weapons: genshindb.weapons, tasks: genshindb.tasks };
    const result = Object.hasOwn(queries, folder) ? queries[folder](String(id), id_query_options(lang)) : undefined;
    if (result && typeof result.name === 'string' && result.name) {
        id_name_cache.set(cache_key, result.name);
        return result.name;
    }
    id_name_cache.set(cache_key, null);
    return null;
}

export function get_hyperlinks(lang: Lang) {
    let res = genshindb.hyperlinks('hyperlinks', alias_query_options(lang));
    if (!res) throw new Error(`Hyperlinks not found in genshindb`);
    return res;
}

export const CharacterData = {

    get_character: (name: string, lang: Lang) => {
        return catalogue_record('characters', name, lang);
    },

    get_talents: (name: string, lang: Lang) => {
        return catalogue_record('talents', name, lang);
    },

    get_constellations: (name: string, lang: Lang) => {
        return catalogue_record('constellations', name, lang);
    },

    get_stories: (name: string, lang: Lang) => {
        return catalogue_record('stories', name, lang);
    },

    get_voiceovers: (name: string, lang: Lang) => {
        return catalogue_record('voiceovers', name, lang);
    },
}

export const WeaponData = {

    get_weapon: (name: string, lang: Lang) => {
        return catalogue_record('weapons', name, lang);
    },

}

export const ArtifactData = {

    get_artifact: (name: string, lang: Lang) => {
        return catalogue_record('artifacts', name, lang);
    },
}

export const MaterialData = {

    find_material: (id: number, lang: Lang) => {
        const item = genshindb.materials(String(id), id_query_options(lang));
        return item?.id === id ? item : undefined;
    },

    get_material: (name: string, lang: Lang) => {
        return catalogue_record('materials', name, lang);
    },

    get_material_by_id: (id: number, lang: Lang) => {
        const res = genshindb.materials(String(id), id_query_options(lang));
        if (!res) throw new Error(`Material ID ${id} not found in genshindb (${lang})`);
        return res;
    },

    get_food: (name: string, lang: Lang) => {
        return catalogue_record('foods', name, lang);
    }
}

export const LivingBeingData = {

    get_enemy: (name: string, lang: Lang) => {
        return catalogue_record('enemies', name, lang);
    },

    get_animal: (name: string, lang: Lang) => {
        return catalogue_record('animals', name, lang);
    },
}

export const GeographyData = {

    get_region_intro: (filename: string, lang: Lang) => {
        const record = genshindb.getRecord('regionintros', filename, { language: language_map[lang] });
        if (!record) throw new Error(`Region introduction ${filename} not found in genshindb`);
        return record;
    },

    get_geography: (name: string, lang: Lang) => {
        return catalogue_record('geographies', name, lang);
    },

    get_dungeon: (name: string, lang: Lang) => {
        return catalogue_record('dungeons', name, lang);
    },
}

export const MapData = {
    get_record: (id: string, lang: Lang) => genshindb.maps(id, id_query_options(lang)),

    get_maplayer: (name: string, lang: Lang) => {
        name = normalize_alias_query(name);
        let res = genshindb.maplayers(name, alias_query_options(lang));
        if (!res) throw new Error(`Map layer ${name} not found in genshindb`);
        return res;
    },
}

export const BookData = {
    get_book: (name: string, lang: Lang) => {
        const res = genshindb.books(name, {
            ...alias_query_options(lang),
            matchNames: false,
            matchAltNames: false,
        });
        if (!res || !res.alias.includes(name)) throw new Error(`Book ${name} not found in genshindb`);
        return res;
    },
}

export const DocumentData = {
    get_document: (name: string, lang: Lang) => {
        const res = genshindb.documents(name, {
            ...alias_query_options(lang),
            matchNames: false,
            matchAltNames: false,
        });
        if (!res || res.alias !== name) throw new Error(`Document ${name} not found in genshindb`);
        return res;
    },
}

export const ChapterData = {

    get_chapter: (name: string, lang: Lang) => {
        return catalogue_record('chapters', name, lang);
    },
}

export const TaskData = {

    get_task: (name: string, lang: Lang) => {
        const {id, alias} = quest_source(name);
        const res = genshindb.tasks(alias, { ...alias_query_options(lang), matchNames: false, matchAltNames: false });
        if (!res || res.alias !== alias || id !== res.id) throw new Error(`Task ${name} not found in genshindb`);
        return res;
    },
}

export const QuestItemData = {
    find_quest_item: (id: number, lang: Lang) => {
        const item = genshindb.questitems(String(id), id_query_options(lang));
        return item?.id === id ? item : undefined;
    },
    
    get_quest_item: (name: string, lang: Lang) => {
        const key = parse_source_alias(name);
        if (key?.kind !== 'QuestItem') throw new Error(`Invalid quest item alias: ${name}`);
        const res = genshindb.questitems(String(key.id), id_query_options(lang));
        if (res?.id !== key.id || res.alias !== name) throw new Error(`Quest item ${name} not found in genshindb (${lang})`);
        return res;
    }
}

export const NpcData = {

    get_npcs: (lang: Lang) => genshindb.npcs('names', {
        ...alias_query_options(lang), matchCategories: true, verboseCategories: true,
    }) || [],

    get_npc: (name: string, lang: Lang) => {
        const key = parse_source_alias(name);
        if (key?.kind !== 'NPC') throw new Error(`Invalid NPC alias: ${name}`);
        const result = genshindb.npcs(String(key.id), id_query_options(lang));
        if (result?.id !== key.id || result.alias !== name) throw new Error(`NPC ${name} not found in genshindb (${lang})`);
        return result;
    },
}

export const InteractionData = {

    get_giving: (id: number): { items: { id: number, count: number }[], choices?: { id: number }[], count?: number, remove: boolean } | undefined => {
        return genshindb.interactionGiving(id);
    },

    // perform_cfg 是 interaction 的资源键，通过公开接口精确读取；找不到时再按对话 id 查找。
    find_interaction: (name: string) =>
        get_interaction_data(name) || null,

    find_interaction_by_dialog_ids: (ids: number[]) => {
        for (const id of ids) {
            const cached = interaction_by_id_cache.get(id);
            if (cached !== undefined) {
                if (cached) return cached;
                continue;
            }
            const result = genshindb.interactions(String(id), {
                matchIds: true,
                matchNames: false,
                matchAltNames: false,
                matchAliases: false,
                matchCategories: false,
            }) || null;
            interaction_by_id_cache.set(id, result);
            if (result) return result;
        }
        return null;
    },

    get_interaction: (name: string) => {
        const res = InteractionData.find_interaction(name);
        if (!res) throw new Error(`InterAction ${name} not found in genshindb`);
        return res;
    },
}

// 同一 interaction 会被多个对话引用（不同对话 id 子集），按名缓存避免重复解析
const interaction_cache = new Map<string, any>();
const interaction_by_id_cache = new Map<number, any | null>();

function get_interaction_data(name: string): any {
    if (interaction_cache.has(name)) return interaction_cache.get(name);
    const result = genshindb.getRecord('interactions', name, { language: 'English' }) || null;
    interaction_cache.set(name, result);
    return result;
}
