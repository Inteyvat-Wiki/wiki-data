'use strict';
// Explicit opt-in integration against a built Wiki server, isolated to a fresh local directory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const {spawn, spawnSync} = require('node:child_process');
const {once} = require('node:events');
const {randomBytes} = require('node:crypto');
const {setTimeout: delay} = require('node:timers/promises');
const {writeUploadFixture} = require('../tests/fixtures/upload_fixture.cjs');
const {buildManifest, uploadPlan, validateDataset} = require('../deployment/upload_data.cjs');

async function main() {
    if (![4, 6].includes(process.argv.length) || process.argv[2] !== '--server-entry'
        || process.argv.length === 6 && process.argv[4] !== '--data')
        throw new Error('Usage: npm run check:upload:integration -- --server-entry <Wiki/.output/server/index.mjs> [--data <complete-export>]');
    const entry = path.resolve(process.argv[3]);
    if (!fs.statSync(entry).isFile()) throw new Error('Built server entry does not exist');
    const realData = process.argv[5] && path.resolve(process.argv[5]);
    if (realData) validateDataset(realData);
    const runRoot = realData ? path.resolve(__dirname, '../../tmp') : os.tmpdir();
    fs.mkdirSync(runRoot, {recursive: true});
    const temp = fs.mkdtempSync(path.join(runRoot, 'wiki-upload-integration-'));
    let phase = 'startup', passed = false;
    function progress(next) { phase = next; if (realData) console.log(`${new Date().toISOString()} ${phase}`); }
    let child, exit;
    try {
        const fixture = realData ? {root: realData} : writeUploadFixture(path.join(temp, 'export'));
        const base = path.join(temp, 'server-data'); // First publication must work without a legacy data directory.
        const token = randomBytes(32).toString('hex');
        const probe = net.createServer(); probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
        const port = probe.address().port;
        await new Promise(resolve => probe.close(resolve));
        const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^(WIKI_|NITRO_|NUXT_)/i.test(key)));
        child = spawn(process.execPath, [entry], {cwd: path.dirname(entry), windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'], env: {
            ...env, NODE_ENV: 'production', NITRO_HOST: '127.0.0.1', NITRO_PORT: String(port),
            WIKI_DATA_ROOT: base, WIKI_UPLOAD_TOKEN: token,
            UV_THREADPOOL_SIZE: '32',
            WIKI_UPLOAD_EXTEND_NODE_TIMEOUT: '1',
        }});
        // Drain without printing server output, which can contain deployment-specific configuration.
        child.stdout.resume(); child.stderr.resume();
        exit = once(child, 'exit');
        let startError; child.on('error', error => { startError = error; });
        const origin = `http://127.0.0.1:${port}`, url = `${origin}/api/admin/data`;
        const headers = {Authorization: `Bearer ${token}`};
        const get = (route, options = {}) => fetch(`${origin}${route}`, {...options, redirect: 'error', signal: AbortSignal.timeout(5000)});
        let ready = false;
        for (let attempt = 0; attempt < 200; attempt++) {
            if (startError || child.exitCode !== null) throw new Error('Built Wiki server could not start');
            try { if ((await get('/api/admin/data')).status === 401) { ready = true; break; } } catch { /* startup */ }
            await delay(100);
        }
        assert(ready, 'Built server did not become ready');
        assert.equal(fs.existsSync(`${base}.publish`), false, 'Unauthenticated requests must not create a store');
        assert.equal((await (await get('/api/admin/data', {headers})).json()).releaseId, null);
        progress('validating-export');
        validateDataset(fixture.root);
        const first = await buildManifest(fixture.root);
        const options = {url, timeoutMs: realData ? 1800000 : 30000};
        progress('first-publication');
        assert.equal((await uploadPlan(first, options, {WIKI_UPLOAD_TOKEN: token})).releaseId, first.releaseId);
        progress('verifying-first-publication');
        assert.equal(fs.existsSync(base), false, 'Publishing must not mutate the exporter/legacy directory');
        const firstMenu = await get('/api/menu');
        assert.equal(firstMenu.headers.get('x-inteyvat-data-release'), first.releaseId, 'Content API must identify its pinned release');
        assert.deepEqual(await firstMenu.json(), JSON.parse(fs.readFileSync(path.join(fixture.root, 'common/menu.json'))));
        assert.equal((await get('/api/map/task_dependencies')).status, 200);
        const imagePath = first.manifest.files.find(file => file.path.startsWith('images/'))?.path;
        assert(imagePath, 'The integration dataset must contain a real image');
        const image = await get('/' + imagePath); assert.equal(image.status, 200);
        assert.deepEqual(Buffer.from(await image.arrayBuffer()), fs.readFileSync(path.join(fixture.root, imagePath)));
        const config = path.join(temp, 'pipeline.json');
        fs.writeFileSync(config, JSON.stringify({version: 1, output: {data: fixture.root}, upload: {url}}));
        progress('repeated-cli-publication');
        const cli = spawnSync(process.execPath, [path.join(__dirname, '../pipeline.cjs'), 'upload', '--apply', '--config', config], {
            cwd: temp, windowsHide: true, encoding: 'utf8', timeout: realData ? 1800000 : 30000, maxBuffer: 1024 * 1024,
            env: {...env, WIKI_UPLOAD_TOKEN: token},
        });
        assert.equal(cli.status, 0, 'The configured upload CLI must also publish successfully');
        assert.equal(JSON.parse(cli.stdout).releaseId, first.releaseId, 'Identical publications are safe');
        if (realData) {
            passed = true;
            console.log(JSON.stringify({scope: 'complete-export-local-upload', releaseId: first.releaseId,
                files: first.manifest.files.length, bytes: first.manifest.totalBytes, firstPublication: true,
                repeatedPublication: true, sourceUnchanged: true, remotePublished: false}));
            return; // Never modify a real input to fabricate another release.
        }
        fs.copyFileSync(path.join(fixture.root, 'images/test.png'), path.join(fixture.root, 'images/next.png'));
        fixture.write('common/menu.json', {character: {icon: '/images/next.png'}, weapon: {icon: '/images/next.png'}, artifact: {icon: '/images/next.png'}});
        const next = await buildManifest(fixture.root);
        assert.notEqual(next.releaseId, first.releaseId);
        await uploadPlan(next, options, {WIKI_UPLOAD_TOKEN: token});
        const nextMenu = await get('/api/menu');
        assert.equal(nextMenu.headers.get('x-inteyvat-data-release'), next.releaseId, 'The next response must identify the new release');
        assert.equal((await nextMenu.json()).character.icon, '/images/next.png');
        assert.equal((await get('/images/next.png')).status, 200);
        assert(fs.existsSync(path.join(`${base}.publish`, 'releases', first.releaseId)), 'Old release is retained');
        assert.equal((await (await get('/api/admin/data', {headers})).json()).releaseId, next.releaseId);
        console.log('Built-server upload integration passed: first publication, auth, JSON/images/maps, configured CLI repeat and next release. Synthetic data only.');
    } finally {
        if (child && child.exitCode === null) { child.kill(); await exit; }
        assert.equal(path.dirname(temp), runRoot);
        if (realData) {
            fs.writeFileSync(path.join(temp, 'integration.json'), JSON.stringify({scope: 'complete-export-local-upload',
                source: realData, phase, passed, finishedAt: new Date().toISOString()}, null, 2) + '\n');
            console.log(`Local deployment evidence retained at ${temp}`);
        } else fs.rmSync(temp, {recursive: true, force: true});
    }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
