const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {replaceExport} = require('./export_transaction.cjs');

function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'export-transaction-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const output = path.join(root, 'data'); fs.mkdirSync(output);
    fs.writeFileSync(path.join(output, 'old.json'), 'old');
    const produce = stage => fs.writeFileSync(path.join(stage, 'new.json'), 'new');
    return {root, output, produce};
}

test('generation and validation failures retain the previous export and diagnostic stage', t => {
    const {root, output, produce} = fixture(t);
    for (const failure of ['generation', 'validation']) {
        assert.throws(() => replaceExport(output, stage => {
            produce(stage); if (failure === 'generation') throw new Error('generation failed');
        }, () => { throw new Error('validation failed'); }), new RegExp(`${failure} failed.*Incomplete output retained`));
        assert.deepEqual(fs.readdirSync(output), ['old.json']);
        assert.equal(fs.readFileSync(path.join(output, 'old.json'), 'utf8'), 'old');
        assert(!fs.readdirSync(root).some(name => name.endsWith('.lock')));
    }
    assert.equal(fs.readdirSync(root).filter(name => name.startsWith('.inteyvat-export-stage-')).length, 2);
});

test('successful replacement is validated before promotion and keeps a recoverable previous output', t => {
    const {output, produce} = fixture(t);
    let validated = false;
    const result = replaceExport(output, produce, stage => {
        assert.equal(fs.readFileSync(path.join(stage, 'new.json'), 'utf8'), 'new');
        assert(fs.existsSync(path.join(output, 'old.json'))); validated = true;
    });
    assert(validated); assert.deepEqual(fs.readdirSync(output), ['new.json']);
    assert.equal(fs.readFileSync(path.join(result.previousOutput, 'old.json'), 'utf8'), 'old');
    const fresh = path.join(path.dirname(output), 'fresh');
    assert.deepEqual(replaceExport(fresh, produce, () => {}), {output: fresh});
});

test('promotion failure restores the old directory and leaves the new stage for inspection', t => {
    const {output, produce} = fixture(t);
    const rename = fs.renameSync;
    t.mock.method(fs, 'renameSync', (from, to) => {
        if (path.basename(from).startsWith('.inteyvat-export-stage-') && to === output) throw new Error('promotion failed');
        return rename(from, to);
    });
    assert.throws(() => replaceExport(output, produce, () => {}), /promotion failed/);
    assert.equal(fs.readFileSync(path.join(output, 'old.json'), 'utf8'), 'old');
});

test('overlapping generations are locked without changing the existing export', t => {
    const {root, output, produce} = fixture(t);
    replaceExport(output, stage => {
        assert.throws(() => replaceExport(output, () => assert.fail('must not generate'), () => {}), /locked/);
        assert(fs.existsSync(path.join(output, 'old.json'))); produce(stage);
    }, () => {});
    assert(!fs.readdirSync(root).some(name => name.endsWith('.lock')));
});

test('broad, repository, linked and protected input destinations are refused', t => {
    const {root, output, produce} = fixture(t);
    assert.throws(() => replaceExport(path.parse(root).root, produce, () => {}), /broad/);
    assert.throws(() => replaceExport(os.homedir(), produce, () => {}), /broad/);
    assert.throws(() => replaceExport(output, produce, () => {}, {protectedPaths: [path.join(output, 'raw')]}), /protected/);
    assert.throws(() => replaceExport(path.join(output, 'sub'), produce, () => {}, {protectedPaths: [output]}), /protected/);
    assert.throws(() => replaceExport(root, produce, () => {}, {preserveParentsOf: [output]}), /protected/);
    fs.writeFileSync(path.join(output, 'package.json'), '{}');
    assert.throws(() => replaceExport(output, produce, () => {}), /non-export/);
    const link = path.join(root, 'linked'); fs.symlinkSync(output, link, 'junction');
    assert.throws(() => replaceExport(link, produce, () => {}), /non-export/);
    const underLink = path.join(link, 'generated');
    assert.throws(() => replaceExport(underLink, produce, () => {}, {protectedPaths: [output]}), /protected/);
});
