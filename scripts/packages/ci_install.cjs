'use strict';
// Only for a fresh CI checkout. Reuse the regular tarball integrity checks
// and loopback registry without resolving a new third-party dependency graph.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const local = require('../local_packages.cjs');

const sourceDirs = {
    [local.NAMES.provider]: 'genshin-data-scripts',
    [local.NAMES.db]: 'genshin-db',
    [local.NAMES.contracts]: 'wiki-contracts',
    [local.NAMES.tools]: 'resource-tools',
};
function packageName(key) {
    return key.match(/(?:^|\/)node_modules\/(@inteyvat-wiki\/[^/]+)$/)?.[1];
}
const npmBin = bin => Object.fromEntries(Object.entries(bin || {}).map(([name, file]) => [name, file.replace(/^\.\//, '')]));
function bindArchives(lock, packages) {
    const result = local.portableLock(lock, local.PUBLIC_REGISTRY);
    for (const [key, entry] of Object.entries(result.packages)) {
        const name = packageName(key);
        if (!name) continue;
        const item = packages.find(p => p.name === name);
        assert(item, 'No CI archive for ' + name);
        assert.equal(entry.version, item.metadata.version, 'Update the locked version of ' + name);
        for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies', 'peerDependenciesMeta', 'engines', 'os', 'cpu', 'libc'])
            assert.deepEqual(entry[field] ?? {}, item.metadata[field] ?? {}, name + ': package ' + field + ' differs from the lock; refresh the consumer lock');
        assert.deepEqual(npmBin(entry.bin), npmBin(item.metadata.bin), name + ': package bin differs from the lock; refresh the consumer lock');
        entry.integrity = item.integrity;
    }
    local.assertArchiveLock(result, packages);
    return result;
}
async function install(consumer, sourcesRoot) {
    assert(consumer && sourcesRoot, 'Usage: node scripts/packages/ci_install.cjs CONSUMER SOURCES_ROOT');
    assert(!fs.existsSync(path.join(consumer, 'node_modules')), 'CI installer requires a clean checkout without node_modules');
    const file = path.join(consumer, 'package-lock.json'), original = fs.readFileSync(file);
    const lock = local.readJSON(file);
    const names = [...new Set(Object.keys(lock.packages).map(packageName).filter(Boolean))];
    assert(names.length && names.every(name => Object.hasOwn(sourceDirs, name)), 'Expected known unpublished internal dependencies');
    const sources = Object.fromEntries(names.map(name => [name, path.resolve(sourcesRoot, sourceDirs[name])]));
    const temp = fs.realpathSync(os.tmpdir());
    const work = fs.mkdtempSync(path.join(temp, 'inteyvat-ci-'));
    try {
        const packages = await local.packPackages(local.repositories({sources}, consumer, names), work);
        const bound = bindArchives(lock, packages);
        const registry = await local.startRegistry(packages);
        try {
            local.writeJSON(file, bound);
            await local.npmInstall(consumer, registry, work, {ci: true});
            local.assertInstalled(consumer);
            assert.deepEqual(local.readJSON(file), bound, 'npm ci modified the temporary lock');
        } finally {
            try { fs.writeFileSync(file, original); }
            finally { await registry.close(); }
        }
    } finally {
        assert.equal(fs.realpathSync(work), work, 'Unexpected CI temporary path');
        fs.rmSync(work, {recursive: true, force: true});
    }
}
module.exports = {bindArchives, packageName};
if (require.main === module) install(...process.argv.slice(2)).catch(error => { console.error(error); process.exitCode = 1; });
