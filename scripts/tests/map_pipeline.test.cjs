const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {runSteps, planMaps} = require('../export/map_pipeline.cjs');
const {parse} = require('../pipeline.cjs');

function fixture(t) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-map-steps-')), calls = [];
    t.after(() => fs.rmSync(directory, {recursive: true, force: true}));
    const options = {directory, log() {}, validate(key, file) {assert.equal(fs.readFileSync(file, 'utf8'), key);},
        build(key, work, caches) {
            for (const dep of planMaps().find(r => r.key === key).dependsOn) assert(fs.statSync(caches[dep]).isFile());
            const file = path.join(work, 'result'); fs.writeFileSync(file, key); calls.push(key); return file;
        }};
    return {directory, options, calls};
}
test('map preparation is a preview by default; prepared-only is an export option', () => {
    assert.deepEqual(parse(['prepare-maps']), {command: 'prepare-maps'});
    assert(parse(['prepare-maps', '--apply']).apply);
    assert(parse(['export', 'all', '--prepared-only']).preparedOnly);
    assert.throws(() => parse(['upload', '--prepared-only']));
});
test('cold map build, verified warm reuse, selective rebuild after a lost artifact', t => {
    const {calls, options} = fixture(t), first = runSteps(options);
    assert.deepEqual(calls, planMaps().map(r => r.key));
    calls.length = 0;
    assert.deepEqual(runSteps(options).caches, first.caches); assert.deepEqual(calls, []);
    fs.unlinkSync(first.caches.mapLimitOutlines);
    runSteps(options);
    assert.deepEqual(calls, ['mapLimitOutlines', 'maps', 'mapEffects']);
});
test('failed work does not create a successful receipt and can resume', t => {
    const {calls, options, directory} = fixture(t);
    assert.throws(() => runSteps({...options, build(k, ...rest) {
        if (k === 'mapBase') throw new Error('unsupported revision');
        return options.build(k, ...rest);
    }}), /mapBase.*unsupported revision/);
    assert(!fs.existsSync(path.join(directory, 'mapBase.json')));
    calls.length = 0; runSteps(options); assert.deepEqual(calls, ['mapBase', 'maps', 'mapEffects']);
});
test('invalid explicit evidence is never silently replaced', t => {
    const {options, directory} = fixture(t), file = path.join(directory, 'override');
    fs.writeFileSync(file, 'wrong data');
    assert.throws(() => runSteps({...options, pins: {worldAreas: file}}), /configured override/);
    assert(!fs.existsSync(path.join(directory, 'worldAreas.json')));
});
