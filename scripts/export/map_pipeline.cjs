'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash, randomUUID} = require('node:crypto');
const assert = require('node:assert/strict');
const {hash, read} = require('../../src/assembly/resources/map-evidence');

// Keys are the public cache bindings. The order is topological; changes to an
// upstream result invalidate consumers even when both belong to one snapshot.
const steps = {
    worldAreas: [], mapAreaConfigs: [], mapIcons: [], mapCrossScenes: [], levelTags: [], mapLimitOutlines: [],
    mapBase: [], maps: ['mapAreaConfigs', 'mapLimitOutlines'], mapEffects: ['mapBase', 'mapLimitOutlines'],
};
const kinds = {maps: 'mapAtlas'};
function planMaps(pins = {}) {
    return Object.entries(steps).map(([key, dependsOn]) => ({key, dependsOn, ...(pins[key] && {override: pins[key]})}));
}
function save(file, value) {
    const temp = file + '.' + randomUUID() + '.tmp';
    fs.writeFileSync(temp, JSON.stringify(value, null, 2) + '\n', {flag: 'wx'});
    fs.renameSync(temp, file);
}
function withLock(directory, work) {
    try { fs.mkdirSync(directory); }
    catch (error) {
        if (error.code !== 'EEXIST') throw error;
        throw new Error('Map preparation is locked: ' + directory + ' (check for a running preparer before removing a stale lock)');
    }
    try { return work(); } finally { fs.rmdirSync(directory); }
}
function generationId(config, snapshotId) {
    // Also invalidate same-path map replacements and discovery/decoder changes.
    const code = [__filename];
    for (const name of ['resources', 'maps']) {
        const dir = path.join(__dirname, '../../src/assembly', name);
        for (const file of fs.readdirSync(dir).sort().filter(f => f.endsWith('.js') && !f.endsWith('.test.js')))
            code.push(path.join(dir, file));
    }
    code.push(require.resolve('../../src/data/maps.js'));
    const {root, studio, game, assetMap, dotnet} = config.resources;
    return createHash('sha256').update(JSON.stringify({snapshotId, root, studio, game, dotnet, map: hash(assetMap),
        code: code.map(f => hash(f).sha256)})).digest('hex');
}
function inside(dir, file) {
    const rel = path.relative(fs.realpathSync(dir), fs.realpathSync(file));
    return rel && !path.isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + path.sep);
}
// A failed step leaves the previous registered graph untouched. Its verified
// predecessors are independently resumable from private completion receipts.
function runSteps({directory, pins = {}, build, validate, log = console.error}) {
    fs.mkdirSync(directory, {recursive: true});
    return withLock(path.join(directory, 'prepare.lock'), () => {
        const caches = {}, status = {}, identities = {};
        for (const {key, dependsOn} of planMaps()) {
            const inputs = dependsOn.map(k => identities[k]), receipt = path.join(directory, key + '.json');
            const finish = (file, sha256, action) => {
                caches[key] = file; identities[key] = [file, sha256]; status[key] = action;
            };
            try {
                if (pins[key]) {
                    validate(key, pins[key]); finish(pins[key], hash(pins[key]).sha256, 'configured');
                    continue;
                }
                if (fs.existsSync(receipt)) {
                    try {
                        const r = read(receipt);
                        assert.equal(r.schema, 1); assert.deepEqual(r.inputs, inputs);
                        assert(inside(directory, r.file)); assert.equal(hash(r.file).sha256, r.sha256);
                        validate(key, r.file); finish(r.file, r.sha256, 'reused'); continue;
                    } catch (error) {
                        if (error.code && !['ENOENT', 'ERR_ASSERTION'].includes(error.code)) throw error;
                        log('Rebuilding ' + key + ': ' + error.message.split('\n')[0]);
                    }
                }
                log('Preparing native map resource: ' + key);
                const work = fs.mkdtempSync(path.join(directory, key + '-')), file = build(key, work, caches);
                assert(inside(work, file), 'Map preparer returned an external cache: ' + file);
                validate(key, file);
                const sha256 = hash(file).sha256;
                save(receipt, {schema: 1, inputs, file, sha256}); finish(file, sha256, 'built');
            } catch (cause) {
                throw new Error('Map preparation failed at ' + key + (pins[key] ? ' (configured override: ' + pins[key] + ')' : '')
                    + ': ' + cause.message, {cause});
            }
        }
        return {caches, status};
    });
}
function prepareMaps(config, snapshot, pins = {}) {
    const api = require('../../src/assembly/resources');
    for (const key of ['root', 'assetMap', 'studio']) if (!config.resources[key]) throw new Error('Configure resources.' + key);
    const {snapshotId} = snapshot;
    const client = require('@inteyvat-wiki/genshin-db').createClient(snapshot, {cacheRoot: config.cache.indexes});
    // AnimeStudio also creates long nested Unity/CAB paths under this prefix.
    const directory = path.join(config.cache.resources, 'map-pipeline', generationId(config, snapshotId).slice(0, 32));
    const context = {client, snapshotId, config}, {sourceRecords, digestRows, project} = require('../../src/assembly/maps/inputs');
    const digests = new Map();
    let records, native;
    const evidence = () => native ||= require('../../src/assembly/resources/map-native-plan').prepareNativeInputs(
        {...context, output: fs.mkdtempSync(path.join(directory, 'native-'))});
    const {studio, assetMap, game, dotnet} = config.resources;
    const options = {client, snapshotId, studio, map: assetMap, game, dotnet, timeoutMs: 900000};
    return runSteps({directory, pins, validate(key, file) {
        const cache = api[key].readResourceCache(file);
        for (const input of cache.inputs || []) if (input.file?.toLowerCase().endsWith('.blk'))
            assert(inside(config.resources.root, input.file), 'Map cache uses a block outside resources.root: ' + input.file);
        for (const [input, expected] of Object.entries(cache.mapInputs || {})) {
            if (!digests.has(input)) digests.set(input, digestRows(project(records ||= sourceRecords(context), input)));
            assert.equal(digests.get(input), expected, 'Source map tables changed: ' + input);
        }
    }, build(key, work, caches) {
        let plan = {};
        if (key === 'worldAreas' || key === 'mapAreaConfigs') plan = {clientBlockRoot: evidence().clientBlockRoot};
        if (key === 'levelTags') plan = {rawReportFile: evidence().rawReportFile};
        if (key === 'mapLimitOutlines') {
            const {mapFile, indexReportFile, artIndexReportFile} = evidence();
            plan = {mapFile, indexReportFile, artIndexReportFile};
        }
        if (key === 'maps') plan = {...require('../../src/assembly/resources/map-native-plan').prepareAtlasPlan({...context, output: work, mapAreaConfigs: caches.mapAreaConfigs,
            outlineCacheFile: caches.mapLimitOutlines, artIndexReportFile: evidence().artIndexReportFile}),
            assetMap, mapAreaConfigs: caches.mapAreaConfigs, extractImages: true};
        if (key === 'mapEffects') plan = require('../../src/assembly/resources/map-effect-plan').prepareEffectPlan({...context, output: work, baseCacheFile: caches.mapBase,
            outlineCacheFile: caches.mapLimitOutlines, artIndexReportFile: evidence().artIndexReportFile});
        const output = path.join(work, ['levelTags', 'mapEffects'].includes(key) ? 'cache.json' : 'output');
        return api.prepare(kinds[key] || key, {...options, ...plan, output}).cachePath;
    }});
}
module.exports = {prepareMaps, planMaps, runSteps};
