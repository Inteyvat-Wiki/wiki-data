const assert = require('node:assert/strict'), test = require('node:test');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const tools = require('@inteyvat-wiki/resource-tools');
const {assetKey} = require('./map-evidence');
const {prepare} = require('./image-paths');

test('path binding checks the full client art key and exact pack, rejects short-hash collisions, and prefers the active patch', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-image-paths-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const write = (name, value) => {fs.mkdirSync(path.dirname(name), {recursive: true}); fs.writeFileSync(name, value); return name;};
    const client = path.join(root, 'client'), map = write(path.join(root, 'sample.map'), '');
    const blk = (tree, name) => write(path.join(client, tree, 'AssetBundles', 'blocks', name), '');
    const asset = 'ART/UI/Icons/Demo.Sprite', unknown = 'ART/UI/Other/Demo.Sprite', key = assetKey(asset);
    const id = Buffer.alloc(8); id.writeBigUInt64LE(BigInt(key.resource_key));
    const u32 = n => {const b = Buffer.alloc(4); b.writeUInt32LE(n); return b;};
    const bin = Buffer.concat([u32(0), u32(1), id, Buffer.from([1,0]), u32(1), Buffer.alloc(24),
        u32(1), u32(17), u32(1), u32(1), u32(200), u32(100), u32(0)]);
    const baseIndex = {Name: '0000006f', PathID: '3', Offset: 0, Source: blk('StreamingAssets', '31049740.blk')};
    const patchIndex = {...baseIndex, Source: blk('Persistent', '31049740.blk')};
    const sprite = {Name:'Demo', Type:'Sprite', Offset:200, PathID:'5', Container:key.container, Source:blk('Persistent','00000017.blk')};
    const texture = {...sprite, Type:'Texture2D', PathID:'6'};
    const base = {...sprite, Source:blk('StreamingAssets','00000017.blk')};
    const collision = {...sprite, Offset:300, PathID:'7'};
    t.mock.method(tools, 'readAssetMap', ({types}) => ({map, entries: types.includes('MiHoYoBinData')
        ? [baseIndex, patchIndex] : [base, collision, sprite, texture, {...sprite, Name:'Other', PathID:'8'}]}));
    t.mock.method(tools, 'extractRawResources', ({entries, output}) => {
        assert.deepEqual(entries, [patchIndex]);
        return {status:'complete', resources:[{file:write(path.join(output,'index.bin'), bin)}]};
    });
    t.mock.method(tools, 'extractImagesByPath', ({bindings, requests}) => {
        assert.deepEqual(bindings.get(asset), [sprite, texture]);
        assert(!bindings.has(unknown));
        assert.deepEqual(requests, [asset, {path:unknown, type:'Sprite'}]);
        return {file:'fixture.json', images:[]};
    });
    assert.equal(prepare({paths:[asset, {path:unknown, type:'Sprite'}], map, game:'GI', resourceRoot:client,
        output:path.join(root,'out')}).file, 'fixture.json');
});
