'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {imageName} = require('@inteyvat-wiki/resource-tools');

const BATCH_SIZE = 128;
const json = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n', {flag: 'wx'});
const digest = value => createHash('sha256').update(value).digest('hex');
function fileDigest(file) {
    const hash = createHash('sha256'), buffer = Buffer.allocUnsafe(1024 * 1024);
    const fd = fs.openSync(file, 'r');
    try {
        assert(fs.fstatSync(fd).isFile(), `Expected regular file: ${file}`);
        let size;
        while ((size = fs.readSync(fd, buffer, 0, buffer.length, null))) hash.update(buffer.subarray(0, size));
        return hash.digest('hex');
    } finally { fs.closeSync(fd); }
}
function inside(directory, file) {
    const relative = path.relative(fs.realpathSync(directory), fs.realpathSync(file));
    return relative !== '' && relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
}
function exact(name) {
    const parsed = imageName(name);
    return !parsed.reason && parsed.name === name && !/^[a-f0-9]{64}$/i.test(name);
}
function stagedMisses(stage) {
    const file = path.join(stage, 'common/image-requests.json');
    assert(inside(stage, file), `Image manifest outside stage: ${file}`);
    const manifest = json(file);
    // Legacy names can contain pinned, already present or unresolved references.
    // Never fall back to them, even if the new field is absent.
    assert(manifest?.schema === 1 && Array.isArray(manifest.names) && manifest.names.every(n => typeof n === 'string')
        && Array.isArray(manifest.missing), `Invalid staged image manifest: ${file}`);
    const requests = new Set(manifest.names);
    assert(manifest.missing.every(n => requests.has(n) && exact(n)), `Invalid staged missing image names: ${file}`);
    return [...new Set(manifest.missing)].sort();
}
function inputIdentity({resources}) {
    const {assetMap, studio, root, game, dotnet} = resources;
    assert(assetMap && studio && root && game, 'Image repair requires resources.assetMap, studio, root and game');
    assert(fs.statSync(root).isDirectory(), 'resources.root must be the game resource directory');
    return {assetMap: fs.realpathSync(assetMap), sha256: fileDigest(assetMap), root: fs.realpathSync(root), game,
        studio: fs.realpathSync(studio), reader: fileDigest(path.join(studio, 'bin/AnimeStudio.dll')), dotnet: dotnet || null};
}
function readMissCache(directory, identity) {
    const cached = new Set();
    // Only completed runs publish records (one atomic rename). Separate records
    // let concurrent exports share negatives without overwriting one another.
    for (const file of fs.readdirSync(directory).filter(name => name.endsWith('.misses.json'))) {
        const entry = json(path.join(directory, file));
        assert.deepEqual(entry.identity, identity, 'Wrong image miss cache identity');
        assert(entry.schema === 1 && Array.isArray(entry.missing) && entry.missing.every(exact), 'Invalid image miss cache');
        for (const name of entry.missing) cached.add(name);
    }
    return cached;
}
function verifyBatch(config, identity, manifest, names, result) {
    assert(result?.requested === names.length && Array.isArray(result.missing), 'Invalid image batch result');
    const missing = new Set(result.missing), found = names.filter(n => !missing.has(n));
    assert(missing.size === result.missing.length && found.length + missing.size === names.length
        && result.matched === found.length && result.extracted === (found.length > 0), 'Inconsistent image batch result');

    const work = result.work;
    assert(inside(path.join(config.cache.resources, 'images'), work), 'Image batch outside extraction cache');
    const inventory = json(path.join(work, 'asset-map.json')), plan = json(path.join(work, 'image-plan.json'));
    assert(inventory.sha256 === identity.sha256 && fs.realpathSync(inventory.map) === identity.assetMap,
        'Asset map changed during image repair');
    const expected = new Set(found);
    // readAssetMap returned exact-name Sprite/Texture2D entries. Never remember
    // a negative if a name disappeared between that inventory and the plan.
    assert.deepEqual(new Set(inventory.entries.map(e => e.Name)), expected, 'Wrong image batch inventory');
    assert.deepEqual(plan.inputs, [manifest, config.resources.assetMap, path.join(work, 'asset-map.json')], 'Wrong image batch inputs');
    assert.deepEqual(new Set(plan.entries.map(e => e.Name)), expected, 'Wrong image batch selection');
    if (!found.length) return;

    // matched counts selected names, not PNGs. Use only this extraction's
    // validated files, never namesakes from older runs in the aggregate cache.
    const output = path.join(work, 'extracted'), report = json(path.join(output, 'extraction-report.json'));
    assert(report.schema === 1 && report.kind === 'images' && report.status === 'complete'
        && report.output === output && inside(work, output), `Incomplete image extraction: ${work}`);
    const files = report.validation?.images;
    assert(Array.isArray(files) && files.length === found.length, 'Missing validated images');
    assert.deepEqual(new Set(files.map(row => row.name)), expected, 'Wrong validated image names');
    for (const {name, file, sha256} of files) {
        const png = path.parse(file);
        assert(png.name === name && png.ext.toLowerCase() === '.png' && inside(output, file)
            && fileDigest(file) === sha256, `Invalid extracted image: ${name}`);
    }
}

/** Sync. Only matched > 0 warrants ONE fresh export; this function never exports or publishes. */
function repairMissingImages(config, stage, images) {
    const names = stagedMisses(stage);
    if (!names.length) return {matched: 0, missing: [], batches: []};
    const identity = inputIdentity(config);
    // Keep batch paths short on Windows; the cache record still checks the entire identity.
    const directory = path.join(config.cache.resources, 'image-retry', digest(JSON.stringify(identity)).slice(0, 24));
    fs.mkdirSync(directory, {recursive: true});
    const cached = readMissCache(directory, identity);
    const pending = names.filter(name => !cached.has(name)), batches = [];
    if (!pending.length) return {matched: 0, missing: names, batches};

    const run = fs.mkdtempSync(path.join(directory, 'run-')), misses = [];
    for (let i = 0; i < pending.length; i += BATCH_SIZE) {
        const batch = pending.slice(i, i + BATCH_SIZE);
        const manifest = path.join(run, `requests-${batches.length + 1}.json`);
        save(manifest, {schema: 1, names: batch});
        const result = images(config, {manifest, apply: true});
        verifyBatch(config, identity, manifest, batch, result);
        misses.push(...result.missing);
        batches.push({manifest, work: result.work});
    }
    assert.deepEqual(inputIdentity(config), identity, 'Resource inputs changed during image repair');
    if (misses.length) {
        const record = path.join(run, 'misses.json');
        save(record, {schema: 1, identity, missing: misses});
        fs.renameSync(record, path.join(directory, path.basename(run) + '.misses.json'));
    }
    const missing = [...names.filter(n => cached.has(n)), ...misses].sort();
    return {matched: names.length - missing.length, missing, batches};
}

// A successful SDK report is not sufficient if the fresh exporter still
// cannot see the recovered files. Never publish such a retry or loop on it.
function checkRepairedStage(stage, result) {
    if (!result?.matched) return;
    const unavailable = new Set(result.missing);
    const unexpected = stagedMisses(stage).filter(name => !unavailable.has(name));
    if (unexpected.length) throw new Error('Images still missing after the retry: ' + unexpected.join(', '));
}
module.exports = {repairMissingImages, checkRepairedStage};
