'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {loadConfig, configEnvironment} = require('../../config/pipeline.cjs');
const {parse, images, lua, resources, prepareResources, checkSourceBoundary} = require('../pipeline.cjs');
function fixture(t, content = {version: 1}) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-pipeline-'));
    t.after(() => { assert.equal(path.dirname(root), os.tmpdir()); fs.rmSync(root, {recursive: true, force: true}); });
    const file = path.join(root, 'config.json'); fs.writeFileSync(file, JSON.stringify(content));
    return {root, file, config: () => loadConfig({file, env: {}})};
}
test('config paths are relative to the configuration, not current working directory', t => {
    const f = fixture(t, {version: 1, source: {root: './raw', historyRefs: ['HEAD', 'refs/tags/7.1']},
        resources: {studio: './studio', assetMap: './game.map', imageRoots: ['./legacy-images'], caches: {mapBase: './base.json'}},
        cache: {root: './cache'}, output: {data: './output'}});
    const config = f.config();
    assert.equal(config.source.root, path.join(f.root, 'raw'));
    assert.equal(config.resources.caches.mapBase, path.join(f.root, 'base.json'));
    assert.deepEqual(config.resources.imageRoots, [path.join(f.root, 'legacy-images'), path.join(f.root, 'cache/resources/images')]);
    assert.equal(config.cache.exports, path.join(f.root, 'cache/genshin-data'));
    assert.equal(config.output.data, path.join(f.root, 'output'));
});
test('explicit config wins over environment selection, environment settings override file paths', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}});
    const config = loadConfig({file: f.file, cwd: f.root, env: {WIKI_DATA_CONFIG: 'absent.json', GENSHIN_DATA_SOURCE: './override', WIKI_DATA_PREPARE: '0'}});
    assert.equal(config.source.root, path.join(f.root, 'override')); assert.equal(config.query.prepare, false);
    assert.throws(() => loadConfig({file: path.join(f.root, 'missing.json'), env: {}}), /not found/);
});
test('child exports preserve resource paths and history settings when cwd changes', t => {
    const f = fixture(t);
    const config = loadConfig({file: f.file, cwd: f.root, env: {MAP_BASE_RESOURCE_CACHE: './base.json', GENSHIN_HISTORY_REFS: 'refs/heads/master,HEAD', WIKI_CACHE_ROOT: './cache'}});
    const reopened = loadConfig({cwd: path.dirname(f.root), env: configEnvironment(config)});
    assert.deepEqual(reopened.resources.caches, config.resources.caches);
    assert.deepEqual(reopened.source.historyRefs, config.source.historyRefs);
    assert.equal(reopened.cache.root, config.cache.root);
});
test('configuration rejects unknown fields and invalid types instead of silently ignoring them', t => {
    for (const config of [{version: 2}, {version: 1, resources: {caches: {bad: 'x'}}}, {version: 1, source: {versions: 'false'}},
        {version: 1, source: {historyRefs: []}}, {version: 1, resources: {imageRoots: 'x'}}, {version: 1, query: {prepare: 1}},
        {version: 1, query: {snapshot: 'latest'}}, {version: 1, cache: {indexes: 123}}, {version: 1, source: {versionOverrides: []}},
        {version: 1, resources: false}, {version: 1, source: {versionOverrides: false}}, {version: 1, resources: {caches: null}},
        {version: 1, query: {backend: ''}}, {version: 1, resources: {game: ''}}]) {
        assert.throws(() => fixture(t, config).config());
    }
});
test('default cache is external to installed packages and pinned snapshot disables preparing', t => {
    const f = fixture(t, {version: 1, query: {snapshot: 'a'.repeat(64)}}), config = f.config();
    assert(!config.cache.root.includes('node_modules')); assert(!config.cache.root.startsWith(f.root));
    assert.equal(config.query.prepare, false); assert.equal(config.source.root, undefined);
    assert.equal(fs.readdirSync(f.root).length, 1, 'loading config must not create caches');
});
test('outputs cannot be placed inside raw inputs or installed package directories', t => {
    for (const config of [{version: 1, source: {root: './raw'}, output: {data: './raw/export'}},
        {version: 1, cache: {root: './node_modules/cache'}}]) assert.throws(() => fixture(t, config).config(), /overlaps|node_modules/);
});
test('CLI rejects unknown flags, incomplete values and cross-command options', () => {
    assert.deepEqual(parse(['export', 'misc', '--config', 'x']), {command: 'export', target: 'misc', config: 'x'});
    for (const args of [['export', '--apply'], ['images', '--config'], ['oops'], ['images', '--typo', 'x']]) assert.throws(() => parse(args));
});
test('image preview does not invoke AnimeStudio, create a cache or extract images', t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}}), file = path.join(f.root, 'requests.json');
    fs.writeFileSync(file, JSON.stringify({schema: 1, names: ['UI_Test']}));
    const result = images(f.config(), {manifest: file}, {imageName: name => ({name}), readAssetMap() {throw new Error('unexpected external tool');}});
    assert.equal(result.requested, 1); assert.equal(result.extracted, false); assert(!fs.existsSync(path.join(f.root, 'cache')));
});
test('image apply retains all preferred candidates and feeds extracted images directly to the configured cache', t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}, resources: {studio: './studio', assetMap: './map'}});
    const file = path.join(f.root, 'requests.json'); fs.writeFileSync(file, JSON.stringify({schema: 1, names: ['UI_A', 'UI_B']}));
    let extraction;
    const result = images(f.config(), {manifest: file, apply: true}, {
        imageName: name => ({name}), readAssetMap: () => ({entries: [{Name: 'UI_A', Type: 'Sprite', PathID: '1'}, {Name: 'UI_A', Type: 'Sprite', PathID: '2'}]}),
        selectImageEntries: entries => entries, extractResources: options => {extraction = options;},
    });
    assert.equal(extraction.entries.length, 2); assert.equal(extraction.selection, 'largest');
    assert(extraction.output.startsWith(result.imageRoot + path.sep)); assert.deepEqual(result.missing, ['UI_B']);
    assert(fs.existsSync(path.join(result.work, 'report.json')));
});
test('Lua preview requires an exact plan and does not invent resource IDs', t => {
    const f = fixture(t), file = path.join(f.root, 'lua.json');
    fs.writeFileSync(file, JSON.stringify({entries: [{Name: 'Verified', PathID: '9007199254740993', Offset: 0}]}));
    assert.equal(lua(f.config(), {plan: file}, {}).planned, 1);
});
test('Lua extraction does not write into an explicitly configured verified input', t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}, resources: {studio: './studio', luaRoot: './verified'}});
    const file = path.join(f.root, 'plan.json'); fs.writeFileSync(file, JSON.stringify({entries: [{Name: 'Verified'}]}));
    let output;
    const result = lua(f.config(), {plan: file, apply: true}, {extractLuaResources(options) {
        output = options.output; return {output, status: 'complete', resources: [{}]};
    }});
    assert(output.startsWith(path.join(f.root, 'cache/resources/lua') + path.sep));
    assert.equal(result.exportInput, path.join(f.root, 'verified')); assert(!fs.existsSync(result.exportInput));
    assert.equal(result.activated, false); assert.equal(result.coverage, 'unverified');
});

function luaFixture(t, luaRoot) {
    const f = fixture(t, {version: 1, cache: {root: './cache'}, resources: {studio: './studio', ...(luaRoot ? {luaRoot} : {})}});
    const plan = path.join(f.root, 'lua-plan.json');
    fs.writeFileSync(plan, JSON.stringify({entries: [{Name: 'QuestConfig', Source: '/synthetic/block', Offset: 0, PathID: '1'}]}));
    const api = {extractLuaResources(options) {
        fs.mkdirSync(options.output);
        // A synthetic candidate, never parsed or passed to an actual extractor.
        fs.writeFileSync(path.join(options.output, 'QuestConfig.luac'), 'synthetic candidate');
        return {output: options.output, status: 'complete', resources: [{Name: 'QuestConfig'}]};
    }};
    return {...f, plan, api};
}

test('repeated Lua extraction keeps separate candidates and never makes the history root an input', t => {
    const f = luaFixture(t), before = fs.readFileSync(f.file, 'utf8');
    const a = lua(f.config(), {plan: f.plan, apply: true}, f.api);
    const b = lua(f.config(), {plan: f.plan, apply: true}, f.api);
    assert.notEqual(a.output, b.output);
    for (const result of [a, b]) {
        assert(fs.existsSync(path.join(result.output, 'QuestConfig.luac')));
        assert.equal(result.exportInput, path.join(f.root, 'cache/resources/verified-lua'));
        assert.equal(result.activated, false); assert.equal(result.coverage, 'unverified');
        assert(path.relative(result.exportInput, result.output).startsWith('..' + path.sep));
    }
    assert(!fs.existsSync(f.config().resources.luaRoot), 'No implicit activation or copying');
    assert(!fs.existsSync(path.join(f.root, 'cache/resources/prepared.json')));
    assert.equal(fs.readFileSync(f.file, 'utf8'), before);
    const reopened = loadConfig({cwd: path.dirname(f.root), env: configEnvironment(f.config())});
    assert.equal(reopened.resources.luaRoot, f.config().resources.luaRoot);
});

test('complete, partial and failed Lua attempts preserve the explicitly selected old batch and bindings', t => {
    const f = luaFixture(t, './cache/resources/lua/lua-previous/extracted');
    const selected = f.config().resources.luaRoot;
    fs.mkdirSync(selected, {recursive: true});
    fs.writeFileSync(path.join(selected, 'QuestConfig.luac'), 'previous verified input');
    const bindings = path.join(f.root, 'cache/resources/prepared.json');
    fs.writeFileSync(bindings, JSON.stringify({schema: 1, caches: {}}));
    const configBytes = fs.readFileSync(f.file, 'utf8'), bindingBytes = fs.readFileSync(bindings, 'utf8');
    const successful = lua(f.config(), {plan: f.plan, apply: true}, f.api);
    assert.equal(successful.exportInput, selected);
    const attempts = [
        report => { throw new Error('extractor failed'); },
        report => ({...report, status: 'failed'}),
        report => ({...report, resources: []}),
        report => ({...report, output: selected}),
    ];
    const failedOutputs = [];
    for (const alter of attempts) {
        assert.throws(() => lua(f.config(), {plan: f.plan, apply: true}, {extractLuaResources(options) {
            const report = f.api.extractLuaResources(options); failedOutputs.push(options.output); return alter(report);
        }}), /extractor failed|Incomplete or inconsistent/);
        assert.equal(f.config().resources.luaRoot, selected);
        assert.equal(fs.readFileSync(f.file, 'utf8'), configBytes);
        assert.equal(fs.readFileSync(bindings, 'utf8'), bindingBytes);
        assert.equal(fs.readFileSync(path.join(selected, 'QuestConfig.luac'), 'utf8'), 'previous verified input');
    }
    for (const output of [successful.output, ...failedOutputs]) assert(fs.existsSync(path.join(output, 'QuestConfig.luac')), 'History and failed candidates are retained');
    const overridden = loadConfig({file: f.file, env: {GENSHIN_LUA_PATH: './another-verified-input'}, cwd: f.root});
    assert.equal(overridden.resources.luaRoot, path.join(f.root, 'another-verified-input'));
});

test('Lua extraction refuses to add a batch inside an explicitly selected history ancestor', t => {
    for (const selected of ['./cache/resources/lua', './cache/resources']) {
        const f = luaFixture(t, selected);
        assert.throws(() => lua(f.config(), {plan: f.plan, apply: true}, {extractLuaResources() {assert.fail('must not extract');}}), /overlaps the active luaRoot/);
        assert(!fs.existsSync(path.join(f.root, 'cache')));
    }
});

test('map reference report and block roots are plan-relative while prefab identifiers remain unchanged', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}, resources: {assetMap: './game.map'}});
    const plans = path.join(f.root, 'plans'); fs.mkdirSync(plans);
    const plan = path.join(plans, 'atlas.json');
    fs.writeFileSync(plan, JSON.stringify({referenceIndexReport: './reports/index.json', blockRoots: ['../blocks', './more-blocks'],
        sources: ['../blocks/one.blk'], prefabPaths: ['ART/UI/MapPrefab']}));
    const api = {supportedKinds: ['mapAtlas'], prepare(kind, options) {
        assert(!Object.hasOwn(options, 'sourceRoot') && !Object.hasOwn(options, 'data') && !Object.hasOwn(options, 'source'));
        assert.equal(options.referenceIndexReport, path.join(plans, 'reports/index.json'));
        assert.deepEqual(options.blockRoots, [path.join(f.root, 'blocks'), path.join(plans, 'more-blocks')]);
        assert.deepEqual(options.sources, [path.join(f.root, 'blocks/one.blk')]);
        assert.deepEqual(options.prefabPaths, ['ART/UI/MapPrefab']);
        fs.mkdirSync(options.output);
        const cachePath = path.join(options.output, 'cache.json'); fs.writeFileSync(cachePath, '{}');
        return {cachePath};
    }};
    const preview = resources(f.config(), {kind: 'mapAtlas', plan}, api);
    assert.equal(preview.options.referenceIndexReport, path.join(plans, 'reports/index.json'));
    assert.deepEqual(preview.options.blockRoots, [path.join(f.root, 'blocks'), path.join(plans, 'more-blocks')]);
    assert(!fs.existsSync(path.join(f.root, 'cache')));
    assert.equal(resources(f.config(), {kind: 'mapAtlas', plan, apply: true}, api).registered, true);
    for (const invalid of [{referenceIndexReport: 1}, {blockRoots: 'blocks'}, {blockRoots: [1]}, {blockRoots: ['']}, {blockRoots: ['\0']}]) {
        fs.writeFileSync(plan, JSON.stringify(invalid));
        assert.throws(() => resources(f.config(), {kind: 'mapAtlas', plan}, api), /Invalid plan/);
    }
});

test('archived image plans resolve their input against the plan and register a separate cache', t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}});
    const plan = path.join(f.root, 'archive.json');
    fs.writeFileSync(plan, JSON.stringify({directories: ['./originals']}));
    const result = resources(f.config(), {kind: 'regionIntroImages', plan, apply: true}, {
        supportedKinds: ['regionIntroImages'], prepare(kind, options) {
            assert.deepEqual(options.directories, [path.join(f.root, 'originals')]);
            assert.equal(path.dirname(path.dirname(options.output)), f.config().cache.resources);
            const cachePath = path.join(path.dirname(options.output), 'backgrounds.json');
            fs.writeFileSync(cachePath, '{}');
            return {kind, cachePath, result: {imported: 1, diagnostics: []}};
        },
    });
    assert.equal(result.registered, true);
    assert.equal(result.imageRoot, undefined);
    assert.equal(f.config().resources.caches.regionIntroImages, result.cachePath);
});

test('exact resource-image extraction feeds the default ImageStore without moving files', t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}, resources: {studio: './studio'}});
    const plan = path.join(f.root, 'images.json'); fs.writeFileSync(plan, JSON.stringify({cacheFile: './image-plan.json'}));
    let extracted;
    const result = resources(f.config(), {kind: 'images', plan, apply: true}, {supportedKinds: ['images'], prepare(kind, options) {
        extracted = options.output; fs.mkdirSync(extracted);
        const {PNG} = require('pngjs');
        fs.writeFileSync(path.join(extracted, 'UI_Synthetic.png'), PNG.sync.write(new PNG({width: 1, height: 1})));
        const cachePath = path.join(extracted, 'extraction-report.json'); fs.writeFileSync(cachePath, '{}');
        return {cachePath, result: {status: 'complete'}};
    }});
    assert.equal(result.imageRoot, path.join(f.root, 'cache/resources/images'));
    assert(extracted.startsWith(result.imageRoot + path.sep));
    assert(f.config().resources.imageRoots.includes(result.imageRoot));
    assert.equal(result.registered, false, 'Image visibility is not a version/provenance binding');
    const script = `const assert = require('node:assert/strict');
        const {ImageStore} = require('./src/utils/images.ts');
        const store = new ImageStore(${JSON.stringify(f.config().resources.imageRoots)}, ${JSON.stringify(path.join(f.root, 'output'))});
        assert.equal(store.fromName('UI_Synthetic', 'test/icon'), '/images/test/icon.png');`;
    require('node:child_process').execFileSync(process.execPath, ['--import', 'tsx', '-e', script], {
        cwd: path.resolve(__dirname, '../..'), encoding: 'utf8', env: {...process.env, WIKI_DATA_CONFIG: f.file}, windowsHide: true,
    });
    assert(fs.existsSync(path.join(f.root, 'output/images/test/icon.png')));
    assert(fs.existsSync(path.join(extracted, 'UI_Synthetic.png')), 'The source image stays in its extraction batch');
});

test('conflicting source aliases and original asset-map overrides fail before work or registration', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}, resources: {assetMap: './game.map'}});
    const plan = path.join(f.root, 'plan.json'); fs.writeFileSync(plan, JSON.stringify({rawReportFile: './report.json'}));
    let calls = 0;
    const api = {supportedKinds: ['levelTags', 'mapAtlas'], prepare(kind, options) {
        calls++; fs.writeFileSync(options.output, '{}'); return {cachePath: options.output};
    }};
    resources(f.config(), {kind: 'levelTags', plan, apply: true}, api);
    const binding = path.join(f.root, 'cache/resources/prepared.json'), before = fs.readFileSync(binding, 'utf8');
    const inventory = fs.readdirSync(path.join(f.root, 'cache/resources')).sort();
    for (const value of [{sourceRoot: './other'}, {source: './other'}, {data: './other'},
        {sourceRoot: './raw', source: './other'}, {map: './other.map'}, {assetMap: './other.map'}]) {
        fs.writeFileSync(plan, JSON.stringify(value));
        for (const apply of [false, true]) assert.throws(() => resources(f.config(), {kind: 'mapAtlas', plan, apply}, api), /must match configured/);
        assert.equal(fs.readFileSync(binding, 'utf8'), before);
        assert.deepEqual(fs.readdirSync(path.join(f.root, 'cache/resources')).sort(), inventory);
    }
    assert.equal(calls, 1);
    fs.writeFileSync(plan, JSON.stringify({sourceRoot: './raw', source: './raw/.', data: './raw', map: './game.map', assetMap: './game.map'}));
    const preview = resources(f.config(), {kind: 'mapAtlas', plan}, api);
    assert.equal(preview.options.sourceRoot, f.config().source.root);
    assert.equal(preview.options.map, f.config().resources.assetMap);
    const noIdentity = {...f.config(), source: {}, resources: {...f.config().resources, assetMap: undefined}};
    assert.throws(() => resources(noIdentity, {kind: 'mapAtlas', plan}, api), /must match configured/);
});

test('exported asset-map JSON must name the configured original map rather than masquerade as that map', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}, resources: {assetMap: './game.map'}});
    const mapFile = path.join(f.root, 'asset-map.json'), plan = path.join(f.root, 'plan.json');
    const api = {supportedKinds: ['worldAreas', 'mapAreaConfigs', 'miliastra'], prepare() {assert.fail('preview only');}};
    for (const [kind, key] of [['worldAreas', 'assetMap'], ['mapAreaConfigs', 'assetMap'], ['miliastra', 'mapFile']]) {
        fs.writeFileSync(plan, JSON.stringify({[key]: './asset-map.json'}));
        fs.writeFileSync(mapFile, JSON.stringify({map: f.config().resources.assetMap, entries: []}));
        assert.equal(resources(f.config(), {kind, plan}, api).options[key], mapFile);
        fs.writeFileSync(mapFile, JSON.stringify({map: path.join(f.root, 'different.map'), entries: []}));
        assert.throws(() => resources(f.config(), {kind, plan}, api), /must match configured/);
        fs.writeFileSync(mapFile, JSON.stringify({map: './game.map', entries: []}));
        assert.throws(() => resources(f.config(), {kind, plan}, api), /absolute map path/);
    }
    assert(!fs.existsSync(path.join(f.root, 'cache')));
});

test('exact image extraction scopes its client to the image plan folder without serializing the client', async t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}});
    const plan = path.join(f.root, 'images.json');
    fs.writeFileSync(plan, JSON.stringify({cacheFile: './prepared-images.json'}));
    const client = {snapshotId: 'a'.repeat(64)};
    const snapshot = {snapshotId: client.snapshotId};
    t.mock.method(require('../../src/utils/base_snapshot.cjs'), 'openBaseSnapshot', async (config, folders, options) => {
        assert.deepEqual(folders, ['misc']);
        assert.deepEqual(options.locales, ['en']);
        assert.notEqual(options.cacheRoot, config.cache.exports);
        return snapshot;
    });
    t.mock.method(require('@inteyvat-wiki/genshin-db'), 'createClient', pin => {assert.equal(pin, snapshot); return client;});
    const result = await prepareResources(f.config(), {kind: 'images', plan, apply: true}, {
        supportedKinds: ['images'],
        images: {requiredFolder(file) {assert.equal(file, path.join(f.root, 'prepared-images.json')); return 'misc';}},
        prepare(kind, options) {
            assert.equal(options.client, client);
            assert.equal(options.snapshotId, snapshot.snapshotId);
            assert(!Object.hasOwn(options, 'sourceRoot'));
            return {cachePath: path.join(options.output, 'report.json')};
        },
    });
    const request = JSON.parse(fs.readFileSync(path.join(result.work, 'request.json')));
    assert.equal(request.snapshotId, client.snapshotId);
    assert(!Object.hasOwn(request.options, 'client'));
    assert(!result.registered);
});
test('configured resource root rejects a stale asset map pointing outside it', t => {
    const f = fixture(t), inside = path.join(f.root, 'blocks'), file = path.join(f.root, 'not-a-block');
    fs.mkdirSync(inside); fs.writeFileSync(file, 'test');
    assert.throws(() => checkSourceBoundary([{Source: file}], inside), /outside resources.root/);
    checkSourceBoundary([{Source: file}], f.root);
});
test('resource plans use public preparation options and register new caches without copying data', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}, resources: {assetMap: './game.map'}});
    const file = path.join(f.root, 'plan.json'); fs.writeFileSync(file, JSON.stringify({rawReportFile: './report.json'}));
    let calls = 0;
    const api = {supportedKinds: ['levelTags'], prepare(kind, options) {
        calls++; assert.equal(options.rawReportFile, path.join(f.root, 'report.json'));
        fs.writeFileSync(options.output, '{}'); return {kind, cachePath: options.output, result: {verified: true}};
    }};
    assert.equal(resources(f.config(), {kind: 'levelTags', plan: file}, api).extracted, false);
    assert.equal(calls, 0);
    const result = resources(f.config(), {kind: 'levelTags', plan: file, apply: true}, api);
    assert.equal(calls, 1); assert.equal(f.config().resources.caches.levelTags, result.cachePath);
    const moved = loadConfig({file: f.file, env: {GENSHIN_DATA_SOURCE: path.join(f.root, 'different')}});
    assert.equal(moved.resources.caches.levelTags, undefined);
});

test('map effects preparation resolves evidence paths and persists its export binding', t => {
    const f = fixture(t, {version: 1, source: {root: './raw'}, cache: {root: './cache'}, resources: {assetMap: './game.map'}});
    const file = path.join(f.root, 'effects.json');
    fs.writeFileSync(file, JSON.stringify({prefabCacheFile: './prefabs.json', outlineCacheFile: './outlines.json'}));
    const result = resources(f.config(), {kind: 'mapEffects', plan: file, apply: true}, {
        supportedKinds: ['mapEffects'], prepare(kind, options) {
            assert.equal(options.prefabCacheFile, path.join(f.root, 'prefabs.json'));
            assert.equal(options.outlineCacheFile, path.join(f.root, 'outlines.json'));
            assert.equal(path.extname(options.output), '.json');
            fs.writeFileSync(options.output, '{}');
            return {kind, cachePath: options.output};
        },
    });
    assert.equal(result.registered, true);
    assert.equal(f.config().resources.caches.mapEffects, result.cachePath);
    assert.equal(configEnvironment(f.config()).MAP_EFFECT_RESOURCE_CACHE, result.cachePath);
});

test('resource plan preview needs no source and cannot inject a snapshot client', async t => {
    const f = fixture(t, {version: 1, cache: {root: './cache'}});
    const plan = path.join(f.root, 'selection.json');
    const api = {supportedKinds: ['miliastra'], prepare() { assert.fail('preview must not extract'); }};
    fs.writeFileSync(plan, '{}');
    const preview = await prepareResources(f.config(), {kind: 'miliastra', plan}, api);
    assert.equal(preview.extracted, false);
    for (const key of ['client', 'snapshotId', 'sourceTree', 'folderDigest']) {
        fs.writeFileSync(plan, JSON.stringify({[key]: 'from-plan'}));
        await assert.rejects(prepareResources(f.config(), {kind: 'miliastra', plan, apply: true}, api), /cannot be overridden/);
    }
    assert(!fs.existsSync(path.join(f.root, 'cache')));
});
