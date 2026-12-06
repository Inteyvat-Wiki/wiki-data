const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Only public, localized maps records cross this boundary. Never open the
// extractor's checkout (including when replaying a native extraction report).
function sourceRecords({client, snapshotId}, language = 'English') {
    assert(typeof client?.maps === 'function' && /^[a-f0-9]{64}$/.test(snapshotId) && client.snapshotId === snapshotId,
        'Map preparation requires a client pinned to the supplied snapshotId');
    const records = client.maps('names', {resultLanguage: language, queryLanguages: [language], matchCategories: true,
        verboseCategories: true, matchNames: false, matchAliases: false, matchAltNames: false});
    assert(Array.isArray(records) && records.length, 'Missing maps source records');
    return records;
}

const projections = {
    scenes: r => r.kind === 'scene' && {id: r.data.scene_id, scriptData: r.data.script, type: r.data.scene_type},
    worldAreas: r => r.kind === 'world_area' && {id: r.data.area_id, sceneID: r.data.scene_id, areaType: r.data.level,
        areaID1: r.data.area_1_id, areaID2: r.data.area_2_id},
    limitRegions: r => r.kind === 'limit_region' && {id: r.data.region_id, name: r.name, type: r.data.region_type, sceneId: r.data.scene_id},
    crossScenes: r => r.kind === 'cross_scene_entry' && {icon: r.data.icon_key, picture: r.data.picture_key},
};
// Hash only semantic inputs actually consumed by the preparer, never the
// snapshot ID, record versions, translation or provider enumeration order.
function project(records, kind) {
    if (kind === 'icons') return require('../resources/map-icons').references(records);
    if (kind === 'atlas') {
        const {groups, layers, mapAreas, limitRegions, worldAreas} = atlasCatalogue(records);
        return Object.entries({groups, layers, mapAreas, limitRegions, worldAreas}).flatMap(([type, items]) =>
            items.map(data => ({type, data})));
    }
    assert(Object.hasOwn(projections, kind), 'Unknown map input projection: ' + kind);
    return records.map(projections[kind]).filter(Boolean);
}
function digestRows(rows) {
    const canonical = value => value && typeof value === 'object' ? Array.isArray(value) ? value.map(canonical)
        : Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;
    return require('node:crypto').createHash('sha256').update(JSON.stringify(rows.map(row => JSON.stringify(canonical(row))).sort())).digest('hex');
}
function writeSelection(options, kind) {
    const rows = project(sourceRecords(options), kind);
    assert(rows.length, 'Missing maps inputs for ' + kind);
    const file = path.resolve(options.output, kind + '-selection.json');
    fs.writeFileSync(file, JSON.stringify({schema: 1, kind, snapshotId: options.snapshotId, digest: digestRows(rows), rows}), {flag: 'wx'});
    return file;
}
function selectionRows(selection, kind) {
    assert(selection.schema === 1 && selection.kind === kind && /^[a-f0-9]{64}$/.test(selection.snapshotId)
        && Array.isArray(selection.rows) && selection.rows.length, 'Expected verified maps selection: ' + kind);
    assert.equal(selection.digest, digestRows(selection.rows), 'Map selection digest mismatch');
    return selection.rows;
}
function atlasCatalogue(records, mapConfigs = {}) {
    const from = (kind, project) => records.filter(record => record.kind === kind).map(project);
    return {
        groups: from('layer_group', r => ({id: r.data.group_id, areaIds: r.data.area_ids})),
        layers: from('layer', r => ({id: r.data.layer_id, floorId: r.data.floor_id})),
        worldAreas: from('world_area', projections.worldAreas),
        mapAreas: from('map_area', r => ({id: r.data.area_id, sceneID: r.data.scene_id})),
        limitRegions: from('limit_region', projections.limitRegions), mapConfigs,
    };
}
module.exports = {project, digestRows, sourceRecords, writeSelection, selectionRows, atlasCatalogue};
