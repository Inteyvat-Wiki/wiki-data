'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const local = require('../local_packages.cjs');

test('npm CLI resolution works for direct Node calls in Linux CI and retains the Windows and npm-script layouts', t => {
    const parent = fs.realpathSync(os.tmpdir());
    const root = fs.mkdtempSync(path.join(parent, 'wiki-npm-cli-test-'));
    t.after(() => {
        const target = fs.realpathSync(root);
        assert.equal(path.dirname(target), parent);
        assert(path.basename(target).startsWith('wiki-npm-cli-test-'));
        fs.rmSync(target, { recursive: true });
    });
    const install = path.join(root, 'hostedtoolcache', 'node', '24', 'x64');
    const linuxNode = path.join(install, 'bin', 'node');
    const linuxNpm = path.join(install, 'lib/node_modules/npm/bin/npm-cli.js');
    const windowsNode = path.join(root, 'win', 'node.exe');
    const windowsNpm = path.join(root, 'win/node_modules/npm/bin/npm-cli.js');
    const explicit = path.join(root, 'override', 'npm-cli.js');
    const fake = path.join(root, 'not-a-file', 'npm-cli.js');
    for (const file of [linuxNpm, windowsNpm, explicit]) {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, '');
    }
    fs.mkdirSync(fake, { recursive: true });
    assert.equal(local.npmCLI({ execPath: linuxNode, npmExecPath: '' }), linuxNpm);
    assert.equal(local.npmCLI({ execPath: windowsNode, npmExecPath: '' }), windowsNpm);
    assert.equal(local.npmCLI({ execPath: linuxNode, npmExecPath: explicit }), explicit);
    assert.equal(local.npmCLI({ execPath: linuxNode, npmExecPath: fake }), linuxNpm);
    assert.throws(() => local.npmCLI({ execPath: path.join(root, 'absent', 'node'), npmExecPath: '' }), /Cannot find npm-cli\.js/);
});

test('npm pack JSON is read after lifecycle build output', () => {
    const result = [{ filename: 'package.tgz', integrity: 'sha512-example' }];
    assert.deepEqual(local.parsePackOutput('Built bridge.\n[build log]\n' + JSON.stringify(result)), result);
    assert.deepEqual(local.parsePackOutput(JSON.stringify(result)), result);
    assert.throws(() => local.parsePackOutput('No JSON'), /did not return/);
});

test('production manifests reject links, overrides, old names and non-exact owned versions', () => {
    for (const spec of ['file:../repo', 'link:../repo', 'workspace:*', '../repo', 'D:/repo']) {
        assert.throws(() => local.assertManifest({ dependencies: { x: spec } }), /local dependency/);
    }
    assert.throws(() => local.assertManifest({ overrides: {} }), /overrides/);
    assert.throws(() => local.assertManifest({ dependencies: { 'genshin-db': '0.1.0' } }), /Unscoped/);
    assert.throws(() => local.assertManifest({ dependencies: { [local.NAMES.db]: '^0.1.0' } }), /pin/);
    assert.throws(() => local.assertManifest({ name: local.NAMES.tools, version: '0.1.0', scripts: { install: 'build' } }, true), /consumer build/);
    assert.doesNotThrow(() => local.assertManifest({ dependencies: { [local.NAMES.db]: '0.1.0' } }));
    assert.doesNotThrow(() => local.assertManifest({ name: local.NAMES.db, version: '0.1.0', private: true,
        scripts: { prepublishOnly: 'node disabled.cjs' } }, true));
});

test('options require explicit valid source names; never assume sibling repositories', () => {
    const options = local.parseOptions(['pack', '--source', `${local.NAMES.db}=./repo with spaces`, '--consumer', './consumer']);
    assert.equal(options.sources[local.NAMES.db], path.resolve('repo with spaces'));
    assert.throws(() => local.parseOptions(['--source', 'genshin-db=../repo']), /Use --source/);
    assert.throws(() => local.parseOptions(['--consumer']), /Missing/);
    assert.throws(() => local.parseOptions(['--offline']), /Unknown/);
    assert.equal(local.parseOptions(['install', '--incremental']).incremental, true);
    assert.throws(() => local.parseOptions(['verify', '--incremental']), /only supported by install/);
    assert.throws(() => local.parseOptions(['lock', '--incremental']), /only supported by install/);
});

test('changed unpublished archives fail before install can touch node_modules', () => {
    const name = local.NAMES.db, metadata = { name, version: '0.1.0' }, integrity = 'sha512-current';
    const lock = { packages: { [`node_modules/${name}`]: { version: '0.1.0', integrity,
        resolved: 'https://registry.npmjs.org/@inteyvat-wiki/genshin-db/-/genshin-db-0.1.0.tgz' } } };
    assert.doesNotThrow(() => local.assertArchiveLock(lock, [{ name, metadata, integrity }]));
    assert.throws(() => local.assertArchiveLock(lock, [{ name, metadata, integrity: 'sha512-changed' }]), /Archive changed/);
});

test('portable locks preserve exact integrity and reject source links', () => {
    const origin = 'http://127.0.0.1:12345/';
    const input = { lockfileVersion: 3, packages: { '': { name: 'consumer' }, 'node_modules/example': {
        version: '1.0.0', resolved: `${origin}example/-/example-1.0.0.tgz`, integrity: 'sha512-fixture',
    } } };
    const output = local.portableLock(input, origin);
    assert.equal(output.packages['node_modules/example'].resolved, 'https://registry.npmjs.org/example/-/example-1.0.0.tgz');
    assert.equal(output.packages['node_modules/example'].integrity, 'sha512-fixture');
    assert(input.packages['node_modules/example'].resolved.startsWith(origin));
    input.packages['node_modules/third-party'] = { resolved: 'https://example.org/unchanged.tgz', integrity: 'sha512-third' };
    assert.deepEqual(local.portableLock(input, origin).packages['node_modules/third-party'], input.packages['node_modules/third-party']);
    input.packages['node_modules/third-party'].resolved = 'http://127.0.0.1:9999/unknown.tgz';
    assert.throws(() => local.portableLock(input, origin), /Nonportable/);
    delete input.packages['node_modules/third-party'];
    input.packages['node_modules/example'].link = true;
    assert.throws(() => local.portableLock(input, origin), /Linked package/);
    delete input.packages['node_modules/example'].link;
    input.packages['../example'] = {};
    assert.throws(() => local.portableLock(input, origin), /External source/);
});

test('workspace plan uses source mapping, not scoped names as sibling folder names', () => {
    const repositories = Object.entries(local.NAMES).map(([key, name]) => ({ name, directory: path.resolve('fixtures', key) }));
    const steps = require('../packages/check_workspace.cjs').buildSteps(repositories, path.resolve('fixtures/site'));
    assert.equal(steps.find(step => step.folder === local.NAMES.db).cwd, path.resolve('fixtures/db'));
    assert.equal(steps.find(step => step.folder === 'inteyvat-wiki').cwd, path.resolve('fixtures/site'));
    assert(steps.at(-1).args.includes(`${local.NAMES.db}=${path.resolve('fixtures/db')}`));
});

test('config source paths are relative to JSON and CLI sources take precedence', () => {
    const work = local.makeWork(), configured = {};
    for (const [key, name] of Object.entries(local.NAMES)) {
        const directory = path.join(work, key);
        fs.mkdirSync(directory);
        local.writeJSON(path.join(directory, 'package.json'), { name, version: '0.1.0', scripts: { prepack: 'node build.cjs' } });
        configured[name] = key;
    }
    const config = path.join(work, 'config.json');
    local.writeJSON(config, { packaging: { repositories: configured } });
    const result = local.repositories({ config }, work);
    assert.equal(result.find(item => item.name === local.NAMES.db).directory, fs.realpathSync(path.join(work, 'db')));
    assert.throws(() => local.repositories({ config, sources: { [local.NAMES.db]: path.join(work, 'tools') } }, work), /Wrong repository/);
});

test('installed distributions are not mistaken for buildable source repositories', () => {
    const work = local.makeWork();
    local.writeJSON(path.join(work, 'package.json'), {name: 'installed-consumer', private: true});
    for (const name of Object.values(local.NAMES)) {
        const directory = path.join(work, 'node_modules', ...name.split('/'));
        fs.mkdirSync(directory, {recursive: true});
        local.writeJSON(path.join(directory, 'package.json'), {name, version: '0.1.0', main: 'index.cjs',
            scripts: {prepack: 'node missing-maintainer-build.cjs'}});
        fs.writeFileSync(path.join(directory, 'index.cjs'), 'module.exports = {};');
        assert.equal(local.discoverSource(name, work), undefined);
    }
    assert.throws(() => local.repositories({}, work), /Supply --source.*packaging.repositories/);
});

test('loopback registry serves exact tarballs and cannot publish or proxy missing org packages', async () => {
    const work = local.makeWork(), filename = path.join(work, 'fixture.tgz');
    fs.writeFileSync(filename, 'tarball fixture');
    const metadata = { name: local.NAMES.db, version: '0.1.0', dependencies: { [local.NAMES.provider]: '0.1.0' } };
    const integrity = local.digest(fs.readFileSync(filename));
    const registry = await local.startRegistry([{ name: metadata.name, metadata, filename, integrity }], { proxy: false });
    try {
        assert.match(registry.url, /^http:\/\/127\.0\.0\.1:\d+\/$/);
        const response = await fetch(registry.url + encodeURIComponent(metadata.name));
        assert.equal(response.status, 200);
        const packument = await response.json(), version = packument.versions['0.1.0'];
        assert.deepEqual(version.dependencies, metadata.dependencies);
        assert.equal(version.dist.integrity, integrity);
        assert.equal(await (await fetch(version.dist.tarball)).text(), 'tarball fixture');
        assert.equal((await fetch(registry.url + encodeURIComponent(metadata.name), { method: 'PUT', body: '{}' })).status, 405);
        assert.equal((await fetch(registry.url + '@inteyvat-wiki%2fmissing')).status, 404);
        assert.equal((await fetch(registry.url + 'missing')).status, 404);
        assert.equal((await fetch(version.dist.tarball, { method: 'HEAD' })).status, 200);
    } finally { await registry.close(); }
});

test('repacking an unpublished version refreshes lock integrity and cold-cache npm ci', { timeout: 60000 }, async () => {
    const work = local.makeWork(), source = path.join(work, 'source'), consumer = path.join(work, 'consumer'), archives = path.join(work, 'archives');
    for (const directory of [source, consumer, archives]) fs.mkdirSync(directory);
    const metadata = { name: local.NAMES.db, version: '0.1.0', private: true, main: 'index.cjs', files: ['index.cjs'] };
    local.writeJSON(path.join(source, 'package.json'), metadata);
    const manifest = { name: 'lock-refresh-test', version: '0.0.0', private: true, dependencies: { [metadata.name]: '0.1.0' } };
    local.writeJSON(path.join(consumer, 'package.json'), manifest);
    const pack = async revision => {
        fs.writeFileSync(path.join(source, 'index.cjs'), `module.exports = ${JSON.stringify(revision)};\n`);
        const [packed] = local.parsePackOutput(await local.run([local.npmCLI(), 'pack', '--ignore-scripts', '--json', '--pack-destination', archives], source, local.npmEnvironment(work)));
        return { name: metadata.name, metadata, filename: path.join(archives, packed.filename), integrity: packed.integrity, shasum: packed.shasum };
    };
    const item = await pack('first');
    const registry = await local.startRegistry([item], { proxy: false });
    try {
        const firstLock = await local.generateLock(consumer, registry, work);
        assert.equal(firstLock.packages[`node_modules/${metadata.name}`].integrity, item.integrity);
        await local.npmInstall(consumer, registry, work, {ci: true});
        assert.equal(fs.readFileSync(path.join(consumer, 'node_modules', metadata.name, 'index.cjs'), 'utf8'), 'module.exports = "first";\n');
        // Existing GDS/db checkouts may still have npm v2 locks from the unscoped era.
        local.writeJSON(path.join(consumer, 'package-lock.json'), { ...firstLock, lockfileVersion: 2,
            dependencies: { 'genshin-db': { version: 'file:../old-db' } } });
        Object.assign(item, await pack('second'));
        const secondLock = await local.generateLock(consumer, registry, work);
        assert.equal(secondLock.lockfileVersion, 3);
        assert(!secondLock.dependencies, 'Legacy v2 dependency records must not survive');
        assert.notEqual(firstLock.packages[`node_modules/${metadata.name}`].integrity, item.integrity);
        local.assertArchiveLock(secondLock, [item]);
        assert(!JSON.stringify(secondLock).includes(registry.url));
        await local.installIncremental(consumer, [item], work);
        assert.equal(fs.readFileSync(path.join(consumer, 'node_modules', metadata.name, 'index.cjs'), 'utf8'), 'module.exports = "second";\n');
        assert.deepEqual(local.readJSON(path.join(consumer, 'package-lock.json')), secondLock, 'incremental install preserves exact pins');
        await local.npmInstall(consumer, registry, work, { ci: true, noPath: true, cache: 'fresh-ci-cache' });
        local.assertInstalled(consumer);
        assert.equal(require(path.join(consumer, 'node_modules', metadata.name, 'index.cjs')), 'second');
        assert.deepEqual(local.readJSON(path.join(consumer, 'package.json')), manifest);
        assert.deepEqual(local.readJSON(path.join(consumer, 'package-lock.json')), secondLock);
    } finally { await registry.close(); }
});

test('incremental CLI repairs stale installed bytes despite matching locks, preserving the nested npm tree', { timeout: 90000 }, async () => {
    const work = local.makeWork(), archives = path.join(work, 'archives'), consumer = path.join(work, 'consumer');
    fs.mkdirSync(archives); fs.mkdirSync(consumer);
    const { tools, contracts, provider, db } = local.NAMES;
    const deps = { [db]: { [provider]: '0.1.0', 'nested-third': '0.1.0' }, [provider]: { [tools]: '0.1.0' } };
    const items = [], owned = Object.values(local.NAMES);
    for (const name of [...owned, 'nested-third', 'outside-third']) {
        const source = path.join(work, 'source', name), metadata = { name, version: '0.1.0', main: 'index.cjs', dependencies: deps[name] };
        fs.mkdirSync(source, { recursive: true });
        local.writeJSON(path.join(source, 'package.json'), metadata);
        fs.writeFileSync(path.join(source, 'index.cjs'), 'module.exports = "new";\n');
        fs.writeFileSync(path.join(source, 'added.cjs'), 'new file\n');
        const [packed] = local.parsePackOutput(await local.run([local.npmCLI(), 'pack', '--ignore-scripts', '--json',
            '--pack-destination', archives], source, local.npmEnvironment(work)));
        items.push({ name, metadata, filename: path.join(archives, packed.filename), integrity: packed.integrity, shasum: packed.shasum });
    }
    local.writeJSON(path.join(archives, 'packages.json'), items.filter(p => owned.includes(p.name)).map(p => ({ ...p, filename: path.basename(p.filename) })));
    const registry = await local.startRegistry(items, { proxy: false });
    const lockFile = path.join(consumer, 'package-lock.json'), hidden = path.join(consumer, 'node_modules/.package-lock.json');
    try {
        local.writeJSON(path.join(consumer, 'package.json'), { name: 'isolated', private: true, version: '1.0.0',
            dependencies: { [db]: '0.1.0', [contracts]: '0.1.0', 'outside-third': '0.1.0' } });
        fs.writeFileSync(path.join(consumer, '.npmrc'), 'install-strategy=nested\n');
        await local.npmInstall(consumer, registry, work);
        local.writeJSON(lockFile, local.portableLock(local.readJSON(lockFile), registry.url));
    } finally { await registry.close(); }
    const lock = local.readJSON(lockFile), keys = Object.keys(lock.packages);
    const rootOf = name => path.join(consumer, keys.find(key => key.endsWith('/' + name)));
    assert(rootOf('nested-third').startsWith(path.join(rootOf(db), 'node_modules') + path.sep));
    assert(rootOf(provider).startsWith(path.join(rootOf(db), 'node_modules') + path.sep));
    for (const name of owned) {
        const dir = rootOf(name), key = path.relative(consumer, dir).split(path.sep).join('/');
        assert.equal(local.readJSON(hidden).packages[key].integrity, lock.packages[key].integrity);
        fs.writeFileSync(path.join(dir, 'index.cjs'), 'module.exports = "old";\n'); // same length
        fs.writeFileSync(path.join(dir, 'obsolete.cjs'), 'old file\n');
        fs.unlinkSync(path.join(dir, 'added.cjs'));
    }
    for (const name of ['nested-third', 'outside-third']) fs.writeFileSync(path.join(rootOf(name), 'sentinel'), name);
    const saved = [lockFile, hidden, path.join(consumer, 'package.json')].map(file => fs.readFileSync(file));
    const install = () => local.main(['install', '--incremental', '--consumer', consumer, '--archives', archives]);
    // Fail after moving real files, not just during preflight. Roll back every previously visited package.
    const rename = fs.renameSync, failAt = path.join(rootOf(tools), 'added.cjs');
    let injected = false;
    fs.renameSync = (from, to) => {
        if (!injected && to === failAt) { injected = true; throw new Error('simulated locked file'); }
        return rename(from, to);
    };
    try { await assert.rejects(install, /simulated locked file/); } finally { fs.renameSync = rename; }
    assert(injected);
    for (const name of owned) {
        const dir = rootOf(name);
        assert.equal(fs.readFileSync(path.join(dir, 'index.cjs'), 'utf8'), 'module.exports = "old";\n');
        assert(!fs.existsSync(path.join(dir, 'added.cjs')));
        assert(fs.existsSync(path.join(dir, 'obsolete.cjs')));
    }
    assert.deepEqual(fs.readFileSync(hidden), saved[1]);
    await install();
    for (const name of owned) {
        const dir = rootOf(name);
        assert.equal(require(dir), 'new');
        assert(fs.existsSync(path.join(dir, 'added.cjs')));
        assert(!fs.existsSync(path.join(dir, 'obsolete.cjs')));
    }
    for (const name of ['nested-third', 'outside-third']) {
        assert.equal(require(rootOf(name)), 'new');
        assert.equal(fs.readFileSync(path.join(rootOf(name), 'sentinel'), 'utf8'), name);
        const key = path.relative(consumer, rootOf(name)).split(path.sep).join('/');
        assert.deepEqual(local.readJSON(hidden).packages[key], JSON.parse(saved[1]).packages[key]);
    }
    assert.deepEqual(fs.readFileSync(lockFile), saved[0]);
    assert.deepEqual(fs.readFileSync(path.join(consumer, 'package.json')), saved[2]);
    const file = path.join(rootOf(db), 'index.cjs'), oldTime = new Date('2000-01-01');
    fs.utimesSync(file, oldTime, oldTime);
    await install();
    assert.equal(fs.statSync(file).mtimeMs, +oldTime, 'matching package files must not be rewritten');
    assert(!fs.readdirSync(consumer).some(name => name.startsWith('.local-packages-')));
});

test('runtime guard blocks ancestor-module fallback and external fixture reads', async () => {
    const work = local.makeWork(), consumer = path.join(work, 'consumer');
    fs.mkdirSync(consumer);
    fs.writeFileSync(path.join(consumer, 'own.cjs'), 'module.exports = 42;\n');
    const guard = path.join(consumer, 'guard.cjs');
    fs.copyFileSync(path.join(__dirname, '../packages/package_runtime_guard.cjs'), guard);
    await local.run(['--require', guard, '-e', `const assert = require('node:assert/strict');
        assert.equal(require('./own.cjs'), 42);
        assert.throws(() => require('typescript'), /outside its installation/);
        assert.throws(() => require('node:fs').readFileSync(${JSON.stringify(path.join(__dirname, '../local_packages.cjs'))}), /outside its fixture/);`],
    consumer, { GENSHIN_PACKAGE_CONSUMER_ROOT: consumer });
});
