const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const tools = require('@inteyvat-wiki/resource-tools');
const { evidence, hash, read, verify, identity } = require('./map-evidence');
const { parseIndex } = require('./resource-index');
const {parserCode, verifyParserCode} = require('./parser-code');
const CODE = [__filename, require.resolve('../maps/inputs'), require.resolve('./resource-index'), require.resolve('./map-evidence')];
const { writeSelection, selectionRows } = require('../maps/inputs');

function prepare({ client, snapshotId, studio, map, output, game = 'GI', dotnet, timeoutMs = 120000 }) {
    fs.mkdirSync(output);
    const table = writeSelection({client, snapshotId, output}, 'crossScenes');
    const selection = read(table), rows = selectionRows(selection, 'crossScenes');
    const keys = new Set(rows.flatMap(row => [row.icon, row.picture]));
    assert(keys.size, 'No cross-scene art keys');
    const sdk = { studio, game, dotnet, timeoutMs };
    const inputs = [map, table];
    const lookup = (name, types, containers) => tools.readAssetMap({ ...sdk, map,
        output: path.join(output, name + '.json'), types, containers }).entries;
    const art = lookup('index-entry', ['MiHoYoBinData'], ['111']).filter(entry =>
        path.basename(entry.Source) === '31049740.blk' && entry.Offset === 0 && entry.PathID === '3'
        && entry.Source.split(/[\\/]/i).includes('StreamingAssets'));
    assert.equal(art.length, 1, 'Ambiguous or missing client art index');
    const index = tools.extractRawResources({ ...sdk, entries: art, inputs, format: 'payload', output: path.join(output, 'art-index') });
    assert.equal(index.resources.length, 1, 'Missing extracted client art index');
    const packs = parseIndex(fs.readFileSync(index.resources[0].file), keys);
    const containers = new Map([...keys].map(key => {
        const bytes = Buffer.alloc(8);
        bytes.writeBigUInt64LE(BigInt(key));
        return [key, bytes.readInt32LE(1).toString()];
    }));
    const entries = lookup('sprite-entries', ['Sprite'], [...new Set(containers.values())]);
    const selected = new Map([...keys].map(key => {
        const { block, offset } = packs.get(key).pack;
        const matches = entries.filter(entry => entry.Container === containers.get(key)
            && Number(path.basename(entry.Source, '.blk')) === block && entry.Offset === offset);
        assert.equal(matches.length, 1, `Ambiguous or missing cross-scene Sprite: ${key}`);
        return [key, matches[0]];
    }));
    const sprites = [...selected.values()];
    const rawDir = path.join(output, 'serialized');
    const imageDir = path.join(output, 'images');
    tools.extractRawResources({ ...sdk, entries: sprites, inputs, format: 'serialized', output: rawDir });
    tools.extractResources({ ...sdk, entries: sprites, inputs, selection: 'preserve', output: imageDir });
    const proof = evidence();
    proof.remember(hash(table));
    proof.report(path.join(output, 'art-index', 'extraction-report.json'), 'payload');
    const raw = proof.report(path.join(rawDir, 'extraction-report.json'), 'serialized');
    const extraction = proof.report(path.join(imageDir, 'extraction-report.json'));
    for (const key of ['index-entry', 'sprite-entries']) proof.remember(hash(path.join(output, key + '.json')));
    const images = Object.fromEntries([...selected].map(([key, entry]) => {
        const origin = raw.resources.find(item => identity(item) === identity(entry));
        assert(origin, `Missing serialized cross-scene Sprite: ${key}`);
        const cab = read(origin.metadata.file).serializedFile.name.toLowerCase();
        const files = tools.findExportedImageCandidates(extraction.batches, entry, {serializedFile: cab});
        assert.equal(files.length, 1, `Unable to verify exported cross-scene Sprite origin: ${key}`);
        proof.remember(files[0]);
        const { file, sha256 } = files[0];
        return [key, { entry, image: { file, sha256 } }];
    }));
    const file = path.join(output, 'map-cross-scenes.json');
    fs.writeFileSync(file, JSON.stringify({ schema: 1, snapshotId, parserCode: parserCode(CODE), selectionFile: table, mapInputs: {crossScenes: selection.digest}, inputs: [...proof.inputs.values()], images }, null, 2), { flag: 'wx' });
    return { file, images: selected.size };
}

function readResourceCache(file) {
    const cache = read(file);
    assert.equal(cache.schema, 1);
    verifyParserCode(cache, CODE, 'cross-scene art');
    cache.inputs.forEach(verify);
    const selection = read(cache.selectionFile);
    selectionRows(selection, 'crossScenes');
    assert.deepEqual(cache.mapInputs, {crossScenes: selection.digest});
    for (const { image } of Object.values(cache.images))
        assert(cache.inputs.some(input => input.file === image.file && input.sha256 === image.sha256), 'Unverified cross-scene image');
    return cache;
}

module.exports = { prepare, readResourceCache };
