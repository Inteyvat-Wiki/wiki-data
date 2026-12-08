import { openBaseSnapshot, wikiSourceFolders } from './base_snapshot.cjs';
import genshindb from '@inteyvat-wiki/genshin-db';
import { pipeline_config as config } from './config';
import { PUBLISHED_LANGUAGE_CODES, type LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';

// One initialization boundary; normal public query calls remain unchanged.
export const wiki_source_folders = wikiSourceFolders;
type SourceInfo = { backend: 'legacy' | 'snapshot'; snapshotId?: string };
let client: typeof genshindb | ReturnType<typeof genshindb.createClient> | undefined;
let ready: Promise<SourceInfo> | undefined;
let info: SourceInfo | undefined;
let selected_folders: string[] | undefined;
let selected_locales: readonly LocaleCode[] | undefined;

export function initialize_genshin(options: { folders?: string[]; snapshotOnly?: boolean; locales?: readonly LocaleCode[] } = {}): Promise<SourceInfo> {
    const folders = options.folders || wiki_source_folders;
    const locales = options.locales ?? PUBLISHED_LANGUAGE_CODES;
    if (!folders.length || folders.some(folder => !wiki_source_folders.includes(folder))) return Promise.reject(new Error('Invalid Wiki source folders'));
    if (!locales.length || locales.some(locale => !PUBLISHED_LANGUAGE_CODES.includes(locale))) return Promise.reject(new Error('Invalid Wiki source locales'));
    if (selected_folders && folders.some(folder => !selected_folders!.includes(folder))) return Promise.reject(new Error('Wiki client is already pinned to a smaller selection'));
    if (selected_locales && locales.some(locale => !selected_locales!.includes(locale))) return Promise.reject(new Error('Wiki client is already pinned to a smaller locale selection'));
    selected_folders ||= [...folders];
    selected_locales ||= [...locales];
    return ready ||= (async () => {
        const { backend } = config.query;
        if (backend === 'legacy') {
            genshindb.useProvider();
            client = genshindb;
            return info = { backend };
        }
        if (backend !== 'snapshot') throw new Error(`Unknown WIKI_DATA_BACKEND: ${backend}`);
        const snapshot = await openBaseSnapshot(config, folders, {snapshotOnly: options.snapshotOnly, locales});
        client = genshindb.createClient(snapshot, {cacheRoot: config.cache.indexes});
        return info = { backend, snapshotId: snapshot.snapshotId };
    })();
}
export function genshin_source_info() { return info; }

const query = new Proxy(genshindb, {
    get(target, key) {
        if (['Language', 'Folder', 'Options', 'MatchType'].includes(String(key))) return Reflect.get(target, key);
        if (!client) throw new Error('Initialize genshin-db through initialize_genshin() before querying Wiki data');
        return Reflect.get(client, key);
    },
});
export default query;
