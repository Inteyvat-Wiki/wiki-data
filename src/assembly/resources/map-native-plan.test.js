'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const tools = require('@inteyvat-wiki/resource-tools');
const {assetKey, read, hash} = require('./map-evidence');
const {project, digestRows} = require('../maps/inputs');
const {prepareNativeInputs, prepareAtlasPlan} = require('./map-native-plan');

const level = 'Data/_ExcelBinOutput/LevelTagGroupsExcelConfigData.MiHoYoBinData';
const geometry = 'Data/_BinOutput/LevelDesign/SimplePolygons/Rim.MiHoYoBinData';
const boundary = 'ART/UI/Menus/Widget/InLevel/MapBack/Rim.GameObject';
const layer = 'ART/UI/Menus/Widget/InLevel/MapLayered/LayeredMap_1';
const u32 = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const i64 = n => { const b = Buffer.alloc(8); b.writeBigInt64LE(BigInt(n)); return b; };
const ptr = (id, file = 0) => Buffer.concat([u32(file), i64(id)]);
const str = s => Buffer.concat([u32(s.length), Buffer.from(s), Buffer.alloc((4 - s.length % 4) % 4)]);
const zero = Buffer.alloc(4);
function indexBytes(items) {
    const key = s => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(assetKey(s).resource_key)); return b; };
    return Buffer.concat([zero, u32(items.length),
        ...items.flatMap(([s], i) => [key(s), Buffer.from([1, 0]), u32(i + 1)]), Buffer.alloc(24), u32(items.length),
        ...items.flatMap(([, block, offset], i) => [u32(block), u32(1), u32(i + 1), u32(offset), u32(80)]), zero]);
}
function fixture(t) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'map-native-plan-test-'));
    t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
    const w = (...parts) => path.join(dir, ...parts);
    function write(file, value) {
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(file, Buffer.isBuffer(value) ? value : JSON.stringify(value));
        return file;
    }
    const snapshotId = 'a'.repeat(64);
    const records = [{kind: 'limit_region', name: 'Rim', data: {region_id: 13, region_type: 'LIMIT', scene_id: 3}},
        {kind: 'layer_group', data: {group_id: 1}}];
    const config = {resources: {root: w('game'), studio: w('studio'), game: 'GI', dotnet: w('runtime'),
        assetMap: write(w('current.map'), Buffer.from('current configured combined inventory'))}};
    const blk = (n, tree = 'StreamingAssets') => write(w('game', tree, 'AssetBundles', 'blocks', '00',
        n.toString().padStart(8, '0') + '.blk'), Buffer.from(tree + n));
    const entries = [], reads = [];
    t.mock.method(tools, 'readAssetMap', ({studio, map, output, containers, types, pathIDs}) => {
        assert.equal(studio, config.resources.studio); assert.equal(map, config.resources.assetMap);
        reads.push({containers, pathIDs});
        const value = {map, sha256: hash(map).sha256, entries: entries.filter(e => types.includes(e.Type)
            && (!containers || containers.includes(e.Container)) && (!pathIDs || pathIDs.includes(e.PathID)))};
        write(output, value); return value;
    });
    const ctx = {config, snapshotId, client: {snapshotId, maps: () => records}, output: w('discovery')};
    return {ctx, records, write, w, blk, entries, reads};
}
function bin(Source, asset, PathID, Offset) {
    const Container = asset ? assetKey(asset).container : '111';
    return {Source, Offset, Type: 'MiHoYoBinData', PathID, Container, Name: (Number(Container) >>> 0).toString(16).padStart(8, '0')};
}
function design(t) {
    const f = fixture(t);
    const design = bin(f.blk(31049741), null, '3', 0), art = bin(f.blk(31049740, 'Persistent'), null, '3', 0);
    const tag = bin(f.blk(25), level, '-9007199254740995', 15), rim = bin(f.blk(24, 'Persistent'), geometry, '16', 20);
    f.entries.push(bin(f.blk(25, 'Persistent'), level, '5', 15), bin(f.blk(24), geometry, '6', 20),
        bin(f.blk(31049740), null, '3', 0), {...rim, Offset: 0}, bin(f.blk(888), level, '999', 15), design, tag, art, rim);
    t.mock.method(tools, 'extractRawResources', ({entries, output, dotnet, inputs, format}) => {
        assert.equal(format, 'payload'); assert.equal(dotnet, f.ctx.config.resources.dotnet);
        assert(inputs.every(fs.existsSync));
        const [entry] = entries;
        const bytes = entry === design ? indexBytes([[level, 25, 15], [geometry, 24, 20]]) : Buffer.from('payload');
        const resource = {...entry, ...hash(f.write(path.join(output, 'raw'), bytes))};
        if (entry === tag) resource.sha256 = require('../maps/level-tag-groups').SHA256_72;
        const report = {resources: [resource]};
        f.write(path.join(output, 'extraction-report.json'), report); return report;
    });
    return {...f, design, art, tag, rim};
}
test('cold design, art, level and outline origins use full keys, offsets and the correct tree', t => {
    const f = design(t), result = prepareNativeInputs(f.ctx);
    assert(Object.values(result).every(v => path.isAbsolute(v) && fs.existsSync(v)));
    assert.equal(result.clientBlockRoot, path.dirname(path.dirname(f.design.Source)));
    for (const [field, expected] of [['rawReportFile', f.tag], ['indexReportFile', f.design], ['artIndexReportFile', f.art]])
        assert.deepEqual(read(result[field]).resources.map(({file, bytes, sha256, ...e}) => e), [expected]);
    assert.deepEqual(read(result.mapFile), {map: f.ctx.config.resources.assetMap, sha256: hash(f.ctx.config.resources.assetMap).sha256, entries: [f.rim]});
    assert.throws(() => prepareNativeInputs(f.ctx), /empty/);
});
test('duplicate candidates within the selected origin are not deduplicated by block name', t => {
    const f = design(t);
    f.entries.push({...f.rim, PathID: '9007199254740997'});
    assert.throws(() => prepareNativeInputs(f.ctx), /ambiguous.*SimplePolygons/);
});
test('reject an escaping inventory source before extraction', t => {
    const f = design(t);
    f.entries.unshift({...f.tag, Source: f.write(f.w('unrelated', '00000025.blk'), Buffer.alloc(1))});
    assert.throws(() => prepareNativeInputs(f.ctx), /outside installed client/);
    assert.equal(tools.extractRawResources.mock.callCount(), 0);
});

// Only replace the native I/O bridge. The adapter below really decodes the
// binary objects and resolves its PPtrs with the production CAB index.
test('MapBack alias root and transitive, art-unlisted CAB/PPtr targets survive cold atlas discovery', t => {
    const f = fixture(t), {ctx, w, write, blk} = f;
    const boundaryPack = {block: 100, offset: 10, size: 80};
    const limits = {mapInputs: {limitRegions: digestRows(project(f.records, 'limitRegions'))}, outlines: [{name: 'Rim',
        polygon: {map_back_prefab: {asset_path: boundary, ...boundaryPack, resource_key: assetKey(boundary).resource_key}}}]};
    const mapAreaConfigs = w('area-cache.json'), outlineCacheFile = w('outline-cache.json');
    t.mock.method(require('./map-area-configs'), 'readResourceCache', file => { assert.equal(file, mapAreaConfigs); return {configs: {}}; });
    t.mock.method(require('./map-limit-outlines'), 'readResourceCache', file => { assert.equal(file, outlineCacheFile); return limits; });
    const artSource = blk(31049740, 'Persistent'), artPayload = write(w('art.bin'), indexBytes([[boundary, 100, 10], [layer + '.GameObject', 105, 0]]));
    const artIndexReportFile = write(w('art-report.json'), {format: 'payload', status: 'complete', inputs: [hash(artSource)],
        resources: [{...bin(artSource, null, '3', 0), ...hash(artPayload)}]});
    const base = blk(100), root = blk(100, 'Persistent'), group = blk(105);
    const mat = blk(200), textures = blk(201), decoy = blk(202);
    const files = [], bytes = new Map();
    const id = (s, o, pid) => JSON.stringify([s, o, pid]);
    function cab(Source, Offset, name, names, objects) {
        files.push({Source, Offset, metadata: {name, unityVersion: '2017.4.30f1\n2', formatVersion: 17, endianness: 0,
            externals: names.map((fileName, i) => ({fileID: i + 1, fileName}))},
        objects: objects.map(([PathID, Type, Name, b]) => {
            bytes.set(id(Source, Offset, PathID), b);
            return {PathID, Type, Name, classID: 1, byteStart: '0', bytes: b.length};
        })});
    }
    const go = name => Buffer.concat([zero, zero, str(name), Buffer.from([0, 0, 1])]);
    const transform = Buffer.concat([ptr('1'), Buffer.alloc(40), zero, ptr('0')]);
    const image = Buffer.concat([ptr('1'), u32(1), ptr('3'), str(''), ptr('10', 1), Buffer.alloc(156), ptr('0'), Buffer.alloc(28)]);
    const monoScript = Buffer.concat([str('Image'), zero, Buffer.alloc(16), str('Image'), str('UnityEngine.UI'), str('UnityEngine.UI.dll'), Buffer.from([0])]);
    const ids = Array.from({length: 54}, (_, i) => (9007199254740993n + BigInt(i)).toString());
    const material = Buffer.concat([str('Material'), ptr('0'), str(''), Buffer.alloc(20), u32(ids.length),
        ...ids.flatMap((v, i) => [str('Tex' + i), ptr(v, 1), Buffer.alloc(16)]), zero, zero]);
    cab(root, 10, 'cab-rim', ['cab-material'], [['1', 'GameObject', 'ActualRoot', go('ActualRoot')], ['2', 'Transform', '', transform],
        ['3', 'MonoScript', 'Image', monoScript], ['4', 'MonoBehaviour', '', image]]);
    cab(base, 10, 'cab-old', [], [['1', 'GameObject', 'Rim', go('Rim')]]);
    cab(group, 0, 'cab-layer', [], [['1', 'GameObject', 'LayeredMap_1', go('LayeredMap_1')]]);
    cab(group, 90, 'cab-native-layer', [], [['1', 'GameObject', 'LayeredMap_345', go('LayeredMap_345')], ['2', 'Transform', '', transform]]);
    cab(group, 99, 'cab-unrelated', [], [['1', 'GameObject', 'NotMap', go('NotMap')], ['2', 'Transform', '', transform],
        ['3', 'GameObject', 'LayeredMap_789', go('LayeredMap_789')],
        ['4', 'Transform', '', Buffer.concat([ptr('3'), Buffer.alloc(40), zero, ptr('2')])]]);
    cab(mat, 4, 'cab-material', ['cab-tex'], [['10', 'Material', '', material]]);
    for (const [source, name] of [[textures, 'cab-tex'], [decoy, 'cab-other']])
        cab(source, 8, name, [], ids.map(v => [v, 'Texture2D', '', str('Tex' + v)]));
    f.entries.push({Type: 'MonoBehaviour', Container: assetKey(layer + '.GameObject').container, Source: group, Offset: 0, PathID: '2'},
        ...files.filter(c => [mat, textures, decoy].includes(c.Source)).flatMap(c => c.objects.map(o => ({...o, Source: c.Source, Offset: c.Offset, Container: ''}))));
    t.mock.method(tools, 'inspectResourceFiles', ({sources, output}) => {
        const inventory = {schema: 1, files: files.filter(c => sources.includes(c.Source))};
        const file = write(path.join(output, 'inventory.json'), inventory);
        write(path.join(output, 'inspection-report.json'), {kind: 'inventory', status: 'complete', inputs: sources.map(hash), inventory: hash(file)});
        return {inventory};
    });
    t.mock.method(tools, 'extractRawResources', ({entries, output, format}) => {
        assert.equal(format, 'serialized');
        const resources = entries.map((entry, i) => {
            const {Source, Offset, PathID} = entry, b = bytes.get(id(Source, Offset, PathID));
            const serializedFile = files.find(c => c.Source === Source && c.Offset === Offset).metadata;
            const meta = write(path.join(output, i + '.json'), {format, entry, bytes: b.length, serializedFile});
            return {...entry, ...hash(write(path.join(output, i + '.bin'), b)), metadata: hash(meta)};
        });
        const report = {kind: 'raw', status: 'complete', format, inputs: [...new Set(entries.map(e => e.Source))].map(hash), entries, resources};
        write(path.join(output, 'extraction-report.json'), report); return report;
    });
    const plan = prepareAtlasPlan({...ctx, mapAreaConfigs, outlineCacheFile, artIndexReportFile});
    assert.deepEqual(new Set(plan.sources), new Set([root, group]));
    assert.deepEqual(plan.prefabPaths, [layer]);
    assert.equal(plan.rootEntries.find(e => e.Name === 'ActualRoot').Source, root);
    assert(plan.rootEntries.some(e => e.Name === 'LayeredMap_345' && e.Offset === 90));
    assert(!plan.rootEntries.some(e => e.Offset === 99));
    const cache = read(require('./map-atlas').prepare({...plan, output: w('extracted'), extractImages: false}).file);
    assert(f.reads.some(r => r.pathIDs?.includes('10')) && f.reads.some(r => ids.every(v => r.pathIDs?.includes(v))));
    assert.deepEqual(cache.objects.filter(o => o.entry.Type === 'Texture2D').map(o => [o.entry.Source, o.entry.PathID]),
        ids.map(v => [textures, v]));
    assert(!cache.objects.some(o => o.references.some(r => !['resolved', 'null'].includes(r.status))));
});
