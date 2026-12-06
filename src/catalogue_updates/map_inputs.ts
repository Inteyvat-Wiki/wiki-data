import type { MapAssemblyOptions } from '../assembly/maps';
import type { CatalogueIssue } from './types';

type Caches = NonNullable<MapAssemblyOptions['caches']>;
const mapReferences = ['mapBase', 'maps', 'mapAreaConfigs'] as const;

export function requireMapReferenceCaches(caches: Caches) {
    const missing = mapReferences.filter(key => !caches[key]);
    if (missing.length) throw new Error('Map reference migration requires explicit map caches: ' + missing.join(', '));
}

// The directory step precedes resource extraction. Missing optional inputs reduce
// coverage; supplied, stale or unreadable inputs must still fail normal assembly validation.
export function mapCatalogueIssues(caches: Caches): CatalogueIssue[] {
    const inputs = {mapBase: '地表标签', maps: '分层标签和遮罩', mapAreaConfigs: '地图区域配置', mapCrossScenes: '跨场景入口配图'} as const;
    return (Object.keys(inputs) as (keyof typeof inputs)[]).filter(key => !caches[key]).map(key => ({
        source: 'maps/resources/' + key, reason: `未配置 ${key}，本次目录检查不覆盖${inputs[key]}`,
    }));
}
