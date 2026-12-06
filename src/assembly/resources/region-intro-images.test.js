const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path'), fs = require('node:fs'), os = require('node:os');
const { PNG } = require('pngjs');
const tools = require('@inteyvat-wiki/resource-tools');
const { regionIntroBackgrounds, readPreparedBackground, prepare } = require('./region-intro-images');

function fixture(t, ids) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'region-intro-plan-'));
    t.after(() => fs.rmSync(root, {recursive:true, force:true}));
    const snapshotId = '3'.repeat(64);
    const png = PNG.sync.write(new PNG({width: 2, height: 3}));
    return {root, png, cwd: name => path.join(root, name),
        args: {client: {snapshotId, regionintros: () => ids.map(id => ({id}))}, snapshotId,
            resourceRoot: root, studio: root, map: path.join(root, 'game.map'), game: 'GI', output: path.join(root, 'out')}};
}
test('only unique client sprites enter the prepare plan; bundled backgrounds remain paths', t => {
    const ids = [5064,5075,5093,5102,5126,5131,5158,5163,5168,5180,5196,5226,5241,5239,5258,5282,5284,5306,5321,5332,5340,5354];
    const {args, cwd, png} = fixture(t, ids);
    assert.equal(ids.filter(id => regionIntroBackgrounds(id)[0].kind === 'bundled').length, 7);
    assert.deepEqual(regionIntroBackgrounds(5241), regionIntroBackgrounds(5226));
    assert.equal(new Set(regionIntroBackgrounds(5282).map(image => image.name)).size, 2);
    const image = cwd('image.png');
    fs.writeFileSync(image, png);
    const {file, imported} = prepare(args, {
        ...tools,
        readAssetMap({map, names, types}) {
            assert.deepEqual(types, ['Sprite']);
            assert.equal(names.length, 15);
            assert(!names.some(name => /Michiae|Sumeru|Chasm|Panorama/.test(name)));
            return {map, entries: names.map((Name, index) => ({Name, Type:'Sprite', Source:cwd('input.blk'), PathID:String(index), Offset:index}))};
        },
        extractImagesByPath({requests, bindings}) {
            assert.equal(requests.length, 15);
            assert(requests.every(row => row.type === 'Sprite' && Object.keys(row).length === 2));
            return {file: cwd('native.json'), images: requests.map(({path}) => ({path, image:{file: image}, entry:bindings.get(path)[0]}))};
        },
    });
    assert.equal(imported, 15);
    const bg = 'UI_Activity_ConfigTheNatlan_5_8_Bg02';
    assert.deepEqual(fs.readFileSync(readPreparedBackground(file, bg)), png);
    assert.equal(readPreparedBackground(file, 'UI_Activity_Fontaine_Panorama'), null);
    assert(!fs.readFileSync(file, 'utf8').includes('sha256'));
});
test('ambiguous sprite or external archive names never silently select a version', t => {
    const {args, cwd, png} = fixture(t, [5340]);
    const background = regionIntroBackgrounds(5340)[0].name;
    const row = {Name:background, Type:'Sprite', Source:cwd('input.blk'), PathID:'1', Offset:1};
    assert.throws(() => prepare(args, {...tools,
        readAssetMap: () => ({map:args.map, entries:[row, {...row, Offset:2}]}),
        extractImagesByPath: () => assert.fail('do not extract ambiguous sprites'),
    }), /Expected one client Sprite/);
    for (const dir of [cwd('archive1'), cwd('archive2')]) {
        fs.mkdirSync(dir);
        fs.writeFileSync(path.join(dir, background + '.png'), png);
    }
    const directories = [cwd('archive1'), cwd('archive2')];
    assert.throws(() => prepare({...args, directories, output:cwd('ambiguous')}), /Expected one explicit historical PNG/);
    const selected = prepare({...args, directories: directories.slice(0, 1), output:cwd('correct')});
    assert.deepEqual(fs.readFileSync(readPreparedBackground(selected.file, background)), png);
});
