'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tools = require('@inteyvat-wiki/resource-tools');
const {assetKey, evidence, read} = require('./map-evidence');
const {parseIndex} = require('./resource-index');
const {sourceRecords, project, digestRows, atlasCatalogue} = require('../maps/inputs');
const {decodeObject} = require('../maps/unity');

const BIN = 'MiHoYoBinData';
const DESIGN = '31049741.blk', ART = '31049740.blk';
const LEVEL = 'Data/_ExcelBinOutput/LevelTagGroupsExcelConfigData.MiHoYoBinData';
const outlineAsset = name => `Data/_BinOutput/LevelDesign/SimplePolygons/${name}.MiHoYoBinData`;
const mapBack = name => `ART/UI/Menus/Widget/InLevel/MapBack/${name}.GameObject`;
const packKey = (file, offset) => JSON.stringify([file, offset]);
const uniq = values => [...new Set(values)];
const inside = (root, file) => {
    const rel = path.relative(root, file);
    return rel && rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel);
};
const only = (rows, label) => {
    assert.equal(rows.length, 1, `Missing or ambiguous ${label} (${rows.length} matches)`);
    return rows[0];
};
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value), {flag: 'wx'});

function context({config, output, timeoutMs = 900000}) {
    const {root, assetMap, studio, dotnet, game = 'GI'} = config.resources;
    assert(root && assetMap && studio && output, 'Native discovery requires resources.root, assetMap, studio and output');
    const realRoot = fs.realpathSync(root), map = path.resolve(assetMap), work = path.resolve(output);
    const roots = Object.fromEntries(['StreamingAssets', 'Persistent'].map(name =>
        [name, path.join(realRoot, name, 'AssetBundles', 'blocks')]));
    // Each invocation owns a fresh evidence directory; allow callers to allocate
    // an empty mkdtemp first. Never overwrite or search a previous run.
    assert(!inside(realRoot, work) && realRoot !== work, 'Evidence output overlaps client');
    fs.mkdirSync(work, {recursive: true});
    assert(!inside(realRoot, fs.realpathSync(work)) && !fs.readdirSync(work).length, 'Expected empty independent evidence output');
    function origin(source) {
        assert(path.isAbsolute(source), 'Expected absolute client block');
        const file = fs.realpathSync(source);
        const tree = Object.keys(roots).find(name => inside(roots[name], file));
        assert(tree && /^\d+\.blk$/.test(path.basename(file)), `Source outside installed client block trees: ${source}`);
        return tree;
    }
    const settings = {studio: path.resolve(studio), game, ...(dotnet && {dotnet: path.resolve(dotnet)}), timeoutMs};
    function inventory(label, types, containers) {
        const file = path.join(work, label + '.json');
        const result = tools.readAssetMap({...settings, map, output: file, types, containers: uniq(containers)});
        assert.equal(path.resolve(result.map), map);
        for (const e of result.entries) origin(e.Source);
        return {file, result};
    }
    function extract(label, entries, inputs, format = 'payload') {
        const output = path.join(work, label);
        const report = tools.extractRawResources({...settings, entries, inputs, format, output});
        return {file: path.join(output, 'extraction-report.json'), report};
    }
    return {roots, map, work, settings, origin, inventory, extract};
}
// Resolve inside one exact pack, then apply client overlay precedence. Never
// decide a .blk identity by inventory order or merge two same-name archives.
function choose(entries, preferred, ctx, label) {
    const local = entries.filter(e => ctx.origin(e.Source) === preferred);
    return only(local.length ? local : entries, label);
}
function indexEntry(entries, block, ctx) {
    return choose(entries.filter(e => e.Type === BIN && e.Container === '111' && e.Name === '0000006f'
        && path.basename(e.Source) === block && e.Offset === 0 && e.PathID === '3'), 'Persistent', ctx, block);
}
function packEntry(asset, hit, entries, preferred, ctx) {
    const {container} = assetKey(asset), {offset, block} = hit.pack;
    const row = choose(entries.filter(e => e.Type === BIN && e.Container === container && e.Offset === offset
        && Number(path.basename(e.Source, '.blk')) === block), preferred, ctx, asset);
    assert.equal(row.Name, (Number(container) >>> 0).toString(16).padStart(8, '0'), 'Design inventory name/container mismatch');
    assert(typeof row.PathID === 'string' && /^-?\d+$/.test(row.PathID), 'Inexact design PathID');
    return row;
}

/** Synchronous cold start. The filtered mapFile belongs to limit outlines;
 * clientBlockRoot is the design-index tree for WorldArea/MapArea preparers.
 * rawReportFile is the LevelTagGroups payload (not the outline payloads). */
function prepareNativeInputs(options) {
    const rows = project(sourceRecords(options), 'limitRegions');
    assert(rows.length && rows.every(r => /^\w+$/.test(r.name)), 'Missing/invalid limit region names');
    const ctx = context(options);
    const assets = uniq(rows.map(r => outlineAsset(r.name)));
    const {file, result} = ctx.inventory('design-candidates', [BIN], ['111', ...[LEVEL, ...assets].map(s => assetKey(s).container)]);
    const design = indexEntry(result.entries, DESIGN, ctx), art = indexEntry(result.entries, ART, ctx);
    const index = ctx.extract('design-index', [design], [ctx.map, file]);
    const artIndex = ctx.extract('art-index', [art], [ctx.map, file]);
    const hits = parseIndex(fs.readFileSync(only(index.report.resources, DESIGN).file),
        new Set([LEVEL, ...assets].map(s => assetKey(s).resource_key)));
    const select = (s, preferred) => packEntry(s, hits.get(assetKey(s).resource_key), result.entries, preferred, ctx);
    const designTree = ctx.origin(design.Source);
    const level = ctx.extract('level-tags', [select(LEVEL, designTree)], [ctx.map, file, index.file]);
    require('../maps/level-tag-groups').profileForPayload(only(level.report.resources, LEVEL).sha256);
    const mapFile = path.join(ctx.work, 'outline-inventory.json');
    save(mapFile, {map: ctx.map, sha256: result.sha256, entries: assets.map(s => select(s, 'Persistent'))});
    return {rawReportFile: level.file, indexReportFile: index.file, artIndexReportFile: artIndex.file,
        mapFile, clientBlockRoot: ctx.roots[designTree]};
}

// The art index is authoritative about *root packs*, not a complete index of
// every referenced Material/Shader/etc. Do not pass referenceIndexReport to
// mapAtlas: it would replace actual .map PathID hits with art-container hits.
function optionalPacks(bytes, paths) {
    const wanted = new Set(paths.map(s => assetKey(s).resource_key)), matched = new Set();
    return parseIndex(bytes, {has(key) {
        if (!wanted.has(key)) return false;
        matched.add(key); return true;
    }, [Symbol.iterator]: () => matched.values()});
}
function installedBlocks(ctx) {
    const files = new Map();
    for (const root of Object.values(ctx.roots)) {
        if (!fs.existsSync(root)) continue;
        for (const shard of fs.readdirSync(root, {withFileTypes: true}).filter(d => d.isDirectory()))
            for (const name of fs.readdirSync(path.join(root, shard.name)).filter(n => /^\d+\.blk$/.test(n))) {
                const id = Number(path.basename(name, '.blk'));
                if (!files.has(id)) files.set(id, []);
                files.get(id).push({Source: path.join(root, shard.name, name)});
            }
    }
    return files;
}
function rootEntry(file, obj) {
    return {Name: obj.Name, Type: obj.Type, PathID: obj.PathID, Source: file.Source, Offset: file.Offset};
}
// Unity resource names and actual GameObject names need not agree. For aliases
// decode the Transform hierarchy of the exact indexed CAB; never borrow another
// block's identically named object. Batch the small alias reads by source batch.
function hierarchyRoots(requests, ctx, batch, inputs) {
    if (!requests.length) return [];
    const transforms = requests.flatMap(({file: f}) => f.objects.filter(o => ['RectTransform', 'Transform'].includes(o.Type))
        .map(o => ({...rootEntry(f, o), Name: ''})));
    const roots = new Map();
    const resources = transforms.length ? ctx.extract('root-transforms-' + batch, transforms, inputs, 'serialized').report.resources : [];
    for (const row of resources) {
        const decoded = decodeObject(fs.readFileSync(row.file), read(row.metadata.file));
        if (decoded.parent.PathID !== '0') continue;
        assert.equal(decoded.gameObject.fileID, 0, 'External prefab root GameObject');
        const key = packKey(row.Source, row.Offset);
        if (!roots.has(key)) roots.set(key, []);
        roots.get(key).push(decoded.gameObject.PathID);
    }
    return requests.flatMap(({file: f, candidates}) => {
        const ids = roots.get(packKey(f.Source, f.Offset)) || [];
        const objects = ids.map(id => only(f.objects.filter(o => o.Type === 'GameObject' && o.PathID === id), 'parentless GameObject'));
        return (candidates ? objects.filter(o => candidates.has(o.PathID)) : [only(objects, 'indexed prefab root')])
            .map(o => rootEntry(f, o));
    });
}
function planRoots(ctx, paths, hits, candidates, inputs, nativeNames) {
    const blocks = installedBlocks(ctx), expected = new Map(), sources = new Set(), indexed = new Set();
    function add(file, offset, name, required) {
        const key = packKey(file, offset);
        if (!expected.has(key)) expected.set(key, new Set());
        expected.get(key).add(name); sources.add(file);
        if (required) indexed.add(key);
    }
    for (const prefab of paths) {
        const key = assetKey(prefab + '.GameObject'), pack = hits.get(key.resource_key)?.pack;
        const name = path.posix.basename(prefab);
        if (pack) {
            const {Source} = choose(blocks.get(pack.block) || [], 'Persistent', ctx, 'indexed block ' + pack.block);
            add(Source, pack.offset, name, true);
        } else {
            for (const e of candidates.filter(e => e.Container === key.container)) add(e.Source, e.Offset, name, false);
        }
    }
    const ordered = [...sources].sort(), roots = [], seenPacks = new Set();
    for (let i = 0; i < ordered.length; i += 4) {
        const output = path.join(ctx.work, 'root-inventory-' + i);
        const {inventory} = tools.inspectResourceFiles({...ctx.settings, sources: ordered.slice(i, i + 4), output, nameTypes: ['GameObject']});
        const hierarchies = [];
        for (const f of inventory.files) {
            const k = packKey(f.Source, f.Offset), names = expected.get(k);
            const objects = f.objects.filter(o => o.Type === 'GameObject');
            if (names) {
                assert(!seenPacks.has(k), 'Ambiguous serialized prefab origin'); seenPacks.add(k);
                const matches = objects.filter(o => names.has(o.Name));
                if (indexed.has(k)) {
                    if (matches.length === 1) roots.push(rootEntry(f, matches[0]));
                    else hierarchies.push({file: f}); // an indexed resource with an internal alias
                    continue;
                }
            }
            // This independently shipped prefab can have no matching source
            // table path (e.g. an additional native LayeredMap). Only inspect
            // blocks already justified by this atlas. A matching child name
            // must not promote its unrelated enclosing CAB to an atlas root.
            const hints = objects.filter(o => nativeNames.has(o.Name) || /^(LayeredMap_\d+|Map_.*_Grp.*)$/.test(o.Name));
            if (hints.length) hierarchies.push({file: f, candidates: new Set(hints.map(o => o.PathID))});
        }
        roots.push(...hierarchyRoots(hierarchies, ctx, i, [...inputs, path.join(output, 'inspection-report.json')]));
    }
    for (const k of indexed) assert(seenPacks.has(k), 'Missing indexed prefab pack: ' + k);
    assert(roots.length, 'No verified atlas prefab roots');
    return {sources: uniq(roots.map(e => e.Source)).sort(), rootEntries: roots};
}

/** Return prepare('mapAtlas', ...) options (except its own output and client
 * context). Only consume explicitly supplied, verified, current preparer outputs. */
function prepareAtlasPlan(options) {
    const {mapAreaConfigs, outlineCacheFile, artIndexReportFile} = options;
    const records = sourceRecords(options);
    const ctx = context(options);
    const configs = require('./map-area-configs').readResourceCache(mapAreaConfigs).configs;
    const outline = require('./map-limit-outlines').readResourceCache(outlineCacheFile);
    assert.equal(outline.mapInputs.limitRegions, digestRows(project(records, 'limitRegions')), 'Outline selection does not match atlas snapshot');
    const index = only(evidence().report(artIndexReportFile, 'payload').resources, ART);
    assert(index.Type === BIN && index.Offset === 0 && index.PathID === '3' && path.basename(index.Source) === ART, 'Invalid atlas art index');
    ctx.origin(index.Source);
    const {groups} = atlasCatalogue(records);
    const prefabPaths = uniq([...groups.map(g => `ART/UI/Menus/Widget/InLevel/MapLayered/LayeredMap_${g.id}`),
        ...Object.values(configs).map(c => c.prefabPath).filter(Boolean), ...(options.prefabPaths || [])]).sort();
    const boundaries = outline.outlines.filter(o => o.polygon.map_back_prefab);
    const paths = uniq([...prefabPaths, ...boundaries.map(o => mapBack(o.name).slice(0, -'.GameObject'.length))]);
    assert(paths.every(s => typeof s === 'string' && /^[\w/-]+$/.test(s)), 'Invalid native prefab resource path');
    const hits = optionalPacks(fs.readFileSync(index.file), paths.map(s => s + '.GameObject'));
    for (const o of boundaries) {
        const p = o.polygon.map_back_prefab, asset = mapBack(o.name), k = assetKey(asset).resource_key;
        assert(p.asset_path === asset && p.resource_key === k, 'MapBack resource identity mismatch');
        assert.deepEqual(hits.get(k)?.pack, {block: p.block, offset: p.offset, size: p.size}, 'MapBack art pack mismatch');
    }
    const {file, result} = ctx.inventory('prefab-hints', ['MonoBehaviour'], paths.map(s => assetKey(s + '.GameObject').container));
    const nativeNames = new Set([...paths.map(s => path.posix.basename(s)), ...outline.outlines.map(o => o.name)]);
    const roots = planRoots(ctx, paths, hits, result.entries, [file, path.resolve(artIndexReportFile)], nativeNames);
    const plan = {...roots, prefabPaths, assetMap: ctx.map, mapAreaConfigs: path.resolve(mapAreaConfigs),
        ...ctx.settings, extractImages: true, maxObjects: 36000, maxSources: 180};
    save(path.join(ctx.work, 'atlas-plan.json'), plan);
    return plan;
}
module.exports = {prepareNativeInputs, prepareAtlasPlan};
