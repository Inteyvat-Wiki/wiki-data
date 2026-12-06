'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const {PNG} = require('pngjs');
const resourceTools = require('@inteyvat-wiki/resource-tools');
const {images} = require('../pipeline.cjs');
const {repairMissingImages, checkRepairedStage} = require('../export/image_retry.cjs');
const {loadConfig} = require('../../config/pipeline.cjs');

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data));
const png = PNG.sync.write(new PNG({width: 2, height: 2}));
const stageManifest = stage => path.join(stage, 'common/image-requests.json');
test('final stage may omit unavailable art but cannot silently lose a recovered PNG', t => {
    const {stage} = fixture(t), result = {matched: 1, missing: ['UI_Absent']};
    write(stageManifest(stage), {schema: 1, names: ['UI_Absent', 'UI_Found'], missing: ['UI_Absent']});
    checkRepairedStage(stage, result);
    write(stageManifest(stage), {schema: 1, names: ['UI_Found'], missing: ['UI_Found']});
    assert.throws(() => checkRepairedStage(stage, result), /still missing.*UI_Found/);
});
function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-image-retry-'));
    t.after(() => { assert.equal(path.dirname(root), os.tmpdir()); fs.rmSync(root, {recursive: true, force: true}); });
    const file = path.join(root, 'config.json'), stage = path.join(root, 'stage');
    write(file, {version: 1, resources: {root: './blocks', studio: './studio', assetMap: './client.map'},
        cache: {root: './cache'}, output: {data: './published'}});
    const config = loadConfig({file, env: {}}), {resources: r} = config;
    fs.mkdirSync(r.root);
    fs.mkdirSync(path.join(r.studio, 'bin'), {recursive: true});
    fs.writeFileSync(path.join(r.studio, 'bin/AnimeStudio.dll'), 'fixture');
    fs.writeFileSync(path.join(r.root, 'block'), 'fixture');
    fs.mkdirSync(path.dirname(stageManifest(stage)), {recursive: true});
    write(r.assetMap, []);
    const calls = [];
    // Exercise the real pipeline.images adapter. Substitute only the external
    // map reader / extractor; all manifests, plans, reports and PNGs are files.
    const api = {...resourceTools, readAssetMap({map, output, names}) {
        const entries = read(map).filter(n => names.includes(n)).map(Name => ({Name, Type: 'Sprite', Source: path.join(r.root, 'block')}));
        const mapped = {map, sha256: createHash('sha256').update(fs.readFileSync(map)).digest('hex'), entries};
        write(output, mapped);
        return mapped;
    }, extractResources({entries, output}) {
        const dir = path.join(output, '0001', 'block_export');
        fs.mkdirSync(dir, {recursive: true});
        for (const {Name} of entries) fs.writeFileSync(path.join(dir, Name + '.png'), png);
        const validation = resourceTools.importResourceImages({directories: [dir], wanted: entries.map(e => e.Name)});
        write(path.join(output, 'extraction-report.json'), {schema: 1, kind: 'images', status: 'complete', output, validation});
    }};
    const apply = (cfg, options) => {
        assert.equal(cfg, config);
        assert.equal(options.apply, true);
        calls.push(options.manifest);
        return images(cfg, options, api);
    };
    const request = (missing, names = missing) => write(stageManifest(stage), {schema: 1, names, missing});
    return {root, stage, config, api, calls, apply, request, repair: (callback = apply) => repairMissingImages(config, stage, callback)};
}

test('only actual extractable fromName misses trigger one fresh generation', t => {
    const f = fixture(t), {config, stage} = f;
    const imageRoot = config.resources.imageRoots[0];
    fs.mkdirSync(imageRoot, {recursive: true});
    fs.writeFileSync(path.join(imageRoot, 'UI_Hit.png'), png);
    fs.writeFileSync(path.join(imageRoot, 'UI_Vanished.png'), png);
    fs.writeFileSync(path.join(imageRoot, 'Unrequested.png'), 'bad header');
    write(config.resources.assetMap, ['UI_Found']);
    const produce = dir => execFileSync(process.execPath, ['--import', 'tsx', '-e', `
        const {images, write_image_requests} = require('./src/utils/images.ts');
        images.fromName('UI_Hit', 'export/hit');
        const source = require('node:path').join(process.env.WIKI_IMAGE_ROOTS, 'UI_Vanished.png');
        if (require('node:fs').existsSync(source)) require('node:fs').unlinkSync(source);
        images.fromName('UI_Vanished', 'export/after-index');
        require('node:assert/strict').throws(() => images.fromName('UI_Hit', 'export/bad-output',
            require('node:path').join(process.env.WIKI_IMAGE_ROOTS, 'UI_Hit.png')), /Cannot export image/);
        images.fromName('assets/UI_Found.TGA', 'export/renamed');
        images.fromName('assets\\\\UI_Absent.png', 'export/absent');
        images.fromName(undefined, 'export/no-name');
        for (const name of ['12345', '0x123', 'bad?', 'a'.repeat(64), '/images/export/url.png'])
            images.fromName(name, 'export/invalid');
        images.fromPath(null, 'export/path');
        images.fromBundled('not-bundled', 'export');
        write_image_requests();
    `], {cwd: path.resolve(__dirname, '../..'), windowsHide: true, env: {...process.env, WIKI_DATA_CONFIG: config.configFile,
        WIKI_DATA_OUTPUT: dir, WIKI_CACHE_ROOT: config.cache.root, WIKI_IMAGE_ROOTS: imageRoot}});
    produce(stage);
    const first = read(stageManifest(stage));
    assert.equal(first.schema, 1);
    assert.deepEqual(first.names, ['UI_Hit', 'UI_Vanished', 'UI_Found', 'UI_Absent', '12345', '0x123', 'bad?', 'a'.repeat(64), 'url'].sort());
    assert.deepEqual(first.missing, ['UI_Absent', 'UI_Found', 'UI_Vanished']);
    const result = f.repair();
    assert.equal(result.matched, 1);
    assert.deepEqual(result.missing, ['UI_Absent', 'UI_Vanished']);
    assert(!fs.existsSync(path.join(stage, 'images/export/renamed.png')));
    fs.renameSync(stage, path.join(f.root, 'first-generation'));
    produce(stage);
    assert.deepEqual(read(stageManifest(stage)).missing, result.missing);
    assert.deepEqual(fs.readFileSync(path.join(stage, 'images/export/renamed.png')), png);
    assert.deepEqual(f.repair(), {matched: 0, missing: result.missing, batches: []});
    assert.equal(f.calls.length, 1);
    assert.deepEqual(read(f.calls[0]), {schema: 1, names: first.missing});
    assert(!fs.existsSync(config.output.data), 'repair does not publish');
});

test('batches are bounded, independent and retained even on failure; no half-committed miss cache', t => {
    const f = fixture(t), names = Array.from({length: 300}, (_, i) => 'UI_' + i).sort();
    f.request([...names].reverse().concat(names[0]), [...names, 'UI_Legacy']);
    const failure = new Error('second batch failed');
    assert.throws(() => f.repair((cfg, options) => {
        if (f.calls.length === 1) throw failure;
        return f.apply(cfg, options);
    }), e => e === failure);
    const [failedRunInput] = f.calls;
    const result = f.repair();
    assert.equal(result.matched, 0);
    assert.deepEqual(result.missing, names);
    assert(result.batches.length > 1);
    const manifests = result.batches.map(b => b.manifest);
    assert.equal(new Set([failedRunInput, ...manifests]).size, manifests.length + 1);
    assert.deepEqual(read(failedRunInput), read(manifests[0]));
    assert.deepEqual(manifests.flatMap(file => read(file).names), names);
    assert.deepEqual(f.repair().batches, []);
    f.request([names[7], 'UI_Additional']);
    const next = f.repair();
    assert.deepEqual(read(next.batches[0].manifest).names, ['UI_Additional']);
    assert.deepEqual(next.missing, [names[7], 'UI_Additional'].sort());
});

test('unchanged map misses are scoped to game/root/reader; equal size and mtime do not identify map content', t => {
    const f = fixture(t), r = f.config.resources, stamp = new Date('2020-01-01T00:00:00Z');
    write(r.assetMap, ['UI_Old']);
    fs.utimesSync(r.assetMap, stamp, stamp);
    f.request(['UI_New']);
    assert.equal(f.repair().matched, 0);
    assert.equal(f.repair().batches.length, 0);
    r.game = 'Other';
    assert.equal(f.repair().batches.length, 1);
    r.root = path.join(f.root, 'moved');
    fs.mkdirSync(r.root);
    fs.writeFileSync(path.join(r.root, 'block'), 'fixture');
    assert.equal(f.repair().batches.length, 1);
    fs.writeFileSync(path.join(r.studio, 'bin/AnimeStudio.dll'), 'updated');
    assert.equal(f.repair().batches.length, 1);
    write(r.assetMap, ['UI_New']);
    fs.utimesSync(r.assetMap, stamp, stamp);
    assert.equal(f.repair().matched, 1);
});

test('missing, legacy and invalid stage manifests never fall back to published/all requests', t => {
    const f = fixture(t), file = stageManifest(f.stage);
    fs.mkdirSync(path.dirname(stageManifest(f.config.output.data)), {recursive: true});
    write(stageManifest(f.config.output.data), {schema: 1, names: ['UI_Old'], missing: ['UI_Old']});
    assert.throws(() => f.repair(), {code: 'ENOENT'});
    write(file, {schema: 1, names: ['UI_Old']});
    assert.throws(() => f.repair(), /Invalid staged/);
    for (const invalid of ['../UI_Wrong', 'bad.png', 'abcdef0123456789', '1'.repeat(64), null]) {
        f.request([invalid]);
        assert.throws(() => f.repair(), /Invalid staged/);
    }
    f.request(['UI_Other'], ['UI_Wanted']);
    assert.throws(() => f.repair(), /Invalid staged/);
    f.request([], ['12345']);
    assert.deepEqual(f.repair(), {matched: 0, missing: [], batches: []});
    assert(!fs.existsSync(f.config.cache.resources));
    f.request(['UI_Repair']);
    f.config.resources.root = undefined;
    assert.throws(() => f.repair(), /resources.*root/);
    assert.deepEqual(f.calls, []);
});

test('a moving map or a source outside the configured game root aborts without caching misses', t => {
    const f = fixture(t), r = f.config.resources;
    f.request(['UI_New']);
    assert.throws(() => f.repair((cfg, options) => {
        const result = f.apply(cfg, options);
        write(r.assetMap, ['UI_New']);
        return result;
    }), /inputs changed/);
    const other = path.join(f.root, 'other-block');
    fs.writeFileSync(other, 'fixture');
    const readMap = f.api.readAssetMap;
    f.api.readAssetMap = opts => {
        const map = readMap(opts);
        map.entries[0].Source = other;
        return map;
    };
    assert.throws(() => f.repair(), /outside resources.root/);
    write(r.assetMap, []);
    f.api.readAssetMap = readMap;
    assert.equal(f.repair().batches.length, 1);
});

test('malformed negative evidence and missing map input propagate even on an apparent cache hit', t => {
    const f = fixture(t);
    f.request(['UI_Absent']);
    const {batches: [batch]} = f.repair();
    const directory = path.dirname(path.dirname(batch.manifest));
    const record = path.join(directory, fs.readdirSync(directory).find(n => n.endsWith('.misses.json')));
    const valid = read(record);
    fs.writeFileSync(record, 'truncated');
    assert.throws(() => f.repair(), SyntaxError);
    write(record, {...valid, identity: {...valid.identity, game: 'wrong'}});
    assert.throws(() => f.repair(), /cache identity/);
    write(record, valid);
    fs.unlinkSync(f.config.resources.assetMap);
    assert.throws(() => f.repair(), {code: 'ENOENT'});
    assert.equal(f.calls.length, 1);
});

test('map selection, a stale PNG, a failed report or changed output is not a successful extraction', t => {
    const f = fixture(t), r = f.config.resources;
    f.request(['UI_Found', 'UI_Absent']);
    write(r.assetMap, ['UI_Found']);
    const stale = path.join(r.imageRoots[0], 'old/UI_Found.png');
    fs.mkdirSync(path.dirname(stale), {recursive: true});
    fs.writeFileSync(stale, png);
    const extract = f.api.extractResources;
    f.api.extractResources = () => {};
    assert.throws(() => f.repair(), {code: 'ENOENT'});
    f.api.extractResources = extract;
    for (const breakReport of [
        report => { report.status = 'failed'; },
        report => { report.validation.images[0].file = stale; },
        report => { fs.writeFileSync(report.validation.images[0].file, 'changed'); },
        report => { report.validation.images = []; },
    ]) {
        assert.throws(() => f.repair((cfg, options) => {
            const result = f.apply(cfg, options);
            const file = path.join(result.work, 'extracted/extraction-report.json'), report = read(file);
            breakReport(report);
            write(file, report);
            return result;
        }), /Incomplete image|Invalid extracted|Missing validated/);
    }
    assert.throws(() => f.repair((cfg, opts) => ({...f.apply(cfg, opts), missing: ['outside-batch']})), /Inconsistent/);
    assert.equal(f.repair().matched, 1);
    assert(f.calls.every(file => read(file).names.includes('UI_Absent')));
});
