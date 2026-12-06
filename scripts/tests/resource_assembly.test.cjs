const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const vm = require('node:vm');
const fs = require('node:fs');

test('wiki-data does not invoke the AnimeStudio CLI or build its XML', () => {
    const root = path.resolve(__dirname, '../..');
    const layoutChecks = new Map([
        ['scripts/pipeline.cjs', /^check\('AnimeStudio CLI', path\.join\(config\.resources\.studio, 'AnimeStudio\.CLI\.exe'\), 'file'\);$/],
        ['scripts/deployment/sandbox-guest.cjs', /^assert\(fs\.existsSync\(path\.join\(studio, 'AnimeStudio\.CLI\.exe'\)\) && fs\.existsSync\(path\.join\(studio, 'bin\/AnimeStudio\.CLI\.runtimeconfig\.json'\)\), 'Unexpected AnimeStudio layout'\);$/],
    ]);
    for (const directory of ['scripts', 'src']) {
        for (const entry of fs.readdirSync(path.join(root, directory), {recursive: true, withFileTypes: true})) {
            if (!entry.isFile() || !/\.(?:[cm]?js|ts)$/.test(entry.name)) continue;
            const filename = path.join(entry.parentPath, entry.name);
            const relative = path.relative(root, filename).split(path.sep).join('/');
            if (relative.startsWith('scripts/tests/')) continue;
            const lines = fs.readFileSync(filename, 'utf8').split(/\r?\n/);
            for (const [index, line] of lines.entries()) {
                if (layoutChecks.get(relative)?.test(line.trim())) continue;
                assert.doesNotMatch(line, /AnimeStudio\.CLI\.(?:exe|dll)|\bassetMapXml\b|--(?:map_op|export_type|group_assets)\b/i, `${relative}:${index + 1} must use resource-tools instead`);
            }
        }
    }
});

test('each resource kind delegates the supplied context and reports the actual output', () => {
    const api = {}, calls = [];
    vm.runInNewContext(fs.readFileSync(require.resolve('../../src/assembly/resources'), 'utf8'), {
        exports: api, require(file) { return file === 'node:path' ? path : {prepare(options) {
            calls.push({file, options}); return {file: 'prepared.json'};
        }}; },
    });
    assert.throws(() => api.prepare('lua', {}), /Unsupported resource kind/);
    assert.throws(() => api.prepare('maps', {}), /explicit new output path/);
    assert(Object.isFrozen(api.supportedKinds));
    const client = {}, roots = [{PathID: '9223372036854775807'}];
    for (const kind of api.supportedKinds) {
        const plan = {client, snapshotId: 'a'.repeat(64), output: 'new', dotnet: 'explicit-runtime', roots};
        const result = api.prepare(kind, plan);
        assert.equal(result.cachePath, path.resolve('prepared.json'));
        assert.deepEqual({...calls.at(-1).options}, plan);
        // Exercise the real lazy export too. Modules must load without opening resources.
        assert.equal(typeof require('../../src/assembly/resources')[kind].prepare, 'function', kind);
    }
});

test('every native bridge call explicitly forwards the configured dotnet host', () => {
    let count = 0;
    for (const file of ['world-areas', 'map-area-configs', 'map-icons', 'map-atlas', 'map-entries', 'map-base', 'map-fog', 'map-limit-outlines', 'maps']) {
        const source = fs.readFileSync(require.resolve('../../src/assembly/resources/' + file), 'utf8');
        const calls = source.matchAll(/(?:tools|resources)\.(readAssetMap|inspectResourceFiles|extractRawResources|extractResources|extractSpriteResources|extractMeshResources)\(\{([\s\S]*?)\}\)/g);
        for (const [, method, argumentsText] of calls) {
            count++;
            assert.match(argumentsText, /\bdotnet\b/, `${file}.${method} drops dotnet`);
        }
    }
    assert(count >= 30, 'Expected to check every bridge call site');
});

test('image extraction passes explicit runtime, game and timeout without changing process env', () => {
    let called;
    const context = { module: { exports: {} }, require(name) {
        if (name === 'node:fs') return { constants: { COPYFILE_EXCL: 1 }, copyFileSync() {} };
        if (name === './image-selection') return {folders:{miliastra:'miliastra'}};
        if (name === './image-plan') return { readPlan: () => ({kind:'miliastra'}), records: () => [], verifyPlan: () => ({ resources: { a: { image: { PathID: '9223372036854775807' } } } }) };
        if (name === '@inteyvat-wiki/resource-tools') return { extractResources: options => { called = options; return {}; } };
        return require(name);
    } };
    vm.runInNewContext(fs.readFileSync(require.resolve('../../src/assembly/resources/extract-miliastra-images'), 'utf8'), context);
    const before = JSON.stringify(process.env);
    context.module.exports.prepare({ cacheFile: 'cache', output: 'output', studio: 'studio', dotnet: 'explicit-dotnet', game: 'GI', timeoutMs: 456 });
    assert.equal(called.dotnet, 'explicit-dotnet');
    assert.equal(called.game, 'GI');
    assert.equal(called.timeoutMs, 456);
    assert.equal(called.entries[0].PathID, '9223372036854775807');
    assert.equal(JSON.stringify(process.env) === before, true, 'Image preparation must not mutate process.env');
});
