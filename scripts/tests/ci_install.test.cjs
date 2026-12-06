'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {bindArchives} = require('../packages/ci_install.cjs');
const {NAMES, PUBLIC_REGISTRY} = require('../local_packages.cjs');

function fixture() {
    const metadata = {version: '0.1.0', dependencies: {example: '^1.0.0'}, bin: {tool: './bin/cli.cjs'}};
    const item = {name: NAMES.tools, metadata, integrity: 'sha512-ci'};
    const key = 'node_modules/' + item.name;
    const entry = {...metadata, bin: {tool: 'bin/cli.cjs'}, resolved: PUBLIC_REGISTRY + item.name + '/-/resource-tools-0.1.0.tgz', integrity: 'sha512-original'};
    const external = {version: '1.2.3', resolved: PUBLIC_REGISTRY + 'example/-/example-1.2.3.tgz', integrity: 'sha512-external'};
    return {item, key, lock: {lockfileVersion: 3, packages: {'': {name: 'consumer'}, [key]: entry, 'node_modules/example': external}}};
}

test('CI changes only the unpublished tarball integrity and leaves the supplied lock unchanged', () => {
    const {item, key, lock} = fixture();
    const wanted = structuredClone(lock);
    wanted.packages[key].integrity = item.integrity;
    assert.deepEqual(bindArchives(lock, [item]), wanted);
    assert.equal(lock.packages[key].integrity, 'sha512-original');
});
test('CI fails clearly when the checkout and lock disagree instead of re-resolving npm dependencies', () => {
    const {item, lock} = fixture();
    assert.throws(() => bindArchives(lock, []), /No CI archive/);
    assert.throws(() => bindArchives(lock, [{...item, metadata: {...item.metadata, version: '0.1.1'}}]), /Update the locked version/);
    assert.throws(() => bindArchives(lock, [{...item, metadata: {...item.metadata, dependencies: {example: '^2.0.0'}}}]), /differs from the lock/);
});
