import type db from '@inteyvat-wiki/genshin-db';

/** Internal wiki-data dispatcher. The CLI constructs the pinned table context; plans cannot supply it. */
interface Base { client: ReturnType<typeof db.createClient>; snapshotId: string }
interface Native { studio: string; map: string; game?: string; dotnet?: string; timeoutMs?: number }
interface Bounded { maxObjects?: number; maxSources?: number }
interface Entry { Source: string; Offset: number; PathID: string; Type: string; Name?: string; Container?: string }
interface ImageSelection extends Base {mapFile: string; index: string}
interface Plans {
    miliastra: ImageSelection; profileFrames: ImageSelection;
    graeaeImages: Base & {mapFile: string}; tcgPortraits: Base & {mapFile: string};
    regionIntroImages: Base & Partial<Native> & {directories?: string[]; resourceRoot?: string};
    imagePaths: Native & {resourceRoot: string; paths: Array<string | import('@inteyvat-wiki/resource-tools').ImagePathRequest>};
    images: Base & Omit<Native, 'map'> & {cacheFile: string};
    worldAreas: Base & Native & {clientBlockRoot?: string; assetMap?: string};
    mapAreaConfigs: Native & {clientBlockRoot?: string; assetMap?: string};
    mapIcons: Base & Native; mapCrossScenes: Base & Native;
    mapAtlas: Base & Native & Bounded & {assetMap: string; mapAreaConfigs?: string; sources?: string[];
        prefabPaths?: string[]; rootEntries?: Entry[]; blockRoots?: string[]; referenceIndexReport?: string; extractImages?: boolean};
    maps: Omit<Native, 'map'> & Bounded & {sources: string[]; roots: Entry[]; maxRounds?: number};
    mapEntries: Base & Native & Bounded;
    mapBase: Native & (Base | {entryCacheFile: string}) & {maxTiles?: number};
    mapFog: Native & {baseCacheFile: string; sceneIds: number[]};
    mapLimitOutlines: Native & Base & {indexReportFile?: string; artIndexReportFile?: string; rawReportFile?: string; mapFile?: string};
    mapEffects: {entryCacheFile: string; prefabCacheFile: string; outlineCacheFile: string; artIndexReportFile: string; sceneIds?: number[]};
    levelTags: {rawReportFile: string};
}
export type ResourceKind = keyof Plans;
export const supportedKinds: readonly ResourceKind[];
export function prepare<K extends ResourceKind>(kind: K, options: Plans[K] & {output: string}):
    {kind: K; cachePath: string; result: {file: string}};
