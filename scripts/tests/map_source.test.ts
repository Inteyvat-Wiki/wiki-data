import test from 'node:test';
import assert from 'node:assert/strict';
import type {MapRecord, QueryFunction} from '@inteyvat-wiki/genshin-db';
import {get_map_records} from '../../src/utils/map_source';
import {pipeline_config} from '../../src/utils/config';

test('production requires both area caches before querying, historical comparisons never inherit them', () => {
    const caches = pipeline_config.resources.caches;
    const previous = {...caches};
    try {
        delete caches.worldAreas;
        delete caches.mapAreaConfigs;
        assert.throws(() => get_map_records('en'), /worldAreas.*mapAreaConfigs/);
        caches.worldAreas = 'not-opened';
        assert.throws(() => get_map_records('en'), /mapAreaConfigs/);
        const source = {id:'scene-3', kind:'scene', data:{scene_id:3}} as MapRecord;
        caches.mapAreaConfigs = 'not-opened-either';
        assert.deepEqual(get_map_records('en', (() => [source]) as unknown as QueryFunction<MapRecord>), [source]);
    } finally {
        delete caches.worldAreas;
        delete caches.mapAreaConfigs;
        Object.assign(caches, previous);
    }
});
