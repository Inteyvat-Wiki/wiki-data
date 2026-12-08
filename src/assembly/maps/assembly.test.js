const test = require('node:test');
const assert = require('node:assert/strict');
const {assembleMaps, createMapCacheReader} = require('./index');
const {project, digestRows, sourceRecords} = require('./inputs');
const record = (kind, id, data = {}, more = {}) => ({schema: 1, kind, id, data, relations: [], diagnostics: [],
    name: '', description: '', texts: [], source: {file: 'fixture', id, fields: [], hashes: []}, ...more});
const world = record('world_area', 'world-area-7', {scene_id: 3, level: 'LEVEL_1', area_id: 7, area_1_id: 7});
const area = record('map_area', 'map-area-18', {scene_id: 3, area_id: 18});
const scene = record('scene', 'scene-3', {scene_id: 3});
const point = record('point', 'point-3-4', {}, {relations: [{role: 'quest_control', category: 'maps', id: 'q'}]});
const entry = record('cross_scene_entry', 'cross-scene-entry-1', {icon_key: '1000', picture_key: '2000'});
const real = require('./fixtures/world-area-client.json').find(row => row.scene === 102).expected.level1Areas[0];
const lookup = record('map_settings', 'map-settings-label-text', {entries: {UI_TEST: {hash:'42',text:'Place'}}});

test('no resource reads for a base query; auxiliary label dictionary is never a Wiki item', () => {
    const input = [world, scene, lookup];
    assert.deepEqual(assembleMaps(input, {read: assert.fail}), [world, scene]);
});
test('resource assembly is detached, bilingual and reproducible across snapshot selections', () => {
    const before = [scene, world, area, point, entry, lookup], original = structuredClone(before);
    const content = {worldAreas: {snapshotId: 'a'.repeat(64), mapInputs: {worldAreas: digestRows(project(before, 'worldAreas'))},
        scenes: [{scene_id:3, file:'native', source:{kind:'client-world-area'}, data:{level1Areas: [
            {level1Area:{id1:7, polygonData:{roadPoints:[{x:1,z:2}]}}}]}}]},
        mapAreaConfigs: {source:{kind:'client-map-area'}, configs: {18:{id:1,prefabPath:'first',hideScenePointList:[4,4]}}},
        mapCrossScenes: {images:{1000:{image:{file:'icon'}},2000:{image:{file:'picture'}}}}};
    const verified = [];
    const options = {caches: {worldAreas:'a',mapAreaConfigs:'b',mapCrossScenes:'c'},
        read: createMapCacheReader(key => { verified.push(key); return content[key]; })};
    function byId(rows) { return Object.fromEntries(assembleMaps(rows, options).map(r => [r.id, r])); }
    const out = byId(before);
    assert.deepEqual(out[world.id].data.polygons, [{file:'native',source:{kind:'client-world-area'},points:[{x:1,z:2}]}]);
    assert.deepEqual(out[point.id].relations.map(x => x.role), ['map_area_control','quest_control']);
    assert.equal(out[area.id].data.config.prefab, 'first');
    assert.deepEqual(out[area.id].diagnostics, ['config_inner_id_differs_from_lookup_key']);
    assert.deepEqual(out[entry.id].data.icon, {file:'icon'});
    const translated = before.toReversed().map(r => ({...r,name:'另一个语言',introducedVersion:'7.2'}));
    assert.deepEqual(byId(translated)[world.id].data, out[world.id].data);
    assert.deepEqual(byId(before),out);
    assert.deepEqual(before,original);
    assert.throws(() => byId(before.map(r => r === world ? {...r,data:{...r.data,area_id:8}} : r)), /Map input changed: worldAreas/);
    assert.throws(() => byId(Object.values(out)), /already assembled/);
    assert.deepEqual(verified, ['worldAreas', 'mapAreaConfigs', 'mapCrossScenes']);
});
test('native client multipart geometry retains disconnected pieces and empty named areas', () => {
    const row = (id, level, id2) => record('world_area','world-area-'+id, {scene_id:102,level,area_1_id:900,area_2_id:id2});
    const rows = [row(1,'LEVEL_1'),row(2,'LEVEL_2',90002),row(3,'LEVEL_2',99999)];
    const out = assembleMaps(rows,{caches:{worldAreas:'areas'},read:()=>({scenes:[
        {scene_id:102, file:'native',source:{kind:'client-world-area'}, data:{level1Areas:[{
            level1Area:real.level1Area, level2Areas:real.level2Areas.filter(a=>a.id2===90002)}]}}]})});
    assert.equal(out[1].data.polygons.length,2); assert.equal(out[2].data.polygons,undefined);
});
test('scene-specific effects supersede the same fog and never create dangling scenes', () => {
    const id='resource-outside-fog-3', effect=record('resource',id,{scene_id:3,category:'outside-fog',preview:'native'});
    const opts={caches:{mapFog:'a',mapEffects:'b'},read:key=>key==='mapFog'?{scenes:[{scene_id:3}]}:{records:{[id]:effect}}};
    assert.deepEqual(assembleMaps([scene],opts).find(r=>r.id===id),effect);
    assert.throws(()=>assembleMaps([world],opts),/Missing map effect scene/);
});
test('native rows and joins require exact source evidence, not snapshot enumeration order', () => {
    const snapshotId='a'.repeat(64);
    assert.throws(()=>sourceRecords({client:{snapshotId,maps:assert.fail},snapshotId:'b'.repeat(64)}),/pinned/);
    const input = [scene,world,area];
    assert.deepEqual(sourceRecords({snapshotId,client:{snapshotId,maps:(name,options)=>{
        assert.equal(name,'names'); assert.equal(options.resultLanguage,'English'); return input;
    }}}),input);
    for(const kind of ['scenes','worldAreas','atlas']) assert.equal(digestRows(project(input,kind)),digestRows(project(input.toReversed(),kind)));
    assert.throws(()=>assembleMaps(input,{caches:{mapLimitOutlines:'x'},read:()=>({outlines:[{id:4}]})}),/Unexpected/);
});
