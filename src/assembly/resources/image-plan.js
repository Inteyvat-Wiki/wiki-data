const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const { folders, imageSelection } = require('./image-selection');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const fingerprint = file => ({ file: path.resolve(file), sha256: sha256(fs.readFileSync(file)) });

function records({ client, snapshotId }, folder) {
    assert(/^[a-f0-9]{64}$/.test(snapshotId) && typeof client?.[folder] === 'function' && client.snapshotId === snapshotId, 'Expected matching scoped client and snapshotId');
    const rows = client[folder]('names', { resultLanguage: 'English', queryLanguages: ['English'],
        matchNames: false, matchAltNames: false, matchAliases: false, matchCategories: true, verboseCategories: true });
    assert(Array.isArray(rows), 'Missing snapshot folder: ' + folder);
    return rows;
}

function assetMap(mapFile) {
    const bytes = fs.readFileSync(mapFile);
    const map = JSON.parse(bytes);
    const source = fingerprint(map.map);
    assert.equal(source.sha256, map.sha256, 'Asset map snapshot changed');
    return { entries: map.entries, inputs: [{ file: path.resolve(mapFile), sha256: sha256(bytes) }, source] };
}

function writePlan({ output, snapshotId }, kind, selectionDigest, inputs, resources, selection = 'preserve') {
    const file = path.resolve(output);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ schema: 2, kind, snapshotId, selectionDigest, inputs, resources, image_selection: selection }, null, 2) + '\n', { flag: 'wx' });
    return file;
}

function readPlan(file, kind) {
    assert(file && fs.existsSync(file), 'Missing prepared image plan: ' + (kind || file));
    const plan = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(plan.schema, 2, 'Rebuild image plan from a genshin-db snapshot');
    if (kind) assert.equal(plan.kind, kind, 'Wrong image plan kind');
    assert(/^[a-f0-9]{64}$/.test(plan.selectionDigest), 'Rebuild image plan with selection digest');
    assert(Object.hasOwn(folders, plan.kind), 'Unknown image plan kind');
    return plan;
}

function verifyPlan(plan, rows) {
    assert.equal(imageSelection(plan.kind, rows).digest, plan.selectionDigest, 'Stale image selection: ' + plan.kind);
    for (const input of plan.inputs) assert.equal(fingerprint(input.file).sha256, input.sha256, 'Stale image plan: ' + input.file);
    return plan;
}

function readResourceCache(file, kind, rows) { return verifyPlan(readPlan(file, kind), rows); }

function namedSprites(names, entries) {
    const resources = {}, found = new Set();
    for (const image of entries) {
        if (image.Type !== 'Sprite' || !names.has(image.Name)) continue;
        assert(typeof image.PathID === 'string' && /^-?\d+$/.test(image.PathID), 'Expected exact decimal PathID');
        const key = image.Source + ':' + image.PathID;
        assert(!Object.hasOwn(resources, key), 'Duplicate named resource identity: ' + key);
        resources[key] = { image };
        found.add(image.Name);
    }
    for (const name of names) assert(found.has(name), 'Missing named Sprite: ' + name);
    return resources;
}

module.exports = { records, assetMap, sha256, writePlan, readResourceCache, readPlan, verifyPlan, namedSprites };
