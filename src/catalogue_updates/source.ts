import { Language, type QueryFunction } from '@inteyvat-wiki/genshin-db';
import type { BilingualRecord, CatalogueIssue, EntryProposal, SourceFolder, SourceRecord } from './types';
import type { MapLanguage } from '../utils/map_source';
import type { AssembledMapRecord } from '../assembly/maps';
import { mapCatalogueIssues, requireMapReferenceCaches } from './map_inputs';
import { catalogue_filename } from '../utils/source_alias';

// Only catalogue metadata is retained, not dialogue bodies or image binaries.
const metadata = ['name', 'id', 'alias', 'dupealias', 'type', 'category', 'categoryType', 'typeText', 'order',
    'show', 'isDisuse', 'associationType', 'sortOrder', 'regionId', 'characterId', 'characterName', 'character',
    'avatarId', 'avatarName', 'avatar', 'weaponType', 'quality', 'chapterId', 'chapter', 'chapterName',
    'numberName', 'taskIds', 'questType', 'questId', 'questDataId', 'fileId', 'parentId', 'kind',
    'sceneId', 'scene_id', 'scene', 'source', 'relations', 'evidence', 'isDefault', 'data', 'releaseVersion',
    'furniture_type', 'descriptionRaw', 'description', 'story', 'sortRank', 'costs', 'foodtype', 'setId', 'codexId', 'documentKind'];

function record(value: unknown): SourceRecord {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid upstream catalogue record');
    const raw = value as Record<string, unknown>;
    if (raw.name !== undefined && raw.name !== null && typeof raw.name !== 'string') throw new Error('Invalid upstream name');
    if (raw.introducedVersion != null && typeof raw.introducedVersion !== 'string') throw new Error('Invalid upstream introduction version');
    if (raw.id !== undefined && typeof raw.id !== 'string' && typeof raw.id !== 'number') throw new Error('Invalid upstream ID');
    if (raw.alias !== undefined && typeof raw.alias !== 'string'
        && !(Array.isArray(raw.alias) && raw.alias.every(item => typeof item === 'string'))) throw new Error('Invalid upstream alias');
    return {...Object.fromEntries(metadata.filter(key => Object.hasOwn(raw, key)).map(key => [key, raw[key]])),
        name: typeof raw.name === 'string' ? raw.name : '',
        ...(typeof raw.introducedVersion === 'string' ? {version: raw.introducedVersion} : {})} as SourceRecord;
}

export function readLanguage(query: QueryFunction<unknown>, language: 'English' | 'ChineseSimplified'): Map<string, SourceRecord> {
    const result = query('names', {resultLanguage: Language[language], queryLanguages: [Language[language]], matchCategories: true,
        verboseCategories: true, matchNames: false, matchAltNames: false, matchAliases: false, dumpResult: true});
    if (!Array.isArray(result.filename) || !Array.isArray(result.result) || result.filename.length !== result.result.length)
        throw new Error(`Incomplete upstream catalogue: ${language}`);
    const records = new Map<string, SourceRecord>();
    const filenames = result.filename, values = result.result;
    filenames.forEach((filename, index) => {
        if (typeof filename !== 'string' || records.has(filename)) throw new Error(`Duplicate upstream identity: ${language}`);
        records.set(filename, record(values[index]));
    });
    return records;
}

export function pairRecords(folder: SourceFolder, english: ReadonlyMap<string, SourceRecord>, chinese: ReadonlyMap<string, SourceRecord>,
    onIssue?: (issue: CatalogueIssue) => void): BilingualRecord[] {
    const result: BilingualRecord[] = [];
    for (const filename of new Set([...english.keys(), ...chinese.keys()])) {
        const en = english.get(filename), zh = chinese.get(filename), identity = `${folder}/${filename}`;
        const reason = !en || !zh ? `缺少${!en ? '英文' : '简体中文'}可查询条目，未自动追加`
            : en.id !== zh.id || en.version !== zh.version ? '双语源身份或版本不一致，未自动追加' : undefined;
        if (reason) {
            if (!onIssue) throw new Error(`Bilingual upstream catalogue mismatch: ${identity}`);
            onIssue({source: identity, version: en?.version ?? zh?.version, reason});
        } else result.push({english: en!, chinese: zh!, identity});
    }
    return result;
}

const nameQueryFolders = new Set<SourceFolder>(['characters', 'weapons', 'artifacts', 'materials', 'foods',
    'enemies', 'animals', 'geographies', 'dungeons', 'books', 'chapters']);

/** pairRecords already verified both localized files. Match the exporter's exact key. */
export function validateNameQuery(query: QueryFunction<unknown>, folder: SourceFolder, entry: EntryProposal): string | undefined {
    const value = folder === 'chapters' && Array.isArray(entry.value) ? entry.value[0] : entry.value;
    if (typeof value !== 'string') return '名称查询目录的值不是字符串，未追加';
    const filename = entry.identity.slice(folder.length + 1);
    if (folder !== 'books') return catalogue_filename(folder, value) === filename
        ? undefined : '目录 ID 与预期源条目文件名不一致，未追加';
    for (const language of [Language.English, Language.ChineseSimplified]) {
        const hit = query(value, {dumpResult: true, matchAliases: true, matchIds: false, matchCategories: false,
            queryLanguages: [Language.English], resultLanguage: language,
            matchNames: false, matchAltNames: false});
        if (hit.filename !== filename || hit.matchfolder !== folder || !hit.result || Array.isArray(hit.result))
            return `${language} 查询未唯一命中预期源条目，未追加`;
        const aliases = record(hit.result).alias;
        if (!(Array.isArray(aliases) ? aliases.includes(value) : aliases === value))
            return `${language} 书籍查询别名不匹配，未追加`;
    }
    return undefined;
}

export async function loadSource(folders: readonly SourceFolder[], { mapReference = false } = {}) {
    // Initialization is intentionally lazy: importing planners/tests cannot prepare source data.
    const {default: db, initialize_genshin, genshin_source_info} = require('../utils/genshin') as typeof import('../utils/genshin');
    await initialize_genshin({folders: [...folders], locales: ['zh_hans', 'en']});
    const records = new Map<SourceFolder, BilingualRecord[]>();
    const issues = new Map<SourceFolder, CatalogueIssue[]>();
    const currentMaps = new Map<MapLanguage, AssembledMapRecord[]>();
    for (const folder of folders) {
        const query = db[folder] as QueryFunction<unknown>;
        const review: CatalogueIssue[] = [];
        // Map labels, masks and native boundaries are no longer provider files.
        // The directory planner must see the same identities as the scene exporter.
        let read = (language: 'English' | 'ChineseSimplified') => readLanguage(query, language);
        if (folder === 'maps') {
            const {assemble_snapshot_maps} = require('../utils/map_source') as typeof import('../utils/map_source');
            const {pipeline_config} = require('../utils/config') as typeof import('../utils/config');
            const caches = pipeline_config.resources.caches;
            if (mapReference) requireMapReferenceCaches(caches);
            review.push(...mapCatalogueIssues(caches));
            read = language => {
                const lang = language === 'English' ? 'en' : 'zh_hans';
                const rows = assemble_snapshot_maps(lang, db, caches);
                if (mapReference) currentMaps.set(lang, rows);
                const projected = new Map(rows.map(row => [row.id, record(row)]));
                if (projected.size !== rows.length) throw new Error(`Duplicate upstream map ID: ${lang}`);
                return projected;
            };
        }
        records.set(folder, pairRecords(folder, read('English'), read('ChineseSimplified'), issue => review.push(issue)));
        issues.set(folder, review);
    }
    return {info: genshin_source_info(), currentMaps, issues: (folders: readonly SourceFolder[]) => folders.flatMap(folder => issues.get(folder) || []),
        validate: (entry: EntryProposal): string | undefined => {
            const folder = folders.find(folder => entry.identity.startsWith(folder + '/'));
            if (!folder) throw new Error(`Unknown proposal identity: ${entry.identity}`);
            return nameQueryFolders.has(folder) ? validateNameQuery(db[folder] as QueryFunction<unknown>, folder, entry) : undefined;
        },
        records: (folder: SourceFolder): readonly BilingualRecord[] => {
        const values = records.get(folder);
        if (!values) throw new Error(`Source folder was not selected: ${folder}`);
        return values;
    }};
}
