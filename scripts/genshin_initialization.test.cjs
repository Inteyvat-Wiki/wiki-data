const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
test('all generators can be imported before the public initialization boundary', () => {
    const categories = ['character', 'outfit', 'weapon', 'artifact', 'material', 'living_being', 'geography',
        'book', 'readable', 'map', 'map_task_dependencies', 'chapter_groups', 'task', 'npc', 'quest_item',
        'serenitea', 'tcg', 'miliastra', 'misc', 'menu'];
    execFileSync(process.execPath, ['--import', 'tsx', '-e', `
        const assert = require('node:assert/strict');
        for (const category of ${JSON.stringify(categories)}) require('./src/' + category + '.ts');
        assert.equal(require('./src/utils/genshin.ts').genshin_source_info(), undefined);
    `], {cwd: root, encoding: 'utf8'});
});

function check(body, environment = {}) {
    const script = `const assert=require('node:assert/strict');
        const entry=require.resolve('@inteyvat-wiki/genshin-db'); require(entry);
        let prepared=0, opened=0, created=0, legacy=0, preparedOptions;
        const snapshot={snapshotId:'a'.repeat(64),catalog:()=>moduleApi.wiki_source_folders.flatMap(folder=>
            (folder==='interactions'?['Shared']:['ChineseSimplified','English']).map(language=>({folder,language,count:1})))};
        const stable={characters:()=>({name:'snapshot'}),setOptions:()=>{}};
        require.cache[entry].exports={Language:{English:'English'},
            prepare:async options=>{prepared++;preparedOptions=options;return snapshot},openSnapshot:()=>{opened++;return snapshot},
            createClient:()=>{created++;return stable},useProvider:()=>{legacy++},characters:()=>({name:'legacy'})};
        const moduleApi=require('./src/utils/genshin.ts');
        (async()=>{${body}})().catch(error=>{console.error(error);process.exitCode=1});`;
    execFileSync(process.execPath, ['--import', 'tsx', '-e', script], { cwd: root, encoding: 'utf8', env: {
        ...process.env, WIKI_DATA_BACKEND: '', WIKI_DATA_PREPARE: '', WIKI_DATA_SNAPSHOT: '', ...environment,
    } });
}
test('normal startup prepares once, rejects early queries and pins a separate client', () => check(`
    assert.throws(()=>moduleApi.default.characters('test'),/Initialize/);
    const [a,b]=await Promise.all([moduleApi.initialize_genshin(),moduleApi.initialize_genshin()]);
    assert.deepEqual(a,b);assert.equal(prepared,1);assert.equal(opened,0);assert.equal(created,1);
    assert.equal(moduleApi.default.characters('test').name,'snapshot');
`));
test('explicit pinned snapshots open without extraction', () => check(`
    await moduleApi.initialize_genshin();assert.equal(prepared,0);assert.equal(opened,1);
`, { WIKI_DATA_SNAPSHOT: 'a'.repeat(64) }));
test('snapshot-only checks never trigger extraction even when preparation is configured', () => check(`
    await moduleApi.initialize_genshin({folders:['maps'],snapshotOnly:true});
    assert.equal(prepared,0);assert.equal(opened,1);
`, { WIKI_DATA_PREPARE: '1' }));
test('incomplete snapshots fail without silent legacy fallback', () => check(`
    snapshot.catalog=()=>[];
    await assert.rejects(moduleApi.initialize_genshin(),/Incomplete Wiki snapshot/);
    assert.equal(created,0);assert.equal(legacy,0);
`, { WIKI_DATA_PREPARE: '0' }));
test('legacy comparison is explicit and invalid backend names are rejected', () => {
    check(`await moduleApi.initialize_genshin();assert.equal(legacy,1);assert.equal(prepared,0);
        assert.equal(moduleApi.default.characters('test').name,'legacy');`, { WIKI_DATA_BACKEND: 'legacy' });
    execFileSync(process.execPath, ['--import', 'tsx', '-e', `require('node:assert/strict').throws(
        ()=>require('./src/utils/genshin.ts'), /Unknown WIKI_DATA_BACKEND/);`], {
        cwd: root, env: {...process.env, WIKI_DATA_BACKEND: 'typo'},
    });
});

test('a map-only client validates only its requested folders and cannot silently expand', () => check(`
    snapshot.catalog=()=>['English','ChineseSimplified'].map(language=>({language,folder:'maps',count:1}));
    await moduleApi.initialize_genshin({folders:['maps']});
    assert.equal(created,1);
    await assert.rejects(moduleApi.initialize_genshin(),/smaller selection/);
    await assert.rejects(moduleApi.initialize_genshin({folders:['unregistered']}),/Invalid/);
`));

test('resolved resource inputs and history configuration reach the public preparation API', () => check(`
    await moduleApi.initialize_genshin();
    assert.equal(preparedOptions.sourceRoot, ${JSON.stringify(path.resolve(root, 'synthetic-source'))});
    assert.equal(preparedOptions.luaRoot, ${JSON.stringify(path.resolve(root, 'synthetic-lua'))});
    assert.equal(preparedOptions.resourceCaches.mapBase, ${JSON.stringify(path.resolve(root, 'synthetic-base.json'))});
    assert.deepEqual(preparedOptions.historyRefs, ['refs/tags/1.0', 'HEAD']);
`, {GENSHIN_DATA_SOURCE: 'synthetic-source', GENSHIN_LUA_PATH: 'synthetic-lua', MAP_BASE_RESOURCE_CACHE: 'synthetic-base.json',
    GENSHIN_HISTORY_REFS: 'refs/tags/1.0,HEAD'}));
