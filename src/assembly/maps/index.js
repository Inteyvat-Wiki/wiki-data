const assert = require('node:assert/strict');

const IMAGE_CORRECTIONS = { 3380401: 3340107, 3380102: 3380103, 3380103: 3380102,
    3440201: 3460601, 3460601: 3440201, 3481101: 3481102, 3481102: 3481101,
    3490602: 3490603, 3490603: 3490602 };

const modules = {
    worldAreas: 'world-areas', mapAreaConfigs: 'map-area-configs', mapCrossScenes: 'map-cross-scenes',
    mapLimitOutlines: 'map-limit-outlines', mapBase: 'map-base', mapFog: 'map-fog', mapIcons: 'map-icons',
    maps: 'maps', mapEffects: 'map-effects', levelTags: 'level-tag-groups',
};
function vector(value) {
    assert(value && typeof value === 'object' && !Array.isArray(value), 'Invalid map vector');
    const result = {};
    for (const axis of ['x','y','z']) if (Object.hasOwn(value, axis)) {
        assert(Number.isFinite(value[axis]), 'Invalid map coordinate'); result[axis] = value[axis];
    }
    return result;
}
function attachWorldAreas(records, scenes) {
    const areas = Object.values(records).filter(r => r.kind === 'world_area');
    assert.deepEqual(scenes.map(s => s.scene_id).sort((a,b) => a-b),
        [...new Set(areas.map(r => r.data.scene_id))].sort((a,b) => a-b), 'WorldArea client scene coverage mismatch');
    for (const {scene_id, data, file, source} of scenes) for (const group of data.level1Areas || []) {
        for (const [level, area] of [['LEVEL_1', group.level1Area], ...(group.level2Areas || []).map(a => ['LEVEL_2', a])]) {
            if (!area?.polygonData) continue;
            const matches = areas.filter(({data: d}) => d.scene_id === scene_id && d.level === level && d.area_1_id === area.id1
                && (level === 'LEVEL_1' || d.area_2_id === area.id2));
            assert.equal(matches.length, 1, 'Unresolved client WorldArea: ' + [scene_id, level, area.id1, area.id2].join('/'));
            const {minArea, maxArea, roadPoints} = area.polygonData;
            (matches[0].data.polygons ||= []).push({file, source: structuredClone(source), ...(minArea && {minimum: vector(minArea)}),
                ...(maxArea && {maximum: vector(maxArea)}), ...(roadPoints && {points: roadPoints.map(vector)})});
        }
    }
}
function attachConfigs(records, cache) {
    for (const record of Object.values(records).filter(r => r.kind === 'map_area')) {
        const key = String(record.data.area_id), config = cache.configs[key];
        if (!config) { record.diagnostics.push('missing_map_area_config'); continue; }
        const dst = record.data.config = {key, source: structuredClone(cache.source)};
        for (const [from, to] of Object.entries({id:'id', $type:'type', prefabPath:'prefab', sortID:'sort', index:'index',
            hideScenePointList:'hidden_point_ids', useSubAnchor:'use_sub_anchor'})) {
            if (Object.hasOwn(config, from)) dst[to] = structuredClone(config[from]);
        }
        if (config.mapPosList) dst.map_positions = config.mapPosList.map(vector);
        if (config.id !== record.data.area_id) record.diagnostics.push('config_inner_id_differs_from_lookup_key');
        for (const point of new Set(config.hideScenePointList || [])) {
            const id = 'point-' + record.data.scene_id + '-' + point;
            record.relations.push({role:'hidden_point', category:'maps', id});
            if (records[id]?.kind === 'point') {
                // The original catalogue linked MapArea controls before quest writes.
                const links = records[id].relations, at = links.findIndex(link => link.role === 'quest_control');
                links.splice(at < 0 ? links.length : at, 0, {role:'map_area_control', category:'maps', id:record.id});
            }
            else record.diagnostics.push('missing_relation:hidden_point:' + id);
        }
    }
}
function readCache(key, file) {
    return require('../resources/' + modules[key]).readResourceCache(file);
}
// A single preflight reads the same pinned native evidence for every locale.
// Keep verification scoped to that run; localized table digests are still
// matched against the verified evidence independently in assembleMaps.
function createMapCacheReader(load = readCache) {
    const verified = new Map();
    return (key, file) => {
        const id = JSON.stringify([key, file]);
        if (!verified.has(id)) verified.set(id, load(key, file));
        return verified.get(id);
    };
}
// All mutations below target detached Wiki records, never a provider object,
// immutable blob or shared query result. No client resources are mandatory.
function assembleMaps(source, {caches = {}, read = readCache, getLabelText} = {}) {
    const active = Object.keys(modules).filter(key => caches[key]);
    const rows = source.filter(r => r.id !== 'map-settings-label-text');
    if (!active.length) return rows; // Also preserves an explicitly opened historical enriched snapshot.
    assert(!rows.some(r => r.kind === 'resource' || r.kind === 'map_place' || r.kind === 'map_area' && r.data.config
        || r.kind === 'world_area' && r.data.polygons || r.kind === 'cross_scene_entry' && r.data.icon),
        'Cannot overlay resource caches on an already assembled map snapshot; open its records without caches');
    const records = Object.fromEntries(rows.map(r => [r.id, structuredClone(r)]));
    assert.equal(Object.keys(records).length, rows.length, 'Duplicate source map ID');
    // The compatible maplayers query has the same verified sprite exceptions.
    // These presentation asset names are not fields of the source layer table.
    for (const {data} of Object.values(records).filter(r => r.kind === 'layer')) {
        data.image_name = 'UI_Map_LayeredMap_' + (IMAGE_CORRECTIONS[data.layer_id] || data.layer_id);
        data.image_name_method = IMAGE_CORRECTIONS[data.layer_id] ? 'verified_sprite_correction' : 'name_convention';
    }
    const cache = key => {
        if (!caches[key]) return;
        const value = read(key, caches[key]);
        const {digestRows, project} = require('./inputs');
        for (const [kind, digest] of Object.entries(value.mapInputs || {}))
            assert.equal(digestRows(project(rows, kind)), digest, 'Map input changed: ' + kind + ' (rebuild ' + key + ')');
        return value;
    };
    function add(extra, replaces = () => false) {
        for (const [id, r] of Object.entries(extra)) {
            assert((!records[id] || replaces(records[id], r)) && r.id === id, 'Conflicting native map identity: ' + id);
            records[id] = r;
        }
    }
    const world = cache('worldAreas'), areas = cache('mapAreaConfigs'), crosses = cache('mapCrossScenes');
    if (world) attachWorldAreas(records, world.scenes);
    if (areas) attachConfigs(records, areas);
    if (crosses) for (const r of Object.values(records).filter(r => r.kind === 'cross_scene_entry')) {
        const icon = crosses.images[r.data.icon_key], picture = crosses.images[r.data.picture_key];
        assert(icon && picture, 'Incomplete art for ' + r.id);
        Object.assign(r.data, {icon: icon.image, picture: picture.image});
    }
    const limits = cache('mapLimitOutlines');
    if (limits) {
        const ids = new Set(Object.values(records).filter(r => r.kind === 'limit_region').map(r => r.data.region_id));
        for (const outline of limits.outlines) {
            assert(ids.delete(outline.id), 'Unexpected or duplicate limit outline');
            require('./limit-outline').attachOutline(records['limit-region-' + outline.id], outline);
        }
        assert(!ids.size, 'Limit outline cache and source table have different regions');
    }
    const base = cache('mapBase'), atlas = cache('maps');
    let labelText;
    if (base || atlas) {
        const lookup = getLabelText ? getLabelText() : source.find(r => r.id === 'map-settings-label-text');
        assert(lookup?.data.entries, 'Missing map-settings-label-text source record; prepare a pure maps snapshot');
        labelText = lookup.data.entries;
    }
    if (base) {
        const tiles = require('./base').baseRecords(base, caches.mapBase);
        for (const r of Object.values(tiles)) assert(records['scene-' + r.data.scene_id], 'Missing base map scene');
        add(tiles);
        const labels = require('./surface-labels');
        // The base reader verified the prefab report and serialized object hashes.
        const prefab = require('../resources/map-evidence').read(base.plan.prefabCacheFile);
        add(labels.surfaceLabelRecords(labels.buildSurfaceLabels(base, prefab), caches.mapBase, labelText));
    }
    const fog = cache('mapFog'), icons = cache('mapIcons');
    if (fog) add(require('./fog').fogRecords(fog, caches.mapFog));
    if (icons) require('../resources/map-icons').attachImages(records, icons);
    if (atlas) {
        add(require('./resources').resourceRecords(atlas, caches.maps, {base, labelText, mapConfigs: areas?.configs, catalogue: records}),
            // Atlas and surface prefab reports can describe the same serialized label.
            (prior, next) => prior.kind === 'map_place' && next.kind === prior.kind && next.source.id === prior.source.id);
        const images = Map.groupBy(Object.values(records).filter(r => r.data.category === 'atlas-image'), r => r.data.layer_id);
        for (const layer of Object.values(records).filter(r => r.kind === 'layer')) {
            const native = images.get(layer.data.layer_id) || [];
            for (const r of native) layer.relations.push({role: 'native_image', category: 'maps', id:r.id});
            if (!native.length) layer.diagnostics.push('layer_native_image_unresolved');
        }
    }
    const effects = cache('mapEffects'), tags = cache('levelTags');
    if (effects) {
        for (const r of Object.values(effects.records)) {
            assert(records['scene-' + r.data.scene_id], 'Missing map effect scene');
            if (r.data.limit_region_id) assert(records['limit-region-' + r.data.limit_region_id], 'Missing map effect limit region');
        }
        // As in the original effect enrichment, the verified scene-specific
        // decoding wins over an earlier fog/boundary view of the same resource.
        add(structuredClone(effects.records), (prior, next) => prior.kind === 'resource' && next.kind === prior.kind
            && prior.data.category === next.data.category && prior.data.scene_id === next.data.scene_id);
    }
    if (tags) require('./level-tag-groups').annotateLevelTagStates(records, tags);
    require('./place-name-rules').linkPlaceNameRules(records);
    // Match genshin-db snapshot.keys(...).sort(): the first layout in an equivalent set stays stable.
    return Object.keys(records).sort().map(id => records[id]);
}
module.exports = {assembleMaps, createMapCacheReader};
