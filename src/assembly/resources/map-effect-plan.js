'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tools = require('@inteyvat-wiki/resource-tools');
const {sourceRecords, project, digestRows, atlasCatalogue} = require('../maps/inputs');
const {decodeObject} = require('../maps/unity');
const {fogMaterialFormats} = require('../maps/fog');
const {assetKey, evidence, identity, read} = require('./map-evidence');
const {parseIndex} = require('./resource-index');

const FAIRYBOOK_ART_INDEX_72 = '56cd03ba6fc41357c552c4442f66863251095c60bb565fd571daa67aa0fef82a';
const mapBack = 'ART/UI/Menus/Widget/InLevel/MapBack/';
function one(values, label) {
    assert.equal(values.length, 1, label + ': expected one match, got ' + values.length);
    return values[0];
}

// Standalone open-area boundaries, not every limit-region MapBack (e.g.
// Penumbra state replacements or the main world's GlobalOpenArea).
function selectEffects(records, base, outlines, indexHash) {
    const scenes = project(records, 'scenes'), regions = project(records, 'limitRegions');
    assert.equal(digestRows(scenes), base.mapInputs.scenes, 'Map input changed: scenes');
    assert.equal(digestRows(regions), outlines.mapInputs.limitRegions, 'Map input changed: limitRegions');
    const byId = new Map(outlines.outlines.map(o => [o.id, o]));
    const assets = [], sceneIds = [];
    for (const scene of base.scenes) {
        const {sceneId, config, controller} = scene;
        const family = regions.filter(r => r.sceneId === sceneId && r.type === 'LIMIT_REGION_TYPE_BIGWORLD'
            && /^BigWorld_\w+_OpenArea_\d+$/.test(r.name));
        const candidates = family.filter(r => {
            const outline = byId.get(r.id);
            assert(outline && outline.sceneId === sceneId && outline.name === r.name, 'Missing matching outline: ' + r.name);
            return outline.polygon.map_back_prefab;
        });
        let region;
        if (config.name === 'MapFairybook') {
            // The 7.2 all-open preview includes the final Fairy Tales state. The
            // four indexed covers are distinct assets, not interchangeable hits.
            assert.equal(indexHash, FAIRYBOOK_ART_INDEX_72, 'Unverified Fairybook effect selection for this art index');
            region = one(candidates.filter(r => r.name === 'BigWorld_FairyBook_OpenArea_005'), '7.2 Fairybook final MapBack');
        } else {
            if (!candidates.length) continue;
            region = one(candidates, 'Ambiguous open-area boundary for ' + config.name);
        }
        assert(scenes.some(s => s.id === sceneId) && controller.sceneId === sceneId && !sceneIds.includes(sceneId),
            'Missing or conflicting map-effect scene: ' + sceneId);
        sceneIds.push(sceneId);
        const boundary = byId.get(region.id).polygon.map_back_prefab;
        const boundaryPath = mapBack + region.name + '.GameObject';
        assert.equal(boundary.asset_path, boundaryPath, 'MapBack path mismatch: ' + region.name);
        assets.push({asset: boundaryPath, type: 'GameObject', boundary},
            {asset: config.prefabPath + '.GameObject', type: 'GameObject', controller: scene.controllerSource});
        const refs = controller.groups.flatMap(g => g.references);
        if (refs.every(p => p.PathID === '0')) continue; // A boundary alone is still a scene effect.
        assert(controller.groups.every(g => g.references.length === 2 && g.references.every(p => p.fileID === 0 && p.PathID !== '0')),
            'Incomplete native fog references in ' + config.name);
        const formats = fogMaterialFormats(fs.readFileSync(scene.controllerSource.file), controller.unparsedOffset);
        for (const group of controller.groups) for (const format of [formats.mask, formats.outline]) {
            const name = format.replace('{0}', group.id);
            assets.push({asset: formats.directory + name + '.Material', type: 'Material', name});
        }
    }
    assert(sceneIds.length, 'No indexed standalone open-area effects for the supplied maps source');
    return {assets, sceneIds: sceneIds.sort((a, b) => a - b)};
}

function indexPacks(assets, bytes) {
    const hits = parseIndex(bytes, new Set(assets.map(a => assetKey(a.asset).resource_key)));
    return assets.map(a => {
        const key = assetKey(a.asset).resource_key, {pack} = hits.get(key);
        if (a.boundary) {
            const {resource_key, block, offset, size} = a.boundary;
            assert(resource_key === key && block === pack.block && offset === pack.offset && size === pack.size,
                'Outline does not match the active art index: ' + a.asset);
        }
        return {...a, pack};
    });
}

// Locate only requested block numbers under the configured client. In
// particular do not take the first hit of a recursive *.blk search.
function locateBlocks(root, blocks) {
    const found = new Map([...blocks].map(id => [id, []]));
    for (const tree of ['Persistent', 'StreamingAssets']) {
        const dir = path.join(root, tree, 'AssetBundles', 'blocks');
        if (!fs.existsSync(dir)) continue;
        for (const shard of fs.readdirSync(dir, {withFileTypes: true}).filter(s => s.isDirectory())) {
            for (const id of found.keys()) {
                const file = path.join(dir, shard.name, String(id).padStart(8, '0') + '.blk');
                if (fs.existsSync(file)) found.get(id).push(file);
            }
        }
    }
    return new Map([...found].map(([id, files]) => [id, one(files, 'Missing or ambiguous client block ' + id)]));
}

function inventoryEntry(file, o) {
    assert(typeof o.PathID === 'string' && /^-?\d+$/.test(o.PathID), 'Expected an exact serialized PathID');
    return {Name: o.Name || '', Type: o.Type, PathID: o.PathID, Source: file.Source, Offset: file.Offset};
}

// The art path and the root GameObject can have different names. Use the
// parentless transform's local GameObject pointer in that exact indexed CAB.
function rootEntry(target, transforms) {
    const {file, asset, type} = target;
    if (type === 'Material') return inventoryEntry(file, one(file.objects.filter(o => o.Type === type), asset));
    const top = one(file.objects.filter(o => ['Transform', 'RectTransform'].includes(o.Type)).map(o => {
        const key = identity(inventoryEntry(file, o));
        const t = transforms.get(key);
        assert(t, 'Missing transform evidence for ' + asset + ': ' + o.PathID);
        return t;
    }).filter(t => t.parent.PathID === '0'), 'Prefab root for ' + asset);
    assert(top.type === 'RectTransform' && top.parent.fileID === 0 && top.gameObject.fileID === 0, 'Invalid prefab root: ' + asset);
    return inventoryEntry(file, one(file.objects.filter(o => o.Type === 'GameObject' && o.PathID === top.gameObject.PathID), asset));
}

function clientLocation(root, file) {
    return path.relative(root, fs.realpathSync(file)).split(path.sep).join('/');
}
/** Synchronously create the native effect graph in its own directory under output. */
function prepareEffectPlan({config, client, snapshotId, output, baseCacheFile, outlineCacheFile, artIndexReportFile}) {
    const records = sourceRecords({client, snapshotId});
    const {studio, assetMap, root, game = 'GI', dotnet} = config.resources;
    const clientRoot = fs.realpathSync(root);
    const native = {studio, game, dotnet, timeoutMs: 900000};
    baseCacheFile = path.resolve(baseCacheFile); outlineCacheFile = path.resolve(outlineCacheFile);
    artIndexReportFile = path.resolve(artIndexReportFile);
    const proof = evidence(), report = proof.report(artIndexReportFile, 'payload');
    const index = one(report.resources, 'Client art index payload');
    assert(index.Type === 'MiHoYoBinData' && index.PathID === '3' && index.Offset === 0 && path.basename(index.Source) === '31049740.blk'
        && proof.inputs.has(path.resolve(index.Source)), 'Expected a verified client art index');
    const relative = clientLocation(clientRoot, index.Source);
    assert(/^(Persistent|StreamingAssets)\/AssetBundles\/blocks\/[^/]+\/31049740\.blk$/.test(relative), 'Art index outside configured client');

    const base = require('./map-base').readResourceCache(baseCacheFile);
    const outlines = require('./map-limit-outlines').readResourceCache(outlineCacheFile);
    // A stale outline index can omit a newly indexed boundary altogether.
    // Comparing just the selected packs cannot detect that negative lookup.
    const outlineIndex = one(read(outlines.plan.artIndexReportFile).resources, 'Verified outline art index');
    assert.equal(outlineIndex.sha256, index.sha256, 'Map outlines use a different art index; rebuild mapLimitOutlines');
    const {assets, sceneIds} = selectEffects(records, base, outlines, index.sha256);
    const packs = indexPacks(assets, fs.readFileSync(index.file));
    const blocks = locateBlocks(path.resolve(root), new Set(packs.map(a => a.pack.block)));
    const sources = new Set(blocks.values());

    output = path.resolve(output);
    // The caller supplies a work directory (or a new child of an existing one).
    const parent = fs.existsSync(output) ? output : path.dirname(output);
    const location = clientLocation(clientRoot, parent);
    assert(location === '..' || location.startsWith('../') || path.isAbsolute(location), 'Effect output overlaps installed client');
    if (!fs.existsSync(output)) fs.mkdirSync(output);
    const work = path.resolve(output, 'effect-inputs');
    fs.mkdirSync(work); // Exclusive; never merge with a prior partial extraction.
    const {inventory} = tools.inspectResourceFiles({...native, sources: [...sources], nameTypes: ['GameObject'], output: path.join(work, 'inventory')});
    const targets = packs.map(a => ({...a, file: one(inventory.files.filter(f => f.Source === blocks.get(a.pack.block) && f.Offset === a.pack.offset), a.asset)}));
    const transforms = targets.filter(a => a.type === 'GameObject').flatMap(({file}) => file.objects
        .filter(o => ['RectTransform', 'Transform'].includes(o.Type)).map(o => inventoryEntry(file, o)));
    const raw = tools.extractRawResources({...native, entries: transforms, format: 'serialized', output: path.join(work, 'transforms')});
    const decoded = new Map(raw.resources.map(r => [identity(r), decodeObject(fs.readFileSync(r.file), read(r.metadata.file))]));
    const rootEntries = targets.map(a => rootEntry(a, decoded));

    // Some external materials/shaders have no usable asset-map PathID hint.
    // The prerequisite base graph already inspected client CABs. Add only
    // blocks attested by its inventories for an actual external CAB of a root.
    const externals = new Set(targets.flatMap(({file}) => file.metadata.externals.map(e => e.fileName.toLowerCase())));
    const prefab = read(base.plan.prefabCacheFile);
    for (const input of prefab.inputs.filter(i => path.basename(i.file) === 'inventory.json')) {
        for (const f of read(input.file).files) {
            if (!externals.has(f.metadata.name.toLowerCase()) || sources.has(f.Source)) continue;
            assert(/^(Persistent|StreamingAssets)\/AssetBundles\/blocks\/[^/]+\/\d+\.blk$/.test(clientLocation(clientRoot, f.Source)),
                'Base CAB dependency outside configured client: ' + f.Source);
            sources.add(f.Source);
        }
    }
    const {file: prefabCacheFile} = require('./map-atlas').prepareAtlas({...native, assetMap, sources: [...sources], rootEntries,
        catalogue: atlasCatalogue(records), extractImages: true, extractAllImages: true, output: path.join(work, 'prefabs')});
    const objects = read(prefabCacheFile).objects, graph = new Map(objects.map(o => [identity(o.entry), o]));
    const byId = new Map(objects.map(o => [o.id, o]));
    for (const [i, a] of targets.entries()) {
        const object = graph.get(identity(rootEntries[i]));
        assert(object && (a.boundary || object.name === (a.name || path.posix.basename(a.asset, '.GameObject'))),
            'Extracted root does not match indexed asset: ' + a.asset);
        if (a.type === 'GameObject' && !a.boundary) {
            const controller = one(object.references.map(r => byId.get(r.target)).filter(o => o?.decoded?.className === 'MonoLevelMap'),
                'Native controller for ' + a.asset);
            assert.equal(controller.source.sha256, a.controller.sha256, 'MapBase controller differs from effect prefab: ' + a.asset);
        }
    }
    return {entryCacheFile: base.plan.entryCacheFile, prefabCacheFile, outlineCacheFile, artIndexReportFile, sceneIds};
}

module.exports = {prepareEffectPlan, selectEffects, indexPacks, rootEntry};
