const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseIndex } = require('./resource-index');
const { resolve, prepare } = require('./miliastra');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
function fixture(keys = ['12062732331644947321']) {
    const chunks = [];
    const u32 = value => { const b = Buffer.alloc(4); b.writeUInt32LE(value); chunks.push(b); };
    u32(0); u32(keys.length);
    for (const key of keys) {
        const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(key)); chunks.push(b);
        chunks.push(Buffer.from([2, 0])); u32(42); chunks.push(Buffer.alloc(5));
    }
    u32(0); chunks.push(Buffer.alloc(8)); u32(0); u32(0); u32(0);
    u32(1); u32(12342470); u32(1); u32(42); u32(100); u32(20); u32(0);
    return Buffer.concat(chunks);
}
test('preserves all 64 bits and reads kind-2 extension', () => {
    const key = '12062732331644947321';
    assert.deepEqual(parseIndex(fixture(), new Set([key])).get(key).pack, { block: 12342470, offset: 100, size: 20 });
});
test('never aliases keys with the same middle 32 bits', () => {
    const key = '12062732331644947321';
    const alias = (BigInt(key) ^ (1n << 63n)).toString();
    assert.throws(() => parseIndex(fixture(), new Set([alias])), /not found/);
});
test('rejects duplicates, truncation, trailing bytes and unknown layout', () => {
    const key = '12062732331644947321', wanted = new Set([key]), b = fixture();
    assert.throws(() => parseIndex(fixture([key, key]), wanted), /Duplicate/);
    assert.throws(() => parseIndex(b.subarray(0, -1), wanted), /bounds/);
    assert.throws(() => parseIndex(Buffer.concat([b, Buffer.alloc(1)]), wanted), /trailing/);
    assert.throws(() => parseIndex(Buffer.from('not an index'), wanted), /bounds/);
});
test('requires exact block/offset before checking Container; rejects ambiguities', () => {
    const key = '12062732331644947321';
    const hits = parseIndex(fixture(), new Set([key]));
    const unrelated = { Source: '12342470.blk', Offset: 101, Container: '620777739', Type: 'Sprite', Name: 'UI_Wrong', PathID: '1' };
    assert.throws(() => resolve(hits, [unrelated]), /missing image/);
    const samePack = { ...unrelated, Offset: 100 };
    assert.throws(() => resolve(hits, [samePack, { ...samePack, PathID: '2' }]), /Ambiguous/);
    assert.throws(() => resolve(hits, [{ ...samePack, Container: '0' }]), /missing image/);
});

test('snapshot primary hashes drive both icon preparers; extra references never become requests', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'image-keys-'));
    t.after(() => fs.rmSync(root, {recursive:true, force:true}));
    const keys = ['3806693058812336722', '14425841620430768778'];
    const file = f => path.join(root, f), index = file('index'), mapFile = file('map.json'), map = file('client.map');
    fs.writeFileSync(index, fixture(keys)); fs.writeFileSync(map, 'asset map');
    const Source = file('12342470.blk'); fs.writeFileSync(Source, Buffer.alloc(120));
    fs.writeFileSync(mapFile, JSON.stringify({map, sha256: crypto.createHash('sha256').update('asset map').digest('hex'),
        entries: keys.map((key, i) => ({Source, Offset:100, Container:BigInt.asIntN(32, BigInt(key) >> 8n).toString(),
            Type:'Sprite', Name:'UI_Exact_' + i, PathID:String(i)}))}));
    const snapshotId = 'a'.repeat(64);
    for (const [kind, folder, type, run] of [['miliastra', 'miliastra', 'catalog', prepare],
        ['profileFrames', 'misc', 'profile_frame', require('./profile-frames').prepare]]) {
        let rows = keys.map((name, i) => ({id: type + '-' + i, type, images:[{kind:'icon', name}, {kind:'resource', name:'999'}]}));
        const options = {index, mapFile, output:file(kind), snapshotId, client:{snapshotId, [folder](query, opts) {
            assert.equal(query, 'names'); assert.equal(opts.resultLanguage, 'English'); assert.equal(opts.verboseCategories, true);
            return [...rows, {type:'unrelated'}];
        }}};
        const result = run(options);
        assert.deepEqual(result, {file:options.output, keys:2, images:2});
        const {readResourceCache} = require('./image-plan');
        const plan = readResourceCache(result.file, kind, rows);
        assert.deepEqual(plan.inputs.map(row => row.file), [index, mapFile, map]);
        assert.equal(plan.resources[keys[1]].image.Name, 'UI_Exact_1');
        assert.equal(plan.snapshotId, options.snapshotId);
        const second = 'b'.repeat(64), {records} = require('./image-plan');
        const equivalent = records({snapshotId:second, client:{snapshotId:second,
            [folder]:() => [...rows].reverse().map(row => ({...row, description:'unrelated, translated'}))}}, folder);
        assert.deepEqual(readResourceCache(result.file, kind, equivalent), plan);
        const changed = rows.map((row,i) => i ? row : {...row, images:[{kind:'icon', name:'1'}]});
        assert.throws(() => readResourceCache(result.file, kind, changed), /Stale image selection/);
        assert.equal(require('./extract-miliastra-images').requiredFolder(result.file), folder);
        assert.throws(() => require('./extract-miliastra-images').prepare({cacheFile:result.file,
            client:{snapshotId, [folder]:() => changed}, snapshotId}), /Stale image selection/);
        assert.throws(() => run(options), /EEXIST/);
        rows = [{id:'bad', type, images:[{kind:'icon', name:Number(keys[1])}]}];
        assert.throws(() => run(options), /exact UInt64/);
        assert.throws(() => run({...options, snapshotId:'b'.repeat(64)}), /matching scoped client/);
    }
});
