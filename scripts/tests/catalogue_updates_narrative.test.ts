import test from 'node:test';
import assert from 'node:assert/strict';
import readables from '../../src/catalogue_updates/categories/readables';
import questItems from '../../src/catalogue_updates/categories/quest_items';
import npcs from '../../src/catalogue_updates/categories/npcs';
import tasks from '../../src/catalogue_updates/categories/tasks';
import chapters from '../../src/catalogue_updates/categories/chapters';
import maps from '../../src/catalogue_updates/categories/maps';
import { map_place_regions } from '../../src/catalogue_updates/categories/map_place_regions';
import { planCatalogue } from '../../src/catalogue_updates/planner';
import { Language, MatchType, type QueryFunction, type QueryOptions } from '@inteyvat-wiki/genshin-db';
import { pairRecords, readLanguage } from '../../src/catalogue_updates/source';
import type {
    AdapterContext, BilingualRecord, CatalogueAdapter, DirectoryValue, SourceFolder, SourceRecord,
} from '../../src/catalogue_updates/types';

function pair(fields: Partial<SourceRecord> = {}, chinese: Partial<SourceRecord> = {}): BilingualRecord {
    const english: SourceRecord = { id: 901, name: "Traveler's New Story", version: '7.2',
        ...(typeof fields.alias === 'string' && fields.alias.startsWith('Document ') ? {documentKind: 'standalone'} : {}),
        ...fields };
    return { english, chinese: { ...english, name: '旅人的新故事', ...chinese },
        identity: String(english.alias || english.id) };
}

test('readable insertion skips only source-confirmed weapon, artifact and book documents', () => {
    const records = [
        pair({id: 901, alias: 'Document 901', documentKind: 'weapon'}),
        pair({id: 902, alias: 'Document 902', documentKind: 'artifact'}),
        pair({id: 903, alias: 'Document 903', documentKind: 'book'}),
        pair({id: 904, alias: 'Document 904', name: 'The Hunter’s Notebook'}),
        pair({id: 905, alias: 'Document 905', documentKind: undefined}),
        pair({id: 906, alias: 'Document 906', documentKind: 'book'}, {documentKind: 'standalone'}),
        pair({id: 907, alias: 'Document 907', documentKind: 'new_kind'}),
    ];
    const result = readables.collect(context({}, {documents: projected('documents', records)}));
    assert.deepEqual(result.entries.map(entry => entry.value), ['Document 904']);
    assert.deepEqual(result.issues.map(issue => issue.source), ['documents/Document 905', 'documents/Document 906', 'documents/Document 907']);
    const unaffected = questItems.collect(context({}, {questitems: [pair({id: 903, alias: 'QuestItem 903'})]}));
    assert.deepEqual(unaffected.entries.map(entry => entry.value), ['QuestItem 903']);
});

function context(directory: DirectoryValue = {}, records: Partial<Record<SourceFolder, BilingualRecord[]>> = {},
    disabled: (string | number)[] = []): AdapterContext {
    const values = new Set<string | number>(disabled);
    function visit(value: DirectoryValue): void {
        if (typeof value !== 'object') { values.add(value); return; }
        if (Array.isArray(value)) { value.forEach(visit); return; }
        for (const [key, child] of Object.entries(value)) { values.add(key); visit(child); }
    }
    visit(directory);
    return { directory, records: folder => records[folder] || [], contains: value => values.has(value) };
}

function taskDirectory(): DirectoryValue {
    return { archon_quests: {}, story_quests: {}, hangout_quests: {}, event_quests: {}, world_quests: {}, commission_quests: {} };
}
function chapterDirectory(): DirectoryValue {
    return { archon_quests: {}, story_quests: {}, hangout_quests: {}, event_quests: {}, world_quests: {} };
}
function mapDirectory(areas: string[] = []): DirectoryValue {
    return { schema: 1, scenes: { teyvat: { source: 'scene-3', title: { en: 'Teyvat', zh_hans: '提瓦特' },
        boundary: 'resource-boundary-original', maskGroups: { original: ['resource-atlas-original'] },
        places: [], labels: [], areas } } };
}
function mapRecord(id = 'point-3-901', kind = 'point', data: Record<string, unknown> = {}): BilingualRecord {
    return pair({ id, kind, description: 'An original description.', relations: [],
        data: { scene_id: 3, position: { x: 10, z: 20 }, ...data } }, { description: '原始描述。' });
}
function area(id: number, level: 'LEVEL_1' | 'LEVEL_2' = 'LEVEL_1', parent?: number): BilingualRecord {
    const record = mapRecord(`world-area-${id}`, 'world_area',
        { area_id: id, level, area_1_id: parent ?? id, ...(parent === undefined ? {} : { area_2_id: id }) });
    const links = parent === undefined ? [] : [{ category: 'maps', role: 'parent_area', id: `world-area-${parent}` }];
    record.english.relations = links;
    record.chinese.relations = structuredClone(links);
    return record;
}

/** Exercise the public query projection without preparing source data or writing an index cache. */
function projected(folder: SourceFolder, records: readonly BilingualRecord[]): BilingualRecord[] {
    const query = ((name: string, options?: QueryOptions) => {
        assert.equal(name, 'names');
        assert.equal(options?.dumpResult, true);
        assert.equal(options?.matchCategories, true);
        assert.equal(options?.verboseCategories, true);
        assert.equal(options?.matchNames, false);
        const language = options?.resultLanguage;
        assert(language === Language.English || language === Language.ChineseSimplified);
        return { query: 'names', folder, match: 'names', matchfolder: folder,
            matchtype: MatchType.Categories, options: options || {},
            filename: records.map(record => record.identity),
            result: records.map(record => {
                const value = language === Language.English ? record.english : record.chinese;
                return {...value, version: '9.0', introducedVersion: value.version ?? null, updatedVersion: '8.0'};
            }) };
    }) as QueryFunction<unknown>;
    return pairRecords(folder, readLanguage(query, 'English'), readLanguage(query, 'ChineseSimplified'));
}

const aliased: Array<[CatalogueAdapter, SourceFolder, string]> = [
    [readables, 'documents', 'Document'], [questItems, 'questitems', 'QuestItem'], [npcs, 'npcs', 'NPC'],
];
for (const [adapter, folder, prefix] of aliased) {
    test(`${adapter.category}: preserves exact query alias, English key and Chinese comment`, () => {
        const source = pair({ alias: `${prefix} 901`, name: 'Café: A New Story!' });
        const result = adapter.collect(context({}, { [folder]: [source] }));
        assert.deepEqual(result.issues, []);
        assert.equal(result.entries.length, 1);
        const entry = result.entries[0];
        assert.equal(entry.key, 'cafe_a_new_story');
        assert.equal(entry.value, `${prefix} 901`);
        assert.equal(entry.comment, source.chinese.name);
        assert.equal(entry.version, '7.2');
        assert.equal(entry.identity, source.identity);
        assert.deepEqual(entry.path, []);
        assert(entry.matches.includes(`${prefix} 901`));
        assert.deepEqual(adapter.folders, [folder]);
        assert.equal(adapter.file, `${adapter.category}.js`);
    });

    test(`${adapter.category}: commented aliases remain disabled and hand-made groups stay intact`, () => {
        const source = pair({ alias: `${prefix} 901` });
        const directory = { manual_group: { old_key: `${prefix} 900` } };
        const original = structuredClone(directory);
        assert.deepEqual(adapter.collect(context(directory, { [folder]: [source] }, [`${prefix} 901`])), { entries: [], issues: [] });
        const added = adapter.collect(context(directory, { [folder]: [source] }));
        assert.deepEqual(added.entries[0].path, []);
        assert.deepEqual(directory, original);
    });

    test(`${adapter.category}: does not invent missing or mismatched query aliases`, () => {
        for (const source of [pair(), pair({ alias: `${prefix} 902` }), pair({ alias: [`${prefix} 901`] }),
            pair({ alias: `${prefix} 901` }, { alias: `${prefix} 902` }), pair({ alias: `${prefix} 901` }, { id: 902 })]) {
            const result = adapter.collect(context({}, { [folder]: [source] }));
            assert.equal(result.entries.length, 0);
            assert.match(result.issues[0].reason, /别名/);
            assert.equal(result.issues[0].version, '7.2');
        }
    });
}

test('same-name new source IDs remain collision candidates, without synthesized suffixes', () => {
    const first = pair({ alias: 'Document 901' });
    const second = pair({ id: 902, alias: 'Document 902' });
    const result = readables.collect(context({ travelers_new_story: 'Document 900' }, { documents: [first, second] }));
    assert.equal(result.entries.length, 2);
    assert.equal(result.entries[0].key, 'travelers_new_story');
    assert.equal(result.entries[1].key, 'travelers_new_story');
    assert(!result.entries[0].matches.includes('travelers_new_story'));
});

test('names and versions insufficient for safe insertion produce versioned issues', () => {
    for (const source of [pair({ alias: 'NPC 901', name: '' }), pair({ alias: 'NPC 901', name: '???' }),
        pair({ alias: 'NPC 901', name: '{NICKNAME}' }), pair({ alias: 'NPC 901' }, { name: '' }),
        pair({ alias: 'NPC 901', version: '7.2' }, { version: '7.1' })]) {
        const result = npcs.collect(context({}, { npcs: [source] }));
        assert.equal(result.entries.length, 0);
        assert.equal(result.issues.length, 1);
        assert.equal(result.issues[0].version, '7.2');
    }
    const missing = npcs.collect(context({}, { npcs: [pair({ alias: 'NPC 901', version: undefined })] }));
    assert.match(missing.issues[0].reason, /缺少版本/);
    assert.equal(missing.issues[0].version, undefined);
});

test('baseline filtering belongs to the planner, and known test records remain commented proposals', () => {
    for (const version of ['1.x', '7.0', '7.1', '7.2']) {
        const result = readables.collect(context({}, { documents: [pair({ alias: 'Document 901', version })] }));
        assert.equal(result.entries[0].version, version);
    }
    const result = questItems.collect(context({}, { questitems: [pair({ alias: 'QuestItem 901', name: '(test) Spare Item' })] }));
    assert.match(result.entries[0].disabledReason!, /测试/);
    const disused = npcs.collect(context({}, { npcs: [pair({ alias: 'NPC 901', isDisuse: true })] }));
    assert.match(disused.entries[0].disabledReason!, /废弃/);
});

test('ordinary task titles containing test or Chinese testing vocabulary remain enabled', () => {
    for (const [name, chineseName] of [['Test of Courage', '试胆大会'], ['The Final Test', '最终的测试'],
        ['A Contest of Wits', '智力竞赛'], ['Stress Test', '压力测试'], ['Test Chamber', '测试你的勇气']]) {
        const record = pair({ alias: 'Quest 901', type: 'WQ', name }, { name: chineseName });
        const result = tasks.collect(context(taskDirectory(), { tasks: [record] }));
        assert.deepEqual(result.issues, []);
        assert.equal(result.entries.length, 1);
        assert.equal(result.entries[0].disabledReason, undefined, name);
    }
});

test('only explicit development markers in either language produce disabled proposals', () => {
    for (const name of ['(test) Placeholder', '[TEST] Placeholder', '（debug） Entry',
        'test_entry', 'debug: Placeholder', 'Test Placeholder', 'Story (test)']) {
        const record = pair({ alias: 'Document 901', name });
        const result = readables.collect(context({}, { documents: [record] }));
        assert.deepEqual(result.issues, []);
        assert.match(result.entries[0].disabledReason!, /测试标记/, name);
    }
    for (const name of ['(test)隐藏任务', '（测试）隐藏任务', '测试物品', '测试用的任务', 'test隐藏任务']) {
        const record = pair({ alias: 'Quest 901', type: 'WQ' }, { name });
        const result = tasks.collect(context(taskDirectory(), { tasks: [record] }));
        assert.deepEqual(result.issues, []);
        assert.match(result.entries[0].disabledReason!, /测试标记/, name);
    }
    const disused = npcs.collect(context({}, { npcs: [pair({ alias: 'NPC 901' }, { isDisuse: true })] }));
    assert.match(disused.entries[0].disabledReason!, /废弃/);
});

test('tasks use explicit AQ/EQ/WQ/IQ mapping and retain full File aliases', () => {
    for (const [type, expected] of [['AQ', 'archon_quests'], ['EQ', 'event_quests'], ['WQ', 'world_quests'], ['IQ', 'commission_quests']]) {
        const source = pair({ alias: 'Quest 901, File 902', type }, { chapter: '源章节' });
        const result = tasks.collect(context(taskDirectory(), { tasks: [source] }));
        assert.deepEqual(result.issues, []);
        assert.deepEqual(result.entries[0].path, [expected]);
        assert.equal(result.entries[0].value, 'Quest 901, File 902');
        assert.equal(result.entries[0].comment, '旅人的新故事 | 源章节');
        assert.deepEqual(result.entries[0].matches, ['Quest 901, File 902']);
    }
});

test('quest file aliases preserve uint64 decimal strings without numeric coercion', () => {
    const alias = 'Quest 901, File 16072349837766113727';
    const result = tasks.collect(context(taskDirectory(), { tasks: [pair({ alias, type: 'WQ' })] }));
    assert.deepEqual(result.issues, []);
    assert.equal(result.entries[0]?.value, alias);
});

test('tasks do not conflate same-ID file variants with a maintained canonical short query', () => {
    const canonical = pair({ alias: 'Quest 901, File 901', type: 'WQ' });
    const variant = pair({ alias: 'Quest 901, File 902', type: 'WQ' });
    const result = tasks.collect(context(taskDirectory(), { tasks: [canonical, variant] }, ['Quest 901']));
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].value, 'Quest 901, File 902');
    const canonicalEntry = tasks.collect(context(taskDirectory(), { tasks: [canonical] })).entries[0];
    assert(canonicalEntry.matches.includes('Quest 901'));
    assert.deepEqual(tasks.collect(context(taskDirectory(), { tasks: [variant] }, ['Quest 901, File 902'])), { entries: [], issues: [] });
});

test('tasks reject unknown/ambiguous types, malformed aliases and absent destinations', () => {
    for (const type of [undefined, '', 'LQ', 'SQ', 'NEW_TYPE', '__proto__']) {
        const result = tasks.collect(context(taskDirectory(), { tasks: [pair({ alias: 'Quest 901', type, version: '7.0' })] }));
        assert.equal(result.entries.length, 0);
        assert.equal(result.issues.length, 1);
        assert.equal(result.issues[0].version, '7.0');
    }
    const mismatch = tasks.collect(context(taskDirectory(), { tasks: [pair({ alias: 'Quest 901', type: 'AQ' }, { type: 'WQ' })] }));
    assert.match(mismatch.issues[0].reason, /一致/);
    for (const alias of ['Quest 901, File unknown', 'Quest 901, File 001', 'Quest 902']) {
        assert.equal(tasks.collect(context(taskDirectory(), { tasks: [pair({ alias, type: 'WQ' })] })).entries.length, 0);
    }
    const absent = tasks.collect(context({}, { tasks: [pair({ alias: 'Quest 901', type: 'AQ' })] }));
    assert.match(absent.issues[0].reason, /目标分类/);
});

test('chapters create a separate single-chapter group using explicit related task types', () => {
    const chapter = pair({ id: 1001, name: 'A New Dawn', taskIds: [901, 902] }, { numberName: '第七章 第一幕' });
    const records = [pair({ alias: 'Quest 901', type: 'AQ' }), pair({ id: 902, alias: 'Quest 902', type: 'AQ' })];
    const directory = { ...chapterDirectory() as Record<string, DirectoryValue>, archon_quests: { previous_manual_group: ['old_chapter'] } };
    const before = structuredClone(directory);
    const result = chapters.collect(context(directory, { chapters: [chapter], tasks: records }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries[0].path, ['archon_quests']);
    assert.equal(result.entries[0].key, 'a_new_dawn');
    assert.deepEqual(result.entries[0].value, ['a_new_dawn']);
    assert.equal(result.entries[0].comment, '第七章 第一幕 | 旅人的新故事');
    assert.deepEqual(directory, before);
    assert.deepEqual(chapters.folders, ['chapters', 'tasks']);
});

test('chapters preserve existing manual source spellings and disabled membership', () => {
    const chapter = pair({ name: 'A New Dawn', type: 'WQ' });
    const directory = { ...chapterDirectory() as Record<string, DirectoryValue>, world_quests: { another_group: ['A New Dawn'] } };
    assert.deepEqual(chapters.collect(context(directory, { chapters: [chapter] })), { entries: [], issues: [] });
    assert.deepEqual(chapters.collect(context(chapterDirectory(), { chapters: [chapter] }, ['a_new_dawn'])), { entries: [], issues: [] });
});

test('chapter duplicate suffixes must be justified by upstream aliases, never generated IDs', () => {
    const first = pair({ name: 'A New Dawn', type: 'AQ', dupealias: 'A New Dawn 0' });
    const second = pair({ id: 902, name: 'A New Dawn', type: 'AQ', dupealias: 'A New Dawn 1' });
    const result = chapters.collect(context(chapterDirectory(), { chapters: [first, second] }, ['a_new_dawn']));
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].key, 'a_new_dawn-1');
    assert.deepEqual(result.entries[0].value, ['a_new_dawn-1']);
    for (const dupealias of ['A New Dawn unknown', 'A Different Name 1']) {
        const failed = chapters.collect(context(chapterDirectory(), { chapters: [pair({ name: 'A New Dawn', type: 'AQ', dupealias })] }));
        assert.equal(failed.entries.length, 0);
        assert.match(failed.issues[0].reason, /别名/);
    }
    const ambiguous = chapters.collect(context(chapterDirectory(), { chapters: [pair({ type: 'AQ' }), pair({ id: 902, type: 'AQ' })] }));
    assert.equal(ambiguous.entries.length, 0);
    assert.equal(ambiguous.issues.length, 2);
});

test('chapters report missing, mixed, unknown or non-chapter task classifications', () => {
    const chapter = pair({ taskIds: [901, 902] });
    for (const records of [[], [pair({ type: 'AQ' })], [pair({ type: 'AQ' }), pair({ id: 902, type: 'WQ' })],
        [pair({ type: 'LQ' }), pair({ id: 902, type: 'LQ' })], [pair({ type: 'IQ' }), pair({ id: 902, type: 'IQ' })]]) {
        const result = chapters.collect(context(chapterDirectory(), { chapters: [chapter], tasks: records }));
        assert.equal(result.entries.length, 0);
        assert.equal(result.issues.length, 1);
        assert.equal(result.issues[0].version, '7.2');
    }
});

test('maps append only explicit lists under an already maintained scene', () => {
    const records = [mapRecord(), mapRecord('viewpoint-901', 'viewpoint'), mapRecord('npc-instance-901', 'npc_instance'),
        mapRecord('map-place-901', 'map_place'), area(901)];
    const directory = mapDirectory(), before = structuredClone(directory);
    const result = maps.collect(context(directory, { maps: records }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => entry.path), [
        ['scenes', 'teyvat', 'places'], ['scenes', 'teyvat', 'places'], ['scenes', 'teyvat', 'places'],
        ['scenes', 'teyvat', 'labels'], ['scenes', 'teyvat', 'areas'],
    ]);
    for (const [index, proposal] of result.entries.entries()) {
        assert.equal(proposal.key, undefined);
        assert.equal(proposal.value, records[index].english.id);
        assert.deepEqual(proposal.matches, [records[index].english.id]);
        assert.equal(proposal.version, '7.2');
    }
    assert.deepEqual(directory, before);
});

test('map places use their source world area and fall back to the scene’s unassigned region', () => {
    const source = `const data = { schema: 1, scenes: { teyvat: { source: "scene-3",
        places: [
            // #region places:world-area-900 坠星山谷
            "point-3-1",                          // 旧条目
            // #endregion places:world-area-900
            // #region places:unassigned 待分区
            // #endregion places:unassigned
        ], labels: [], areas: ["world-area-900", "world-area-901", "world-area-920"]
    } } };\nexport default data;\n`;
    const root = area(900), child = area(901, 'LEVEL_2', 900), withoutRegion = area(920);
    const parentLink = [{category: 'maps', role: 'world_area', id: 'world-area-901'}];
    const byLink = mapRecord('viewpoint-81', 'viewpoint');
    byLink.english.relations = byLink.chinese.relations = parentLink;
    const byField = mapRecord('point-3-82', 'point', {area_id: 900});
    const unmatched = mapRecord('point-3-83', 'point', {area_id: 920});
    const conflict = mapRecord('point-3-84', 'point', {area_id: 900});
    conflict.chinese.data = {...conflict.english.data as object, area_id: 920};
    const unknown = mapRecord('point-3-85');
    const records = () => [root, child, withoutRegion, byLink, byField, unmatched, conflict, unknown];
    const plan = planCatalogue(maps, source, '7.1', records);
    assert.deepEqual(plan.review, []);
    assert.equal(plan.additions.length, 5);
    const [assigned, remainder] = plan.after.split('// #region places:unassigned');
    for (const id of ['viewpoint-81', 'point-3-82']) {
        assert(assigned.includes(`"${id}"`));
        assert(assigned.indexOf(`"${id}"`) < assigned.indexOf('// #endregion places:world-area-900'));
    }
    for (const id of ['point-3-83', 'point-3-84', 'point-3-85']) {
        assert(remainder.includes(`"${id}"`));
        assert(remainder.indexOf(`"${id}"`) < remainder.indexOf('// #endregion places:unassigned'));
    }
    assert(plan.after.includes('"point-3-1",                          // 旧条目'));
    assert.equal(planCatalogue(maps, plan.after, '7.1', records).after, plan.after);
});

test('map region lookup is scene-scoped and never guesses across duplicate roots or conflicting links', () => {
    const root = area(900).english, child = area(901, 'LEVEL_2', 900).english;
    const copy = {...area(910).english, data: {level: 'LEVEL_1', scene_id: 4, area_1_id: 900}};
    const byField = mapRecord('point-3-80', 'point', {area_id: 900}).english;
    const resolve = map_place_regions([root, child, copy]);
    assert.equal(resolve(byField), 'world-area-900');
    assert.equal(resolve({...byField, data: {scene_id: 4, area_id: 900}}), 'world-area-910');
    assert.equal(resolve({...byField, relations: [{category: 'maps', role: 'world_area', id: 'world-area-910'}]}), undefined);
    assert.equal(map_place_regions([root, {...root, id: 'world-area-999'}])(byField), undefined);
});

test('cross-scene entries use the origin list, a maintained destination and bilingual assembled art', () => {
    const directory = mapDirectory() as { scenes: Record<string, DirectoryValue> };
    directory.scenes.chasm = { source: 'scene-6', labels: [], areas: [], places: [], maskGroups: {} };
    const art = { file: 'local.png', sha256: 'a'.repeat(64) };
    const row = mapRecord('cross-scene-entry-9', 'cross_scene_entry', { target_scene_id: 6, icon_key: '1', picture_key: '2',
        icon: art, picture: art, position: { x: 1, y: 2, z: 3 } });
    row.english.relations = row.chinese.relations = ['scene', 'target'].map((role, i) => ({ role, category: 'maps', id: i ? 'scene-6' : 'scene-3' }));
    const collect = (record: BilingualRecord) => maps.collect(context(directory, { maps: [record] }));
    assert.deepEqual(collect(row).entries.map(entry => entry.path), [['scenes', 'teyvat', 'places']]);
    for (const field of ['picture', 'target_scene_id', 'picture_key', 'position']) {
        const invalid = structuredClone(row);
        delete (invalid.chinese.data as Record<string, unknown>)[field];
        assert.equal(collect(invalid).entries.length, 0);
        assert.equal(collect(invalid).issues.length, 1);
    }
    delete directory.scenes.chasm;
    assert.match(collect(row).issues[0].reason, /目标场景/);
});

test('maps do not create scenes, layout or manual mask groups', () => {
    const records = [mapRecord('scene-99', 'scene'), mapRecord('resource-atlas-new', 'resource', { category: 'atlas-image' }),
        mapRecord('resource-boundary-new', 'resource', { category: 'native-boundary' }), mapRecord('unknown-new', 'unknown')];
    const directory = mapDirectory(), before = structuredClone(directory);
    const result = maps.collect(context(directory, { maps: records }));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 4);
    assert(result.issues.every(issue => issue.version === '7.2'));
    assert.deepEqual(directory, before);
});

test('only ungrouped SwitchName rules of active map targets prompt editorial review', () => {
    const directory = mapDirectory(['world-area-900']) as { scenes: Record<string, Record<string, DirectoryValue>> };
    const target = area(900), rule = mapRecord('label-777', 'label', {action: 'SwitchName'});
    target.chinese.relations = target.english.relations = [{role: 'name_rule', category: 'maps', id: 'label-777'}];
    const review = () => maps.collect(context(directory, {maps: [target, rule, mapRecord('label-778', 'label', {action: 'SwitchName'})]}));
    assert.equal(review().entries.length, 0);
    assert.deepEqual(review().issues.map(issue => issue.source), [rule.identity]);
    assert.match(review().issues[0].reason, /renameGroups.*teyvat\/world-area-900/);
    directory.scenes.teyvat.renameGroups = { reviewed: ['label-777'] };
    assert.deepEqual(review().issues, []);
});

test('map scene relationships cannot be guessed from IDs or approximate locations', () => {
    for (const data of [{ scene_id: undefined }, { scene_id: '3' }, { scene_id: 999 }, { scene_id: -1 }]) {
        const result = maps.collect(context(mapDirectory(), { maps: [mapRecord('point-3-901', 'point', data)] }));
        assert.equal(result.entries.length, 0);
        assert.equal(result.issues.length, 1);
    }
    const record = mapRecord();
    record.chinese.data = { scene_id: 4, position: { x: 10, z: 20 } };
    assert.equal(maps.collect(context(mapDirectory(), { maps: [record] })).entries.length, 0);
    const directory = mapDirectory();
    const scenes = (directory as Record<string, DirectoryValue>).scenes as Record<string, DirectoryValue>;
    scenes.duplicate = structuredClone(scenes.teyvat);
    assert.match(maps.collect(context(directory, { maps: [mapRecord()] })).issues[0].reason, /唯一/);
});

test('map explicit scene relations must agree with scene_id and both languages', () => {
    const valid = mapRecord();
    valid.english.relations = [{ category: 'maps', role: 'scene', id: 'scene-3' }];
    valid.chinese.relations = structuredClone(valid.english.relations);
    assert.equal(maps.collect(context(mapDirectory(), { maps: [valid] })).entries.length, 1);
    for (const links of [[{ category: 'maps', role: 'scene', id: 'scene-4' }],
        [{ category: 'other', role: 'scene', id: 'scene-3' }],
        [{ category: 'maps', role: 'scene', id: 'scene-3' }, { category: 'maps', role: 'scene', id: 'scene-3' }]]) {
        const record = mapRecord(); record.english.relations = links; record.chinese.relations = structuredClone(links);
        assert.match(maps.collect(context(mapDirectory(), { maps: [record] })).issues[0].reason, /scene/);
    }
    const mismatched = structuredClone(valid); mismatched.chinese.relations = [];
    assert.equal(maps.collect(context(mapDirectory(), { maps: [mismatched] })).entries.length, 0);
});

test('map point display policies are explicit and must not drift silently', () => {
    const valid = mapRecord('point-3-901', 'point', { map_display: { status: 'conditional', reason: 'point-on-unlocked' } });
    assert.equal(maps.collect(context(mapDirectory(), { maps: [valid] })).entries.length, 1);
    for (const map_display of [{ status: 'future', reason: 'unknown' }, { status: 'conditional', reason: 'point-never' }]) {
        const record = mapRecord('point-3-901', 'point', { map_display });
        const result = maps.collect(context(mapDirectory(), { maps: [record] }));
        assert.equal(result.entries.length, 0);
        assert.match(result.issues[0].reason, /map_display/);
    }
});

test('maps require bilingual names, place descriptions, positions, versions and existing lists', () => {
    const missingName = mapRecord(); missingName.chinese.name = '';
    const missingDescription = mapRecord(); missingDescription.english.description = '';
    const missingVersion = mapRecord(); delete missingVersion.english.version; delete missingVersion.chinese.version;
    const excluded = mapRecord('point-3-901', 'point', { map_display: { status: 'excluded', reason: 'point-never' } });
    for (const record of [missingName, missingDescription, missingVersion, excluded,
        mapRecord('point-3-901', 'point', { position: { x: NaN, z: 20 } })]) {
        const result = maps.collect(context(mapDirectory(), { maps: [record] }));
        assert.equal(result.entries.length, 0);
        assert.equal(result.issues.length, 1);
        assert.equal(result.issues[0].version, record.english.version);
    }
    assert.equal(maps.collect(context({ schema: 1, scenes: { teyvat: { source: 'scene-3' } } }, { maps: [mapRecord()] })).entries.length, 0);
    const label = mapRecord('map-place-901', 'map_place');
    label.english.description = ''; label.chinese.description = '';
    assert.equal(maps.collect(context(mapDirectory(), { maps: [label] })).entries.length, 1);
});

test('map child areas require an active, explicit, matching parent in the same scene', () => {
    const parent = area(900), child = area(901, 'LEVEL_2', 900);
    const result = maps.collect(context(mapDirectory(['world-area-900']), { maps: [parent, child] }));
    assert.deepEqual(result.issues, []);
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].value, 'world-area-901');
    const absent = maps.collect(context(mapDirectory(), { maps: [parent, child] }));
    assert.deepEqual(absent.entries.map(entry => entry.value), ['world-area-900']);
    assert.match(absent.issues[0].reason, /需先.*父区域/);
    const disabled = maps.collect(context(mapDirectory(), { maps: [parent, child] }, ['world-area-900']));
    assert.equal(disabled.entries.length, 0);
    assert.match(disabled.issues[0].reason, /启用/);
    const wrongParent = area(900); wrongParent.english.data = { scene_id: 4, level: 'LEVEL_1', area_1_id: 900 };
    assert.equal(maps.collect(context(mapDirectory(['world-area-900']), { maps: [wrongParent, child] })).entries.length, 0);
});

test('map commented entries are not re-added and non-directory support records are ignored', () => {
    const records = [mapRecord(), mapRecord('map-icon-901', 'map_icon'), mapRecord('resource-base-new', 'resource', { category: 'base-tile' })];
    assert.deepEqual(maps.collect(context(mapDirectory(), { maps: records }, ['point-3-901'])), { entries: [], issues: [] });
});

test('source metadata projection retains every field used by the six narrative adapters', () => {
    const directory = { ...taskDirectory() as Record<string, DirectoryValue>, ...mapDirectory() as Record<string, DirectoryValue> };
    const inputs: Partial<Record<SourceFolder, BilingualRecord[]>> = {
        documents: [pair({ alias: 'Document 901', isDisuse: true })],
        questitems: [pair({ alias: 'QuestItem 901' })],
        npcs: [pair({ alias: 'NPC 901' })],
        tasks: [pair({ alias: 'Quest 901, File 902', type: 'WQ' }, { chapter: '原始章节' })],
        chapters: [pair({ id: 1001, name: 'A New Chapter', dupealias: 'A New Chapter 1', taskIds: [901] }, { numberName: '第七章 第一幕' })],
        maps: [mapRecord('point-3-901', 'point', { map_display: { status: 'conditional', reason: 'point-on-unlocked' } }), area(901)],
    };
    const fields: Partial<Record<SourceFolder, string[]>> = {
        documents: ['id', 'name', 'alias', 'version', 'isDisuse', 'documentKind'],
        questitems: ['id', 'name', 'alias', 'version'], npcs: ['id', 'name', 'alias', 'version'],
        tasks: ['id', 'name', 'alias', 'version', 'type', 'chapter'],
        chapters: ['id', 'name', 'dupealias', 'version', 'taskIds', 'numberName'],
        maps: ['id', 'name', 'version', 'kind', 'description', 'data', 'relations'],
    };
    const preserved: Partial<Record<SourceFolder, BilingualRecord[]>> = {};
    const original: Partial<Record<SourceFolder, BilingualRecord[]>> = {};
    for (const folder of Object.keys(inputs) as SourceFolder[]) {
        const records = inputs[folder]!;
        // These heavyweight bodies are not needed by catalogue maintenance.
        for (const record of records) for (const language of ['english', 'chinese'] as const) {
            record[language].talks = [{ dialogs: ['Body must not be loaded into the planner'] }];
            record[language].content = ['Readable content'];
            record[language].images = { filename_icon: 'Unused asset' };
        }
        preserved[folder] = projected(folder, records);
        original[folder] = records.map(record => ({ ...record, identity: `${folder}/${record.identity}` }));
        for (const [index, projectedRecord] of preserved[folder].entries()) {
            for (const language of ['english', 'chinese'] as const) {
                for (const field of fields[folder]!) assert.deepEqual(projectedRecord[language][field], records[index][language][field]);
                for (const field of ['talks', 'content', 'images']) assert.equal(Object.hasOwn(projectedRecord[language], field), false);
            }
        }
    }
    for (const adapter of [readables, questItems, npcs, tasks, chapters, maps]) {
        const before = adapter.collect(context(directory, original));
        assert(before.entries.length > 0, `${adapter.category}: fixture must exercise a successful proposal`);
        assert.deepEqual(adapter.collect(context(directory, preserved)), before, `${adapter.category}: projection changed collection`);
    }
});

test('missing introduction is not filled by the legacy version or a text update', () => {
    const [record] = projected('tasks', [pair({alias: 'Quest 901', type: 'WQ', version: undefined})]);
    assert.equal(record.english.version, undefined);
    const result = tasks.collect(context(taskDirectory(), {tasks: [record]}));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 1);
});

test('IQ and WQ mapping does not rewrite already curated category exceptions', () => {
    // Public snapshot evidence: both are "骑士团手册问答" / "Question and Answer".
    // These examples describe the discrepancy, not an ID-specific production exception.
    const records = [pair({ id: 20702, alias: 'Quest 20702, File 20702', name: 'Question and Answer', type: 'IQ' }),
        pair({ id: 70801, alias: 'Quest 70801, File 70801', name: 'Question and Answer', type: 'WQ' })];
    const directory = { ...taskDirectory() as Record<string, DirectoryValue>,
        world_quests: { curated_world: 'Quest 20702' }, commission_quests: { curated_commission: 'Quest 70801' } };
    const before = structuredClone(directory);
    assert.deepEqual(tasks.collect(context(directory, { tasks: records })), { entries: [], issues: [] });
    assert.deepEqual(directory, before);
    const unlisted = tasks.collect(context(taskDirectory(), { tasks: records }));
    assert.deepEqual(unlisted.entries.map(entry => entry.path), [['commission_quests'], ['world_quests']]);
    assert.equal(unlisted.entries[0].key, unlisted.entries[1].key); // Main planner reports the name collision.
});

test('missing task type is not silently reclassified as AQ, even for an existing archon chapter', () => {
    // In the inspected snapshot all 215 maintained archon tasks have no exported type.
    const record = pair({ alias: 'Quest 901', chapter: 'The Outlander Who Caught the Wind', type: undefined });
    const result = tasks.collect(context(taskDirectory(), { tasks: [record] }));
    assert.equal(result.entries.length, 0);
    assert.match(result.issues[0].reason, /缺少一致的上游任务类型/);
});
