import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import { ImageStore } from '../../src/utils/images';

test('configured image directories share largest-image selection without a source import step', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-image-sources-'));
    t.after(() => { assert.equal(path.dirname(root), os.tmpdir()); fs.rmSync(root, { recursive: true, force: true }); });
    const first = path.join(root, 'old'), second = path.join(root, 'cache/batch'), output = path.join(root, 'output');
    for (const [directory, width] of [[first, 8], [second, 32]] as const) {
        fs.mkdirSync(directory, { recursive: true });
        fs.writeFileSync(path.join(directory, 'UI_Test.png'), PNG.sync.write(new PNG({ width, height: 8 })));
    }
    const store = new ImageStore([first, path.join(root, 'not-extracted-yet'), path.dirname(second)], output);
    assert.equal(store.fromName('folder/UI_Test.png', 'items/test'), '/images/items/test.png');
    assert.equal(PNG.sync.read(fs.readFileSync(path.join(output, 'images/items/test.png'))).width, 32);
    assert.equal(store.fromName('UI_Missing', 'items/missing'), null);
    assert.deepEqual([...store.requests], ['UI_Test', 'UI_Missing']);
    assert(fs.existsSync(path.join(second, 'UI_Test.png')), 'source remains in its extraction cache');

    const blockedOutput = path.join(root, 'not-a-directory');
    fs.writeFileSync(blockedOutput, 'fixture');
    assert.throws(() => store.fromName('UI_Test', 'items/test', blockedOutput),
        (error: Error) => /Cannot export image/.test(error.message) && error.cause instanceof Error);
    assert.deepEqual([...store.failures], ['UI_Missing']);
});

test('all locales reuse a copy while changed or cleared files are restored', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-shared-image-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = path.join(root, 'source.png'), output = path.join(root, 'output');
    const target = path.join(output, 'images/shared/image.png');
    fs.writeFileSync(source, 'asset bytes');
    const store = new ImageStore(root, output);
    const copy = t.mock.method(fs, 'copyFileSync');
    for (let locale = 0; locale < 15; locale++) {
        assert.equal(store.fromPath(source, 'shared/image'), '/images/shared/image.png');
    }
    assert.equal(copy.mock.callCount(), 1);
    fs.unlinkSync(target);
    store.fromPath(source, 'shared/image');
    assert.equal(copy.mock.callCount(), 2);
    fs.writeFileSync(source, 'replacement bytes');
    store.fromPath(source, 'shared/image');
    assert.equal(fs.readFileSync(target, 'utf8'), 'replacement bytes');
    assert.equal(copy.mock.callCount(), 3);
});
