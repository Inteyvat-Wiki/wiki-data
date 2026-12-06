import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {CatalogueDocument} from '../../src/catalogue_updates/document';
import {compareVersions, versionParts} from '../../src/catalogue_updates/version';
import {planCatalogue} from '../../src/catalogue_updates/planner';
import {applyPlans, readBaseline} from '../../src/catalogue_updates/files';
import {pairRecords} from '../../src/catalogue_updates/source';
import {adapters, manuallyReviewedFiles} from '../../src/catalogue_updates';
import {readMapReferenceConfig} from '../../src/catalogue_updates/map_reference_source';
import {mapCatalogueIssues, requireMapReferenceCaches} from '../../src/catalogue_updates/map_inputs';
import type {CatalogueAdapter, EntryProposal} from '../../src/catalogue_updates/types';

const entry = (value: string, extra: Partial<EntryProposal> = {}): EntryProposal => ({
    path: [], value, comment: '中文名称', version: '7.2', identity: value, matches: [value], ...extra,
});
function adapter(entries: EntryProposal[]): CatalogueAdapter {
    return {category: 'example', file: 'example.js', folders: [], collect: () => ({entries, issues: []})};
}
const source = 'const data = [\n    "old",                         // 旧条目\n];\n\nexport default data;\n';
const records = () => [];

test('every maintained JS file is classified exactly once as an adapter, manual data or the baseline', () => {
    const directory = path.resolve(__dirname, '../../src/data');
    const files = [...adapters.map(row => row.file), ...manuallyReviewedFiles, 'version.js'];
    assert.deepEqual(files.sort(), fs.readdirSync(directory).filter(file => file.endsWith('.js')).sort());
});

test('map preview identifies partial coverage; historical remaps use only a pinned, explicitly configured generation', t => {
    assert.equal(mapCatalogueIssues({}).length, 4);
    assert.throws(() => requireMapReferenceCaches({maps: 'atlas'}), /mapBase.*mapAreaConfigs/);
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-historical-map-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const file = path.join(root, 'config.json'), snapshot = 'a'.repeat(64);
    const caches: Record<string, string> = {maps: 'atlas', mapBase: 'base', mapAreaConfigs: 'areas'};
    const config = {version: 1, query: {snapshot}, resources: {caches}, cache: {root}};
    fs.writeFileSync(file, JSON.stringify(config));
    const reference = readMapReferenceConfig(file);
    assert.equal(reference.snapshotId, snapshot);
    assert.equal(reference.caches.maps, path.join(root, 'atlas'));
    assert.deepEqual(mapCatalogueIssues(reference.caches).map(row => row.source), ['maps/resources/mapCrossScenes']);
    delete caches.mapBase;
    fs.mkdirSync(path.join(root, 'resources'));
    fs.writeFileSync(path.join(root, 'resources/prepared.json'), JSON.stringify({ schema: 1, caches: {mapBase: path.join(root, 'current-base')} }));
    fs.writeFileSync(file, JSON.stringify(config));
    assert.throws(() => readMapReferenceConfig(file), /mapBase/);
    fs.writeFileSync(file, JSON.stringify({...config, query: {}}));
    assert.throws(() => readMapReferenceConfig(file), /pin query.snapshot/);
});

test('versions compare major/minor components, not decimals or lexicographic text', () => {
    assert(compareVersions('7.10', '7.2') > 0);
    assert(compareVersions('8.0', '7.99') > 0);
    assert(compareVersions('1.x', '1.5') < 0);
    for (const value of ['7', '7.2.1', '07.2', '7.x', '', undefined]) assert.equal(versionParts(value), undefined);
});

test('planner appends only strictly newer records and never modifies existing order/comments', () => {
    const plan = planCatalogue(adapter([entry('late', {version: '7.10'}), entry('new'), entry('same', {version: '7.1'}),
        entry('old'), entry('ancient', {version: '1.x'}), entry('unknown', {version: undefined})]), source, '7.1', records);
    assert.deepEqual(plan.additions.map(item => item.value), ['new', 'late']);
    assert(plan.after.includes('    "old",                         // 旧条目\n'));
    const lines = plan.after.split('\n').filter(line => line.includes('//'));
    assert(lines.every(line => line.indexOf('//') === lines[0]!.indexOf('//')));
    assert.equal(plan.existing, 1); assert.equal(plan.notNewer, 2); assert.equal(plan.review.length, 1);
    assert.equal(planCatalogue(adapter(plan.additions), plan.after, '7.1', records).additions.length, 0);
});

test('disabled entries and whole commented sections remain reservations', () => {
    const text = 'const data = {\n    group: {\n        // "disabled": "source-1", // 测试\n    },\n    /* "legacy": { "hidden": "source-2", }, */\n};\nexport default data;';
    const proposals = [entry('source-1', {path: ['group'], key: 'new-name', matches: ['source-1']}),
        entry('source-2', {path: ['group'], key: 'hidden', matches: ['source-2']})];
    const plan = planCatalogue(adapter(proposals), text, '7.1', records);
    assert.equal(plan.additions.length, 0); assert.equal(plan.after, text);
});

test('a manually renamed source is retained but a different source sharing its key is reported', () => {
    const text = 'const data = { group: { "manual": 123 } }; export default data;';
    const plan = planCatalogue(adapter([entry('unused', {path: ['group'], key: 'renamed', value: 123, matches: [123]}),
        entry('other', {path: ['group'], key: 'manual', value: 124, matches: ['manual', 124]})]), text, '7.1', records);
    assert.equal(plan.additions.length, 0); assert.equal(plan.existing, 1); assert.equal(plan.review.length, 1);
});

test('new identity collisions are reported for both entries rather than selecting the first', () => {
    const plan = planCatalogue(adapter([entry('same', {identity: 'one'}), entry('same', {identity: 'two'})]), source, '7.1', records);
    assert.equal(plan.additions.length, 0); assert.equal(plan.review.length, 2);
});

test('query verification rejects mismatched new entries and is skipped for old or maintained entries', () => {
    const checked: string[] = [];
    const plan = planCatalogue(adapter([entry('old'), entry('earlier', {version: '7.0'}), entry('new')]), source, '7.1', records,
        [], candidate => {checked.push(candidate.identity); return '查询身份不符';});
    assert.deepEqual(checked, ['new']); assert.equal(plan.additions.length, 0); assert.equal(plan.review.length, 1);
    assert.equal(plan.after, source);
    assert.throws(() => planCatalogue(adapter([entry('new')]), source, '7.1', records, [], () => {throw new Error('query failed');}), /query failed/);
});

test('numeric source IDs are scoped to their outfit type, including nested and commented entries', () => {
    const text = 'const data = {character: {"dress": 123}, weapon: { group: {"blade": 456},\n// "disabled": 789,\n}, glider: {}}; export default data;';
    const plan = planCatalogue(adapter([
        entry('new', {path: ['weapon'], key: 'new-blade', value: 123, matches: [123]}),
        entry('grouped', {path: ['weapon'], key: 'renamed', value: 456, matches: [456]}),
        entry('disabled', {path: ['weapon'], key: 'renamed-disabled', value: 789, matches: [789]}),
    ]), text, '7.1', records);
    assert.equal(plan.additions.length, 1); assert.equal(plan.existing, 2);
    assert(plan.after.includes('"new-blade": 123'));
});

test('container footers and historical subregions keep their intended boundaries', () => {
    const text = 'const data = {\n    group: {\n        // #region group\n        "old": "source-1", // 旧\n        // #endregion group\n    },\n    places: [\n        // #region places:old\n        "old-place", // 旧\n        // #endregion places:old\n    ],\n};\nexport default data;';
    const after = new CatalogueDocument(text, 'example.js').append([
        entry('source-2', {path: ['group'], key: 'new'}), entry('new-place', {path: ['places']}),
    ]);
    assert(after.indexOf('"new":') < after.indexOf('// #endregion group'));
    assert(after.indexOf('"new-place"') > after.indexOf('// #endregion places:old'));
});

test('missing trailing commas are repaired without shifting old inline comments', () => {
    const text = source.replace('"old",', '"old" ');
    const after = new CatalogueDocument(text, 'example.js').append([entry('new')]);
    assert.equal(after.split('\n')[1], source.split('\n')[1]);
});

test('comment alignment can be inferred from disabled entries and nested groups', () => {
    for (const text of [
        'const data = [\n    // "disabled",                 // 旧名称\n]; export default data;',
        'const data = [\n    [\n        "nested",                  // 旧名称\n    ],\n]; export default data;',
    ]) {
        const after = new CatalogueDocument(text, 'example.js').append([entry('new')]);
        const oldLine = text.split('\n').find(line => line.includes('旧名称'))!;
        const newLine = after.split('\n').find(line => line.includes('"new"'))!;
        assert.equal(newLine.indexOf('//'), oldLine.lastIndexOf('//'));
    }
});

test('CRLF, BOM, disabled additions and idempotence are preserved', () => {
    const text = '\uFEFF' + source.replaceAll('\n', '\r\n');
    const a = adapter([entry('test_item', {disabledReason: '测试', comment: '名称\n不能注入新行'})]);
    const first = planCatalogue(a, text, '7.1', records);
    assert(first.after.startsWith('\uFEFF')); assert(!/(?<!\r)\n/.test(first.after));
    assert(first.after.includes('// "test_item",')); assert(first.after.includes('名称 不能注入新行'));
    assert.deepEqual(new CatalogueDocument(first.after, 'example.js').value, ['old']);
    assert.equal(planCatalogue(a, first.after, '7.1', records).after, first.after);
});

test('inline and empty containers become valid multiline additions without replacing other text', () => {
    for (const text of ['const data = []; export default data;', 'const data = ["old"]; export default data;']) {
        const after = new CatalogueDocument(text, 'example.js').append([entry('new')]);
        assert.equal((new CatalogueDocument(after, 'example.js').value as string[]).at(-1), 'new');
    }
});

test('catalogue parsing rejects code, malformed syntax and duplicate properties', () => {
    for (const text of ['const data = [run()]; export default data;', 'const data = ["a" "b"]; export default data;',
        'const data = {a: 1, a: 2}; export default data;', 'const data = {...other}; export default data;'])
        assert.throws(() => new CatalogueDocument(text, 'example.js'));
});

test('bilingual records join by public filename, not translated name or array order', () => {
    const en = new Map([['first', {name: 'First', id: 1, version: '7.2'}], ['second', {name: 'Second', id: 2, version: '7.2'}]]);
    const zh = new Map([['second', {name: '二', id: 2, version: '7.2'}], ['first', {name: '一', id: 1, version: '7.2'}]]);
    assert.deepEqual(pairRecords('characters', en, zh).map(item => item.chinese.name), ['一', '二']);
    assert.throws(() => pairRecords('characters', en, new Map([['first', {name: '一', id: 2}]])), /mismatch/);
    const issues: {source: string; reason: string}[] = [];
    assert.equal(pairRecords('characters', en, new Map([['first', zh.get('first')!]]), issue => issues.push(issue)).length, 1);
    assert.equal(issues.length, 1); assert(issues[0]!.reason.includes('简体中文'));
});

test('apply is explicit, preserves baseline, detects concurrent edits and rejects symlinks', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-catalogue-update-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const baseline = 'const version = "7.1"; export default version;';
    fs.writeFileSync(path.join(root, 'version.js'), baseline);
    fs.writeFileSync(path.join(root, 'example.js'), source);
    const plan = planCatalogue(adapter([entry('new')]), source, readBaseline(root), records);
    assert.equal(fs.readFileSync(path.join(root, 'example.js'), 'utf8'), source);
    fs.appendFileSync(path.join(root, 'example.js'), '// concurrent');
    assert.throws(() => applyPlans(root, [plan], baseline), /changed/);
    fs.writeFileSync(path.join(root, 'example.js'), source);
    assert.deepEqual(applyPlans(root, [plan], baseline), ['example.js']);
    assert.equal(fs.readFileSync(path.join(root, 'version.js'), 'utf8'), baseline);
    assert.deepEqual(fs.readdirSync(root).sort(), ['example.js', 'version.js']);
    fs.unlinkSync(path.join(root, 'example.js'));
    fs.symlinkSync(root, path.join(root, 'example.js'), process.platform === 'win32' ? 'junction' : 'dir');
    assert.throws(() => applyPlans(root, [plan], baseline), /regular file/);
});

test('all 18 real catalogue formats support append/apply/idempotence on isolated copies', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-catalogue-copies-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const baseline = 'const version = "7.1"; export default version;';
    fs.writeFileSync(path.join(root, 'version.js'), baseline);
    const paths: Record<string, string[]> = {materials: ['forge'], living_beings: ['enemy'], geographies: ['viewpoint'],
        tasks: ['world_quests'], chapters: ['world_quests'], serenitea: ['furniture'], tcg: ['card'],
        miliastra: ['costume'], misc: ['achievement'], outfits: ['weapon'], maps: ['scenes', 'teyvat', 'places']};
    const cases = adapters.map(original => {
        const file = path.resolve(__dirname, '../../src/data', original.file);
        const before = fs.readFileSync(file, 'utf8');
        fs.copyFileSync(file, path.join(root, original.file));
        const document = new CatalogueDocument(before, original.file), target = paths[original.category] ?? [];
        const scope = document.scope(target).value;
        const proposal = entry('__catalogue_fixture', {path: target,
            ...(Array.isArray(scope) ? {} : {key: '__catalogue_fixture'}),
            value: original.category === 'chapters' ? ['__catalogue_fixture'] : original.category === 'outfits' ? 999999999 : '__catalogue_fixture',
            comment: '目录更新测试条目，仅用于临时副本'});
        const current = {...original, collect: () => ({entries: [proposal], issues: []})};
        return {current, plan: planCatalogue(current, before, '7.1', records)};
    });
    assert.equal(cases.length, 18);
    assert.equal(applyPlans(root, cases.map(item => item.plan), baseline).length, 18);
    for (const {current, plan} of cases) {
        const after = fs.readFileSync(path.join(root, current.file), 'utf8');
        assert.equal(after, plan.after); assert.equal(plan.additions.length, 1);
        assert.equal(planCatalogue(current, after, '7.1', records).after, after, current.file);
        assert.equal(fs.readFileSync(path.resolve(__dirname, '../../src/data', current.file), 'utf8'), plan.before);
    }
    assert.equal(fs.readFileSync(path.join(root, 'version.js'), 'utf8'), baseline);
    assert.equal(fs.readdirSync(root).length, 19);
});
