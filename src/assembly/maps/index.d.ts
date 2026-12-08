import type {MapRecord} from '@inteyvat-wiki/genshin-db';

/** Structural equivalent of the upstream localized map-settings-label-text record. */
export type MapLabelTextInput = MapRecord & {
    readonly id: 'map-settings-label-text';
    readonly kind: 'map_settings';
    readonly data: {readonly entries: Readonly<Record<string, {readonly hash: string; readonly text: string}>>};
};

/** Wiki evidence records, before conversion to the public display contract.
 * The two resource-only kinds also occur in historical provider snapshots. */
export type AssembledMapRecord = MapRecord;
type CacheKind = 'worldAreas' | 'mapAreaConfigs' | 'maps' | 'mapBase' | 'mapFog' | 'mapEffects' |
    'mapIcons' | 'mapLimitOutlines' | 'mapCrossScenes' | 'levelTags';
type CacheReader = (kind: CacheKind, file: string) => unknown;
export interface MapAssemblyOptions {
    caches?: Partial<Record<CacheKind, string>>;
    read?: CacheReader;
    getLabelText?: () => MapLabelTextInput | undefined;
}
export function assembleMaps(source: readonly MapRecord[], options?: MapAssemblyOptions): AssembledMapRecord[];
export function createMapCacheReader(load?: CacheReader): CacheReader;
