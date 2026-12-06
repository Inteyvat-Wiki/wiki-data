'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {mapHeap} = require('../export/map_heap.cjs');
const GiB = 1024 ** 3, config = {query: {backend: 'snapshot'}, resources: {root: 'g', assetMap: 'm', studio: 's'}};
const runtime = {args: [], options: '', memory: 64 * GiB, constrained: 0, current: 4 * GiB};
test('large native jobs get a bounded heap; previews, unrelated exports and prepared-only jobs do not', () => {
    for (const c of [{command: 'prepare-maps', apply: true}, {command: 'export'}, {command: 'export', target: 'maps'}])
        assert.equal(mapHeap(config, c, runtime), 12288);
    for (const c of [{command: 'prepare-maps'}, {command: 'export', preparedOnly: true}, {command: 'export', target: 'characters'}, {command: 'doctor'}])
        assert.equal(mapHeap(config, c, runtime), undefined);
    assert.equal(mapHeap({...config, resources: {}}, {command: 'export'}, runtime), undefined);
});
test('respects physical/container limits, the existing heap, and explicit user options without relaunching', () => {
    const get = changes => mapHeap(config, {command: 'export'}, {...runtime, ...changes});
    assert.equal(get({constrained: 16 * GiB}), 8192);
    assert.equal(get({memory: 8 * GiB}), undefined);
    assert.equal(get({current: 14 * GiB}), undefined);
    for (const options of ['--max-old-space-size=6000', '--max_old_space_size 7000', '--max-old-space-size-percentage=40'])
        assert.equal(get({options}), undefined);
    assert.equal(get({args: ['--max-old-space-size=12288']}), undefined);
});
