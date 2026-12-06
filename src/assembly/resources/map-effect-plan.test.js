'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {prepareEffectPlan, selectEffects, indexPacks, rootEntry} = require('./map-effect-plan');
const {assetKey, hash, identity} = require('./map-evidence');
const {project, digestRows} = require('../maps/inputs');

const mapBack = 'ART/UI/Menus/Widget/InLevel/MapBack/';
const regionRecord = (id, scene, name) => ({kind: 'limit_region', name, data: {region_id: id, scene_id: scene, region_type: 'LIMIT_REGION_TYPE_BIGWORLD'}});
const sceneRecord = id => ({kind: 'scene', data: {scene_id: id}});
const baseScene = (sceneId, name) => ({sceneId, config: {name, prefabPath: mapBack + name}, controller: {sceneId, groups: []}});
function inputs(records, baseScenes) {
    return [records, {mapInputs: {scenes: digestRows(project(records, 'scenes'))}, scenes: baseScenes},
        {mapInputs: {limitRegions: digestRows(project(records, 'limitRegions'))}, outlines: project(records, 'limitRegions').map(r => {
            const asset_path = mapBack + r.name + '.GameObject';
            return {...r, polygon: {map_back_prefab: {asset_path, resource_key: assetKey(asset_path).resource_key, block: 17, offset: 80, size: 64}}};
        })}];
}
function temporary(t) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'effect-plan-test-'));
    t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
    return dir;
}

test('scenes follow indexed open-area boundaries; fog materials follow native formats and group IDs', t => {
    const scene = baseScene(88, 'OtherMap'), plain = baseScene(24, 'NoFog');
    const records = [88, 24, 89, 12].map(sceneRecord).concat(regionRecord(3, 24, 'BigWorld_A_OpenArea_001'),
        regionRecord(4, 88, 'BigWorld_B_OpenArea_001'), regionRecord(5, 89, 'GlobalOpenArea7_2'),
        regionRecord(6, 12, 'BigWorld_NotIndexed_OpenArea_001'), regionRecord(7, 12, 'BigWorld_LIMIT_REGION_12'));
    const args = inputs(records, [scene, baseScene(89, 'Global'), plain, baseScene(12, 'OtherState')]);
    delete args[2].outlines.find(o => o.id === 6).polygon.map_back_prefab;
    const strings = ['ART/Fog/Material/', 'Cloud_{0}', 'Cloud_{0}_Outline'].map(s => {
        const b = Buffer.alloc(4 + Math.ceil(s.length / 4) * 4); b.writeInt32LE(s.length); b.write(s, 4); return b;
    });
    const file = path.join(temporary(t), 'controller.bin');
    fs.writeFileSync(file, Buffer.concat([Buffer.alloc(4), ...strings]));
    scene.controllerSource = {file}; scene.controller.unparsedOffset = 4;
    scene.controller.groups = [28, 7].map(id => ({id, references: [{fileID: 0, PathID: '1'}, {fileID: 0, PathID: '2'}]}));
    plain.controller.groups = [{id: 123, references: [{fileID: 0, PathID: '0'}, {fileID: 0, PathID: '0'}]}];
    const {assets, sceneIds} = selectEffects(...args);
    assert.deepEqual(sceneIds, [24, 88]);
    assert.deepEqual(assets.filter(a => a.type === 'Material').map(a => a.asset),
        ['Cloud_28', 'Cloud_28_Outline', 'Cloud_7', 'Cloud_7_Outline'].map(s => 'ART/Fog/Material/' + s + '.Material'));
    assert.equal(assets.filter(a => a.type === 'GameObject').length, 4);
    scene.controller.groups[0].references[1].PathID = '0';
    assert.throws(() => selectEffects(...args), /Incomplete native fog references/);
    args[0][0].data.script = 'changed';
    assert.throws(() => selectEffects(...args), /Map input changed: scenes/);
});

test('only the verified 7.2 Fairybook final cover resolves its multiple indexed stages', () => {
    const rows = [sceneRecord(42), ...['005', '002', '004', '003'].map((n, i) => regionRecord(i + 1, 42, 'BigWorld_FairyBook_OpenArea_' + n))];
    const args = inputs(rows, [baseScene(42, 'MapFairybook')]);
    const revision = '56cd03ba6fc41357c552c4442f66863251095c60bb565fd571daa67aa0fef82a';
    assert.deepEqual(selectEffects(...args, revision).assets.filter(a => a.boundary).map(a => a.asset), [mapBack + rows[1].name + '.GameObject']);
    assert.throws(() => selectEffects(...args, 'another client'), /Unverified Fairybook/);
    delete args[2].outlines[0].polygon.map_back_prefab;
    assert.throws(() => selectEffects(...args, revision), /Fairybook final MapBack/);
    args[1].scenes[0].config.name = 'Unknown';
    assert.throws(() => selectEffects(...args, revision), /Ambiguous open-area boundary/);
});

test('root is the local parentless transform owner, not its name, a child, or the first Int64', () => {
    const objects = [{Type: 'GameObject', Name: 'Region', PathID: '1'}, {Type: 'GameObject', Name: 'Other', PathID: '-9007199254740993'},
        {Type: 'RectTransform', PathID: '7'}, {Type: 'RectTransform', PathID: '8'}];
    const file = {Source: path.resolve('17.blk'), Offset: 10, objects}, target = {file, type: 'GameObject', asset: 'Region.GameObject'};
    const pointer = PathID => ({fileID: 0, PathID});
    const rect = (parent, owner) => ({type: 'RectTransform', parent: pointer(parent), gameObject: pointer(owner)});
    const transforms = new Map(objects.slice(2).map((o, i) => [identity({...o, Source: file.Source, Offset: file.Offset}),
        i ? rect('0', objects[1].PathID) : rect('8', objects[0].PathID)]));
    assert.equal(rootEntry(target, transforms).PathID, objects[1].PathID);
    transforms.values().next().value.parent.PathID = '0';
    assert.throws(() => rootEntry(target, transforms), /Prefab root for Region/);
    transforms.clear();
    assert.throws(() => rootEntry(target, transforms), /Missing transform evidence/);
    assert.throws(() => rootEntry({...target, type: 'Material', asset: 'Fog.Material'}, transforms), /Fog.Material/);
});

// A tiny counted art index with two full UInt64 keys in one block, different CABs.
function indexBytes(paths) {
    const word = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
    const key = s => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(assetKey(s).resource_key)); return b; };
    return Buffer.concat([word(0), word(paths.length), ...paths.flatMap((s, i) => [key(s), Buffer.from([1, 0]), word(i)]),
        Buffer.alloc(24), word(1), word(17), word(paths.length), ...paths.flatMap((_, i) => [word(i), word(80 + i), word(64)]), word(0)]);
}

test('a missing or duplicate full fog key is an error, not an optional effect', () => {
    const material = {asset: 'ART/Fog/Material/Cloud_7.Material', type: 'Material'};
    assert.throws(() => indexPacks([material], indexBytes(['Other/Cloud_7.Material'])), /Resource key not found/);
    assert.throws(() => indexPacks([material], indexBytes([material.asset, material.asset])), /Duplicate full resource key/);
});

test('synchronous cold plan needs only the supplied prerequisites and emits a fresh graph', t => {
    const output = temporary(t), root = path.join(output, 'game'), shard = path.join(root, 'StreamingAssets/AssetBundles/blocks/00');
    fs.mkdirSync(shard, {recursive: true});
    const write = (name, data) => { const f = path.join(output, name); fs.writeFileSync(f, JSON.stringify(data)); return f; };
    const records = [sceneRecord(77), regionRecord(4, 77, 'BigWorld_New_OpenArea_003')];
    const [, base, outlines] = inputs(records, [baseScene(77, 'Example')]);
    const block = path.join(shard, '00000017.blk'); fs.writeFileSync(block, 'block');
    const assetPaths = [outlines.outlines[0].polygon.map_back_prefab.asset_path, mapBack + 'Example.GameObject'];
    const index = path.join(shard, '31049740.blk'), payload = path.join(output, 'index.bin');
    fs.writeFileSync(index, 'index block'); fs.writeFileSync(payload, indexBytes(assetPaths));
    const artIndexReportFile = write('report.json', {status: 'complete', format: 'payload', inputs: [hash(index)],
        resources: [{Source: index, Offset: 0, PathID: '3', Type: 'MiHoYoBinData', ...hash(payload)}]});
    const snapshotId = '3'.repeat(64), client = {snapshotId, maps: () => records};
    const config = {resources: {studio: 'studio', assetMap: 'asset-map', root, caches: {mapEffects: 'must-not-be-opened'}}};
    base.scenes[0].controllerSource = {sha256: 'a'.repeat(64)};
    base.plan = {entryCacheFile: 'verified-entry', prefabCacheFile: write('base-prefab.json', {inputs: []})};
    outlines.plan = {artIndexReportFile};
    const baseCacheFile = write('base.json', base), outlineCacheFile = write('outline.json', outlines);
    const load = file => JSON.parse(fs.readFileSync(file));
    t.mock.method(require('./map-base'), 'readResourceCache', load);
    t.mock.method(require('./map-limit-outlines'), 'readResourceCache', load);
    const sdk = require('@inteyvat-wiki/resource-tools');
    t.mock.method(sdk, 'inspectResourceFiles', ({sources}) => {
        assert.deepEqual(sources, [block]);
        return {inventory: {files: ['Alias', 'Example'].map((Name, i) => ({Source: block, Offset: 80 + i, metadata: {externals: []},
            objects: [{Name, Type: 'GameObject', PathID: '9'}, {Type: 'RectTransform', PathID: '8'}]}))}};
    });
    t.mock.method(sdk, 'extractRawResources', ({entries}) => ({resources: entries.map(entry => {
        assert.equal(entry.Name, '');
        const file = path.join(output, entry.Offset + '.bin'), bytes = Buffer.alloc(108);
        bytes.writeBigInt64LE(9n, 4); fs.writeFileSync(file, bytes);
        return {...entry, file, metadata: {file: write(entry.Offset + '.json', {format: 'serialized', entry, bytes: bytes.length,
            serializedFile: {formatVersion: 17, endianness: 0, unityVersion: '2017.4.30f1\n2'}})}};
    })}));
    t.mock.method(require('./map-atlas'), 'prepareAtlas', ({rootEntries, extractAllImages, extractImages, output: dir}) => {
        assert(extractAllImages && extractImages); assert.deepEqual(rootEntries.map(e => e.Name), ['Alias', 'Example']);
        fs.mkdirSync(dir);
        const objects = rootEntries.map(entry => ({entry, name: entry.Name, references: [{target: 'controller'}]}));
        objects.push({id: 'controller', entry: {...rootEntries[1], Type: 'MonoBehaviour', PathID: '11'}, decoded: {className: 'MonoLevelMap'},
            source: {sha256: 'a'.repeat(64)}});
        return {file: write(path.relative(output, path.join(dir, 'graph.json')), {objects})};
    });
    const options = {config, client, snapshotId, output, baseCacheFile, outlineCacheFile, artIndexReportFile};
    const plan = prepareEffectPlan(options);
    assert.deepEqual(plan, {entryCacheFile: 'verified-entry', sceneIds: [77], outlineCacheFile, artIndexReportFile,
        prefabCacheFile: path.join(output, 'effect-inputs/prefabs/graph.json')});
    assert.throws(() => prepareEffectPlan({...options, output: root}), /overlaps installed client/);
    base.scenes[0].controllerSource.sha256 = 'b'.repeat(64);
    fs.writeFileSync(baseCacheFile, JSON.stringify(base));
    assert.throws(() => prepareEffectPlan({...options, output: path.join(output, 'other')}), /MapBase controller differs/);
    const boundary = outlines.outlines[0].polygon.map_back_prefab;
    boundary.offset++; fs.writeFileSync(outlineCacheFile, JSON.stringify(outlines));
    assert.throws(() => prepareEffectPlan(options), /does not match the active art index/);
    outlines.plan.artIndexReportFile = write('different-report.json', {resources: [{sha256: '9'.repeat(64)}]});
    fs.writeFileSync(outlineCacheFile, JSON.stringify(outlines));
    assert.throws(() => prepareEffectPlan(options), /outlines use a different art index/);
    assert.throws(() => prepareEffectPlan({...options, snapshotId: 'b'.repeat(64)}), /pinned/);
});
