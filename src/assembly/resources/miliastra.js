const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { records, assetMap, sha256, writePlan } = require('./image-plan');
const { imageSelection } = require('./image-selection');
const { parseIndex } = require('./resource-index');

function resolve(hits, entries) {
    const packs = new Map();
    for (const entry of entries) {
        if (!['Sprite', 'Texture2D'].includes(entry.Type)) continue;
        const block = /(?:^|[\\/])(\d+)\.blk$/i.exec(entry.Source)?.[1];
        if (!block) continue;
        const id = `${Number(block)}:${entry.Offset}`;
        if (!packs.has(id)) packs.set(id, []);
        packs.get(id).push(entry);
    }
    return Object.fromEntries([...hits].map(([key, hit]) => {
        const candidates = packs.get(`${hit.pack.block}:${hit.pack.offset}`) || [];
        // Container is only a consistency check AFTER exact 64-bit/pack lookup.
        const container = BigInt.asIntN(32, BigInt(key) >> 8n).toString();
        const images = candidates.filter(entry => entry.Container === container);
        const sprites = images.filter(entry => entry.Type === 'Sprite');
        const selected = sprites.length ? sprites : images.filter(entry => entry.Type === 'Texture2D');
        assert.equal(selected.length, 1, `Ambiguous/missing image for full key ${key}`);
        const image = selected[0];
        assert(/^UI_[A-Za-z0-9_]+$/.test(image.Name), `Unsafe resource name: ${image.Name}`);
        assert(/^-?\d+$/.test(image.PathID), 'PathID must be an exact decimal string');
        const stat = fs.statSync(image.Source);
        assert(hit.pack.offset + hit.pack.size <= stat.size, `Pack exceeds block: ${key}`);
        return [key, { ...hit, image }];
    }));
}

function prepareIcons(options, folder, kind) {
    const { wanted: hashes, digest } = imageSelection(kind, records(options, folder));
    const map = assetMap(options.mapFile);
    const bytes = fs.readFileSync(options.index);
    const resources = resolve(parseIndex(bytes, hashes), map.entries);
    const inputs = [{ file: path.resolve(options.index), sha256: sha256(bytes) }, ...map.inputs];
    const file = writePlan(options, kind, digest, inputs, resources);
    return { file, keys: hashes.size, images: Object.keys(resources).length };
}

const prepare = options => prepareIcons(options, 'miliastra', 'miliastra');
module.exports = { prepare, prepareIcons, resolve };
