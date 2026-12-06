import { loadConfig } from '../../config/pipeline.cjs';
import { requireMapReferenceCaches } from './map_inputs';

/** Historical inputs must not inherit today's environment or mutable prepared.json. */
export function readMapReferenceConfig(file: string) {
    const config = loadConfig({file, env: {}, usePreparedResources: false});
    if (config.query.backend !== 'snapshot' || !config.query.snapshot)
        throw new Error('Map reference config must pin query.snapshot');
    const {mapBase, maps, mapAreaConfigs} = config.resources.caches;
    requireMapReferenceCaches(config.resources.caches);
    return {snapshotId: config.query.snapshot, cacheRoot: config.cache.exports, indexes: config.cache.indexes,
        caches: {mapBase, maps, mapAreaConfigs}};
}
