const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {replaceExport} = require('../export/export_transaction.cjs');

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

test('promotion, rollback and lock cleanup errors are all retained along with the backup location', t => {
    const {root, output, produce} = fixture(t);
    const rename = fs.renameSync, rmdir = fs.rmdirSync;
    const promotion = new Error('promotion failed'), rollback = new Error('rollback failed'), unlock = new Error('unlock failed');
    t.mock.method(fs, 'renameSync', (from, to) => {
        if (to === output) throw path.basename(from).includes('-stage-') ? promotion : rollback;
        return rename(from, to);
    });
    t.mock.method(fs, 'rmdirSync', (name, ...options) => {
        if (String(name).endsWith('.lock')) throw unlock;
        return rmdir(name, ...options);
    });
    assert.throws(() => replaceExport(output, produce, () => {}), error => {
        assert(error instanceof AggregateError);
        assert.equal(error.errors[1], unlock);
        assert.deepEqual(error.cause.cause.errors, [promotion, rollback]);
        return /Previous output retained.*Could not release export lock/.test(error.message);
    });
    const backup = fs.readdirSync(root).find(name => name.startsWith('.inteyvat-export-previous-'));
    assert.equal(fs.readFileSync(path.join(root, backup, 'old.json'), 'utf8'), 'old');
});

test('only a repaired first pass retries, in a fresh stage before any promotion', t => {
    const {output} = fixture(t), stages = [];
    let repairs = 0;
    replaceExport(output, stage => {
        stages.push(stage);
        assert(fs.existsSync(path.join(output, 'old.json')));
        fs.writeFileSync(path.join(stage, stages.length === 1 ? 'obsolete' : 'final'), 'ok');
    }, stage => assert.deepEqual(fs.readdirSync(stage), ['final']), {
        retryAfterFirst(stage) { repairs++; assert(fs.existsSync(path.join(stage, 'obsolete'))); return true; },
    });
    assert.equal(repairs, 1); assert.equal(stages.length, 2); assert.notEqual(stages[0], stages[1]);
    assert(!fs.existsSync(stages[0])); assert.deepEqual(fs.readdirSync(output), ['final']);
});
test('no matching art runs once, and a retry failure keeps published data', t => {
    const {output, produce} = fixture(t);
    let passes = 0;
    assert.throws(() => replaceExport(output, stage => { if (++passes === 2) throw new Error('retry failed'); produce(stage); },
        () => assert.fail(), {retryAfterFirst: () => true}), /retry failed/);
    assert.deepEqual(fs.readdirSync(output), ['old.json']);
    passes = 0;
    replaceExport(output, stage => { passes++; produce(stage); }, () => {}, {retryAfterFirst: () => false});
    assert.equal(passes, 1);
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
