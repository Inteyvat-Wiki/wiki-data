const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { createRequire } = require('node:module');
const root = path.resolve(__dirname, '..');
const localRequire = createRequire(path.join(root, 'package.json'));

// Load the real converter bodies, but fail on any unlisted dependency. No source
// catalogues, image scans, provider initialization or data export are permitted.
function load(relative, dependencies = {}) {
    const filename = path.join(root, relative);
    const source = fs.readFileSync(filename, 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: {
        target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true,
    } }).outputText;
    const module = { exports: {} };
    const requireDependency = id => {
        if (Object.hasOwn(dependencies, id)) return dependencies[id];
        if (id === '~/utils/export_message') return localRequire('@inteyvat-wiki/wiki-contracts/export_message');
        if (id === 'node:path' || id.startsWith('@inteyvat-wiki/wiki-contracts/')) return localRequire(id);
        throw new Error(`Unexpected dependency (no data access allowed): ${id}`);
    };
    new Function('require', 'module', 'exports', '__dirname', code)(requireDependency, module, module.exports, path.dirname(filename));
    return module.exports;
}

const writes = [];
const page = load('src/utils/page.ts', { 'node:fs': {
    mkdirSync() {}, writeFileSync(file, data) { writes.push([file, data]); }, readdirSync() { return []; },
} });
const materialOrder = load('src/utils/material_order.ts');
const { ConvertRaw, mapped_key } = load('src/utils/convert_raw.ts', { './furniture_roles': load('src/utils/furniture_roles.ts'), './images': {
    images: { fromName: () => null, fromPath: () => null, failures: new Set() }, prefer_image() {},
}, './map_areas': load('src/utils/map_areas.ts', { './map_text': load('src/utils/map_text.ts') }),
   './map_state_replay': load('src/utils/map_state_replay.ts') });
const archiveImages = load('src/utils/archive_images.ts', { './convert_raw': { ConvertRaw } });
const archiveOrder = load('src/utils/archive_order.ts');

test('missing material type labels are omitted without synthesizing a source classification', () => {
    let typeText;
    const material = load('src/material.ts', {
        '~/utils/page': page, '~/utils/material_order': materialOrder,
        '~/utils/data': {MaterialData: {get_material: () => ({name: 'Trove', description: 'Original text', fullDescription: '',
            typeText, images: {filename_icon: 'UI_Trove'}})}},
        '~/utils/convert_raw': {ConvertRaw: {get_images_url: () => ''}},
        '~/data/materials': {chest: ['trove']},
    });
    for (typeText of [undefined, '']) {
        assert.deepEqual(material.get_material('trove', 'en', 'chest').info,
            [{title: {$t: 'exported.material.description'}, description: 'Original text', type: 'description'}]);
    }
    typeText = 'Chest';
    assert.deepEqual(material.get_material('trove', 'en', 'chest').info[0],
        {title: {$t: 'exported.material.type'}, description: 'Chest', type: 'description'});
});

test('task item operations resolve ordinary materials and category-qualified maintained pages', () => {
    let output = 'first';
    const calls = [];
    const material = {id: 100061, name: 'Raw Meat', images: {filename_icon: 'UI_ItemIcon_100061'}};
    const quest = {id: 300001, name: 'Quest item', images: {filename_icon: 'UI_ItemIcon_300001'}};
    const module = load('src/utils/task_item.ts', {
        '~/utils/data': {QuestItemData: {find_quest_item: id => id === quest.id ? quest : undefined},
            MaterialData: {find_material: (id, lang) => id === material.id ? {...material, name: `${material.name}/${lang}`} : undefined}},
        '~/utils/convert_raw': {ConvertRaw: {get_images_url: (name, target) => {calls.push([output, name, target]); return `/${output}/${target}.png`;}}},
        '~/utils/output': {get_output_root: () => output},
        '~/utils/page_reference': {source_page_ids: category => new Map(category === 'material'
            ? [[material.id, ['raw_meat']]] : [[quest.id, ['quest_item']]])},
    });
    const source = {type: 'item', action: 'remove', items: [{id: material.id, count: 3}, {id: 999, count: null}],
        choices: [{id: quest.id}]};
    const before = JSON.stringify(source), result = module.get_task_item_operation(source, 'en');
    assert.deepEqual(result.items[0], {id: 100061, count: 3, name: 'Raw Meat/en',
        page: {category: 'material', id: 'raw_meat'}, icon: '/first/material/raw_meat/raw_meat_icon.png'});
    assert.deepEqual(result.items[1], {id: 999, count: null});
    assert.deepEqual(result.choices[0].page, {category: 'quest_item', id: 'quest_item'});
    assert.equal(module.get_task_item_operation(source, 'zh_hans').items[0].name, 'Raw Meat/zh_hans');
    const size = calls.length; module.get_task_item_operation(source, 'en'); assert.equal(calls.length, size);
    output = 'second';
    assert.equal(module.get_task_item_operation(source, 'en').items[0].icon, '/second/material/raw_meat/raw_meat_icon.png');
    assert.equal(JSON.stringify(source), before);
});

test('outfit page references use maintained character-costume IDs, including grouped items', () => {
    const module = load('src/utils/page_reference.ts', {
        './source_alias': load('src/utils/source_alias.ts'),
        'node:fs': {existsSync: () => true, readFileSync: () => JSON.stringify([
            {id: 'amber_costume', name: 'Costume'}, {id: 'second_costume', name: 'Second'},
        ])},
        '~/utils/data': {}, '~/utils/page': page,
        '~/data/characters': [], '~/data/materials': {}, '~/data/npcs': {}, '~/data/tasks': {},
        '~/data/quest_items': {}, '~/data/books': {},
        '~/data/outfits': {character: {amber_costume: 200201, paired: {second_costume: 200202, omitted_costume: 200203}},
            weapon: {wrong_namespace: 200201}, glider: {wrong_glider: 200202}},
    });
    const references = new module.PageReferences('/fixture');
    assert.deepEqual(references.resolve('outfit', 200201, 'en'), {category: 'outfit', id: 'amber_costume', name: 'Costume'});
    assert.deepEqual(references.resolve('outfit', 200202, 'en'), {category: 'outfit', id: 'second_costume', name: 'Second'});
    assert.equal(references.resolve('outfit', 200203, 'en'), null, 'not published in this output');
    assert.equal(references.resolve('outfit', 999, 'en'), null);
});

test('task lookups verify both identities even if the provider returns a fuzzy candidate', () => {
    const canonical = { id: 351, alias: 'Quest 351, File 351' };
    const variant = { id: 351, alias: 'Quest 351, File 16072349837766113727' };
    const { TaskData } = load('src/utils/data.ts', {
        './source_alias': load('src/utils/source_alias.ts'),
        '@inteyvat-wiki/genshin-db': { Language: {} },
        './genshin': { tasks: (key, options) => {
            assert.equal(options.matchNames, false);
            return key === variant.alias ? variant : canonical;
        } },
    });
    assert.equal(TaskData.get_task('Quest 351', 'en'), canonical);
    assert.equal(TaskData.get_task(variant.alias, 'en'), variant);
    assert.throws(() => TaskData.get_task('Quest 45100', 'en'), /not found/);
    assert.throws(() => TaskData.get_task('Quest 351, File 16072349837766113728', 'en'), /not found/);
});

test('cold and warm task references agree on hidden text, missing text and tied step order', () => {
    const tasks = { visible: { showType: 'QUEST_SHOW', name: 'Visible', steps: [
        { id: 20, order: 2, description: 'Shown' }, { id: 10, order: 1, description: 'Secret', listShowType: 'QUEST_HIDDEN' },
        { id: 21, order: 2, description: '' },
    ], talks: [] }, hidden: { showType: 'QUEST_HIDDEN', name: 'Hidden', steps: [{ id: 30, order: 1, description: 'Step' }], talks: [] },
    unnamed: {showType: 'QUEST_SHOW', name: '', steps: [{id: 40, order: 1, description: 'Unnamed step'}], talks: []} };
    const api = load('src/task.ts', {
        '~/utils/data': { TaskData: { get_task: key => tasks[key] } },
        '~/data/tasks': { world_quests: { visible_page: 'visible', hidden_page: 'hidden', '': 'unnamed' } },
        '~/utils/dialogue': {}, '~/utils/page': {}, '~/utils/catalogue_periods': {}, '~/utils/map_page_locations': {},
        '~/utils/task_condition': {}, '~/utils/task_narration': {}, '~/utils/task_bubble': {}, '~/utils/task_item': {},
    });
    const refs = omitHiddenText => [...api.get_task_step_references('zh_hans', { omitHiddenText }).values()]
        .map(({ step, title, subtitle }) => [step, title, subtitle]);
    const full = refs(false), stripped = refs(true);
    assert.deepEqual(full, [[1, 'Visible', 'Secret'], [2, 'Visible', 'Shown'], [3, 'Visible', '3'], [1, 'hidden_page', 'Step'],
        [1, {$t: 'exported.task_condition.task'}, 'Unnamed step']]);
    assert.deepEqual(stripped, [[1, 'Visible', ''], [2, 'Visible', 'Shown'], [3, 'Visible', ''], [1, '', 'Step'], [1, '', 'Unnamed step']]);
    api.get_task_ids();
    assert.deepEqual(refs(false), full);
    assert.deepEqual(refs(true), stripped);
});

test('source page references retain exact Quest/File identities without using a file ID as a quest ID', () => {
    const module = load('src/utils/page_reference.ts', {
        './source_alias': load('src/utils/source_alias.ts'),
        'node:fs': {existsSync: () => true, readFileSync: () => JSON.stringify([
            {id: 'final_judgment', name: 'Final Judgment'}, {id: 'variant', name: 'Variant'}, {id: 'short', name: 'Short'},
        ])},
        '~/utils/data': {}, '~/utils/page': page,
        '~/data/characters': [], '~/data/materials': {}, '~/data/npcs': {},
        '~/data/tasks': {world: {final_judgment: 'Quest 76096, File 76096', variant: 'Quest 7031, File 16072349837766113727',
            short: 'Quest 1', wrong_kind: 'Book 2', malformed: 'Quest 3, File unknown'}},
        '~/data/quest_items': {}, '~/data/books': {}, '~/data/outfits': {character: {}},
    });
    const references = new module.PageReferences('/fixture');
    assert.deepEqual(references.resolve('task', 76096, 'en'), {category: 'task', id: 'final_judgment', name: 'Final Judgment'});
    assert.equal(references.resolve('task', 7031, 'en').id, 'variant');
    assert.equal(references.resolve('task', 1, 'en').id, 'short');
    assert.equal(references.resolve('task', 2, 'en'), null);
    assert.equal(references.resolve('task', 3, 'en'), null);
    assert.equal(references.resolve('task', Number('16072349837766113727'), 'en'), null);
});

test('task subtitles explicitly convert published fields, reject new enums/fields and preserve source objects', () => {
    const line = {content: 'Hello', role: 'npc', speaker: 'Fixture', next_dialogs: [{dialog: 2}], duration: 2};
    const note = {type: 'narration', step: 12301, event: 'start', source: 'fixture',
        conditions: [{type: 'boolean', id: 'check', title: 'Check', subtitle: '', value: false}],
        after: 'finish:12301:1', delay: 0, dialogs: {'1': line}};
    const speech = {type: 'speech_bubble', step: 12301, event: 'finish', source: 'fixture', api: 'CreateSpeechBubbleTask',
        scope: 'quest', conditions: [], action: 'create', npc_id: 1, dialog_id: 2, dialog: line, text_sources: ['fixture'],
        parameters: [1, false, null, {reference: 'input'}, {unknown: true}], callbacks: [{source: 'fixture', method: 'Delay', argument: 0, kind: 'delay'}]};
    const record = {id: 123, name: 'Fixture', narrations: {'start:12301:1': note}, bubbles: {'finish:12301:2': speech}};
    const get = value => load('src/utils/task_subtitles.ts', {'./convert_raw': {ConvertRaw}, './genshin': {
        Language: {English: 'English'}, tasksubtitles: () => [value],
    }}).get_task_subtitles(123, new Map([[12301, 1]]), 'en');
    const before = JSON.stringify(record), result = get(record);
    assert.equal(result.narrations['start:1:1'].after, 'finish:1:1');
    assert.equal(result.bubbles['finish:1:2'].step, 1);
    assert.deepEqual(result.bubbles['finish:1:2'].parameters, speech.parameters);
    result.bubbles['finish:1:2'].parameters[3].reference = 'changed';
    assert.equal(JSON.stringify(record), before);
    for (const change of [
        value => value.narrations['start:12301:1'].event = 'future',
        value => value.narrations['start:12301:1'].extra = true,
        value => value.narrations['start:12301:1'].dialogs['1'].next_dialogs[0].raw = true,
        value => value.bubbles['finish:12301:2'].dialog.role = 'future',
        value => value.bubbles['finish:12301:2'].scope = 'future',
        value => value.bubbles['finish:12301:2'].action = 'future',
        value => value.bubbles['finish:12301:2'].parameters[3].raw = true,
        value => value.bubbles['finish:12301:2'].callbacks[0].kind = 'future',
    ]) {
        const changed = structuredClone(record); change(changed);
        assert.throws(() => get(changed), /Unmapped.*subtitle/);
    }
});

const taskConditions = load('src/utils/task_condition.ts', {'~/utils/data': {find_data_name_by_id: () => null}});
const taskDialogue = load('src/utils/dialogue.ts', {
    '~/utils/data': {}, '~/utils/task_condition': taskConditions, '~/utils/task_interaction': {}, '~/utils/task_item': {},
});

test('NPC export keeps structured dialogue labels and does not publish uninterpreted birth conditions', () => {
    const npc = load('src/npc.ts', {
        '~/utils/map_page_locations': {npc_birth_location: () => ({map_link: '[[iw:map/teyvat?x=1&z=3]]'})},
        '~/data/npcs': {}, '~/utils/page': page, '~/utils/data': {NpcData: {}},
        '~/utils/dialogue': taskDialogue, '~/utils/task_condition': taskConditions,
        '~/task': {get_task_step_references: () => new Map(), get_task_id_map: () => new Map()},
    });
    const raw = '#{NICKNAME}: $t("ingame.mate_name")';
    const source = {id: 123, name: 'Fixture', talks: [{id: 1, initDialog: 10, nextTalks: [], trigger: {objectIds: [], objectNames: []},
        beginConditions: {logic: '', conditions: [{type: 'QUEST_COND_IS_DAYTIME', rawParams: [1]}]},
        dialogs: [{id: 10, roleType: 'TALK_ROLE_MATE_AVATAR', content: raw, nextDialogs: []}]}], entryTalks: [1], diagnostics: [],
        birthPoints: [{sceneId: 3, id: 42, position: [1, 2, 3], source: 'fixture.json',
            rawConditions: [[{$type: 'obfuscated.source.Type', condType: 'UNKNOWN', paramList: [1, 2]}]]}]};
    const before = JSON.stringify(source);
    const result = npc.get_npc(source, 'en');
    assert.deepEqual(result.talks[1].dialogs[1].speaker, {$t: 'exported.ingame.mate_name'});
    assert.equal(result.talks[1].title, raw);
    assert.deepEqual(result.talks[1].conditions[0].subtitle, {$t: 'exported.task_condition.daytime'});
    assert.deepEqual(result.birth_points, [{scene_id: 3, id: 42, position: [1, 2, 3], source: 'fixture.json', map_link:'[[iw:map/teyvat?x=1&z=3]]'}]);
    assert(!JSON.stringify(result).includes('raw_conditions'));
    assert.equal(JSON.stringify(source), before, 'Raw evidence stays upstream and unchanged');
});
let records = [];
const directories = {
    archive_directories: { tcg: {}, serenitea: {}, miliastra: {}, misc: {} },
    select_directory_records: values => values.map(record => ({ id: 'fixture_' + record.id.replaceAll('-', '_'), source_id: record.id, record })),
    directory_id() {}, directory_common: () => ({}),
};
const grouping = { apply_page_groups: result => result, hall_page_groups: () => [], achievement_page_groups: () => [] };
const references = { PageReferences: class { resolve() { return null; } has() { return false; } } };
const archive = load('src/utils/archive.ts', {
    '~/utils/page': page,
    '~/utils/dialogue': taskDialogue, '~/utils/task_condition': taskConditions,
    '~/utils/archive_directory': directories,
    '~/utils/convert_raw': { ConvertRaw }, '~/utils/images': { image_basename: name => name },
    '~/utils/data': { ArchiveData: { get_records: () => records } },
    '~/utils/page_reference': references, '~/utils/page_groups': grouping, '~/utils/archive_images': archiveImages,
    '~/utils/archive_order': archiveOrder,
    '~/utils/character_order': load('src/utils/character_order.ts'),
});

test('classic lists export newest first without changing their maintained directories', () => {
    const catalogue = ['first', 'second', 'latest'];
    const methods = { character: 'get_character', weapon: 'get_weapon', artifact: 'get_artifact' };
    const sample = { name: 'Sample', images: {}, elementType: 'ELEMENT_PYRO', weaponType: 'WEAPON_BOW', rarity: 4, rarityList: [4, 5] };
    for (const [type, getter] of Object.entries(methods)) {
        const dataType = `${type[0].toUpperCase()}${type.slice(1)}Data`;
        const exporter = load(`src/${type}.ts`, {
            '~/utils/page': page,
            '~/utils/data': { [dataType]: { [getter]: () => sample } },
            '~/utils/convert_raw': { ConvertRaw },

            '~/data/characters': catalogue, '~/data/weapons': catalogue, '~/data/artifacts': catalogue,
        });
        assert.deepEqual(exporter[`get_${type}_list`]('en').map(entry => entry.id), ['latest', 'second', 'first']);
        assert.deepEqual(catalogue, ['first', 'second', 'latest']);
    }
});
const misc = load('src/misc.ts', {
    '~/utils/data': { MiscData: { get_records: () => records } }, '~/utils/page': page,
    '~/utils/archive': archive, '~/utils/page_reference': references, '~/utils/convert_raw': { ConvertRaw },
    '~/utils/page_groups': load('src/utils/page_groups.ts', {'~/utils/page': page, '~/data/miliastra_hall_groups': []}),
    '~/utils/archive_directory': directories, '~/utils/archive_images': archiveImages,
    '~/utils/archive_order': archiveOrder,
});

test('misc sorts achievements and collections by source position without splitting stage pages', () => {
    const item = (type, id, sortOrder, relations = []) => ({type, id: `${type}-${id}`, sortOrder, order: 0, show: true,
        name: `${type} ${id}`, description: `${id}`, sections: [], images: [], relations, source: {id: `${id}`, table: 'fixture', hashes: []}});
    const stage = (id, role) => ({category: 'misc', id: `achievement-${id}`, name: `${id}`, role});
    const input = [item('achievement', 40), item('achievement', 35, 2), item('achievement', 30, 4, [stage(20, 'previous_stage')]),
        item('achievement', 20, 1, [stage(30, 'next_stage')]), item('achievement', 15, 2),
        item('achievement_group', 1, 2), item('achievement_group', 0, 1), item('namecard', 9, 10), item('namecard', 8, 1)];
    for (const lang of ['zh_hans', 'en']) {
        const result = misc.convert_misc_records(input, lang, {});
        assert.deepEqual(result.list.filter(page => page.show).map(page => page.source_id), [
            'achievement-20', 'achievement-15', 'achievement-35', 'achievement-40', 'achievement_group-0', 'achievement_group-1', 'namecard-9', 'namecard-8',
        ]);
        const first = result.list[0];
        assert.deepEqual(first.items, ['fixture_achievement_20', 'fixture_achievement_30']);
        assert.equal(first.description, '20\n30');
        assert.equal(result.list.find(page => page.source_id === 'achievement-30').show, false);
        assert(!JSON.stringify(result).includes('sortOrder'));
    }
});

test('compile-only negative cases and precise return types (no emitted files)', () => {
    const config = ts.readConfigFile(path.join(root, 'tsconfig.check.json'), ts.sys.readFile);
    assert.equal(config.error, undefined);
    const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
    assert.equal(parsed.options.allowJs, true, 'Catalogue imports must retain their JS types');
    assert.equal(parsed.options.checkJs, true, 'Maintained JS catalogue contents must be checked');
    const program = ts.createProgram([path.join(__dirname, 'generator_boundaries.types.ts'), path.join(root, 'src/data/data.d.ts')], {
        ...parsed.options, strict: true, noEmit: true, incremental: false,
    });
    const diagnostics = ts.getPreEmitDiagnostics(program);
    assert.equal(diagnostics.length, 0, ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCanonicalFileName: name => name, getCurrentDirectory: () => root, getNewLine: () => '\n',
    }));
});

test('menu uses the last catalogue entry and reports empty lists before querying data', () => {
    const lists = { characters: ['first', 'last'], weapons: ['weapon'], artifacts: ['artifact'] };
    const calls = [];
    const getter = (name, lang) => { calls.push([name, lang]); return { icon: `${name}.png` }; };
    const { get_menu } = load('src/menu.ts', {
        '~/data/characters': lists.characters, '~/data/weapons': lists.weapons, '~/data/artifacts': lists.artifacts,
        '~/character': { get_character: getter }, '~/weapon': { get_weapon: getter }, '~/artifact': { get_artifact: getter },
    });
    assert.deepEqual(get_menu(), {
        character: { icon: 'last.png' }, weapon: { icon: 'weapon.png' }, artifact: { icon: 'artifact.png' },
    });
    assert.deepEqual(calls, [['last', 'zh_hans'], ['weapon', 'zh_hans'], ['artifact', 'zh_hans']]);
    for (const [key, category] of [['characters', 'character'], ['weapons', 'weapon'], ['artifacts', 'artifact']]) {
        const original = lists[key].splice(0);
        calls.length = 0;
        assert.throws(() => get_menu(), new RegExp(`Empty menu catalogue: ${category}`));
        assert(calls.every(([name]) => name !== undefined));
        lists[key].push(...original);
    }
});

test('material generator applies archive order in both languages without changing group IDs, covers or members', () => {
    const catalogue = {develop: ['single', ['first', 'last'], 'unknown'], food: ['dish_b', 'dish_a']};
    const before = structuredClone(catalogue);
    const ranks = {single: 10, first: 40, last: 5};
    const material = load('src/material.ts', {
        '~/utils/page': page, '~/utils/material_order': materialOrder,
        '~/utils/data': { MaterialData: {
            get_material(id, lang) { return {name: `${lang}/${id}`, description: 'Text', typeText: 'Material', rarity: 3,
                fullDescription: '', sortRank: 0, sortOrder: ranks[id], images: {filename_icon: id}}; },
            get_food(id, lang) { return {name: `${lang}/${id}`, foodtype: 'SPECIALTY', description: 'Text', effect: 'Effect',
                rarity: 1, filterText: 'Food', images: {filename_icon: id}}; },
        } },
        '~/utils/convert_raw': {ConvertRaw: {get_images_url: name => `${name}.png`}},
        '~/data/materials': catalogue,
    });
    for (const lang of ['zh_hans', 'en']) {
        const list = material.get_material_list(lang);
        assert.deepEqual(list.map(entry => entry.id), ['last-group', 'first', 'last', 'single', 'unknown', 'dish_b', 'dish_a']);
        assert.equal(list[0].name, `${lang}/last`);
        assert.equal(list[0].icon, 'last.png');
        assert.deepEqual(list[0].items, ['first', 'last']);
        assert.equal(list[1].show, false);
        assert.deepEqual(list[1].related_items, ['last']);
        assert(!JSON.stringify(list).includes('sortOrder'));
        assert(!JSON.stringify(list).includes('sortRank'));
    }
    assert.deepEqual(catalogue, before);
});

test('food generator uses inventory rank then dish type, independent of localized names or mixed source IDs', () => {
    const catalogue = {food: ['special', 'later', 'normal', 'unknown']};
    const ranks = {normal: 10, special: 10, later: 20};
    const material = load('src/material.ts', {
        '~/utils/page': page, '~/utils/material_order': materialOrder,
        '~/utils/data': {MaterialData: {
            get_material() { throw new Error('Food must not query the material catalogue'); },
            get_food(id, lang) { return {name: `${lang}/${id}`, id: id === 'special' ? 10000021 : 1004,
                foodtype: id === 'special' ? 'SPECIALTY' : 'NORMAL', sortRank: ranks[id],
                rarity: 1, filterText: 'Food', images: {filename_icon: id}}; },
        }},
        '~/utils/convert_raw': {ConvertRaw: {get_images_url: name => `${name}.png`}},
        '~/data/materials': catalogue,
    });
    for (const lang of ['zh_hans', 'en']) {
        const list = material.get_material_list(lang);
        assert.deepEqual(list.map(entry => entry.id), ['normal', 'special', 'later', 'unknown']);
        assert.equal(list[1].name, `${lang}/special`);
        assert(!JSON.stringify(list).includes('sortRank'));
    }
    assert.deepEqual(catalogue.food, ['special', 'later', 'normal', 'unknown']);
});

test('create_page matches the previous spread/default order and copies entry arrays', () => {
    const entry = { id: 'group', show: true, items: ['other', 'demo'], related_items: ['third'] };
    const fixtures = [
        { id: 'demo', name: 'Demo' },
        { id: 'demo', name: 'Demo', icon: undefined, star: undefined },
        { id: 'demo', name: 'Demo', icon: '/icon', star: 5, show: false, items: ['old'], related_items: [], type: 'character' },
        { id: 'demo', name: 'Demo', show: undefined, icon: null, star: null },
    ];
    for (const metadata of fixtures) for (const group of [undefined, entry]) {
        const previous = { show: true, items: [metadata.id], related_items: [], ...metadata,
            icon: metadata.icon ?? null, star: metadata.star ?? null,
            ...(group ? { show: group.show, items: [...group.items], related_items: [...group.related_items] } : {}) };
        const result = page.create_page(metadata, group);
        assert.equal(JSON.stringify(result), JSON.stringify(previous));
        if (group) { assert.notEqual(result.items, group.items); assert.notEqual(result.related_items, group.related_items); }
    }
});

test('explicit mappings keep old spellings and reject unknown or inherited keys', () => {
    const cases = [
        ['get_tutorial_category', 'CODEX_ELEMENT', 'element'], ['get_message_kind', 'HESPERIDES_MAP', 'map'],
        ['get_loading_dungeon_type', 'DUNGEON_CHAR_MASTER', 'character_master'],
        ['get_loading_action', 'SITUATION_TYPE_ENTER_BYD_HALL', 'miliastra_hall'],
        ['get_loading_terrain', 'LOADING_AREA_CITY', 'city'], ['get_card_type', 'GCG_CARD_MODIFY', 'equipment'],
        ['get_card_tag', 'GCG_TAG_WEAPON_POLE', 'weapon_pole'], ['get_furniture_role', '', 'entry'],
        ['get_element', 'ELEMENT_PYRO', 'pyro'], ['get_weapon_type', 'WEAPON_POLE', 'polearm'],
    ];
    for (const [method, input, expected] of cases) {
        assert.equal(ConvertRaw[method](input), expected);
        for (const invalid of ['FUTURE_UNKNOWN', '__proto__', 'toString']) assert.throws(() => ConvertRaw[method](invalid), /Unmapped/);
    }
    assert.equal(mapped_key({ A: 'a' }, 'A', 'fixture'), 'a');
    assert.throws(() => mapped_key(Object.create({ inherited: 'bad' }), 'inherited', 'fixture'), /Unmapped/);
    assert.equal(ConvertRaw.get_element('ELEMENT_NONE'), undefined);
    assert.equal(ConvertRaw.get_character_element('ELEMENT_NONE', 'aether_anemo'), 'anemo');
    assert.equal(ConvertRaw.get_character_element('ELEMENT_PYRO', 'amber'), 'pyro');
    assert.throws(() => ConvertRaw.get_character_element('ELEMENT_NONE', 'amber'), /Unmapped/);
    assert.throws(() => ConvertRaw.get_character_element('ELEMENT_FUTURE', 'aether_anemo'), /Unmapped/);
    assert.equal(ConvertRaw.get_weapon_type('WEAPON_POLE'), 'polearm');
    assert.equal(ConvertRaw.get_archive_image_kind('card_face:GCG_CARD_FACE_GOLD:003'), 'card_face:gold:003');
    assert.equal(ConvertRaw.get_archive_section_kind('biography:17'), 'biography:17');
    assert.equal(ConvertRaw.get_archive_image_kind(undefined), undefined);
});

test('archive type mapping is category-bound at runtime', () => {
    for (const [category, type] of [['tcg', 'card'], ['serenitea', 'furniture'], ['miliastra', 'hall'], ['misc', 'tutorial']]) {
        assert.equal(ConvertRaw.get_archive_type(category, type), type);
    }
    assert.throws(() => ConvertRaw.get_archive_type('tcg', 'furniture'), /Unmapped tcg type/);
    assert.throws(() => ConvertRaw.get_archive_type('unknown', 'card'), /Unmapped archive category/);
});

function baseRecord(type) {
    return { id: `${type}-1`, type, name: 'Fixture', order: 1, show: true, description: 'Description',
        sections: [], images: [], relations: [], source: { table: 'Fixture', id: '1', hashes: ['hash'] } };
}
test('misc loading branches preserve JSON, order, omission, and source immutability', () => {
    const source = { ...baseRecord('loading_tip'), images: [{ name: 'loading', kind: 'loading_background' }], loading_situations: [
        { id: 'transport', action: 'SITUATION_TYPE_COMMON_TRANSPORT', image: { name: 'loading', kind: 'loading_background' }, areas: [{ id: 'a', name: 'Area' }], terrain: 'LOADING_AREA_OUTDOOR', scene_ids: ['ignored'] },
        { id: 'dungeon', action: 'SITUATION_TYPE_ENTER_CERTAIN_DUNGEON', areas: [], dungeon_type: 'DUNGEON_TPS_SHOOTING_RANGE', dungeons: [{ id: 'd', name: 'Dungeon' }] },
        { id: 'room', action: 'SITUATION_TYPE_ENTER_SPECIFIED_ROOM', areas: [], scene_ids: [] },
        { id: 'room-absent', action: 'SITUATION_TYPE_ENTER_SPECIFIED_ROOM', areas: [] },
        { id: 'login', action: 'SITUATION_TYPE_LOGIN', areas: [], terrain: 'IGNORED', dungeon_type: 'IGNORED' },
    ] };
    const before = JSON.stringify(source);
    const result = misc.convert_misc_records([source], 'en', {});
    const expected = [
        { id: 'transport', action: 'transport', image: { name: 'loading', url: null, kind: 'loading_background' }, areas: [{ id: 'a', name: 'Area' }], terrain: 'outdoor' },
        { id: 'dungeon', action: 'certain_dungeon', dungeon_type: 'tps_shooting_range', dungeons: [{ id: 'd', name: 'Dungeon' }] },
        { id: 'room', action: 'specified_room', scene_ids: [] }, { id: 'room-absent', action: 'specified_room' },
        { id: 'login', action: 'login' },
    ];
    assert.equal(JSON.stringify(result.files[0].data.loading_situations), JSON.stringify(expected));
    assert.equal(JSON.stringify(source), before);
    source.loading_situations[0].terrain = 'UNKNOWN';
    assert.throws(() => misc.convert_misc_records([source], 'en', {}), /Unmapped loading terrain/);
});

test('misc tutorial/message enums and resolved images retain the existing JSON shape', () => {
    const source = { ...baseRecord('tutorial'), tutorial_category: 'CODEX_SYSTEM', images: [{ name: 'picture', kind: 'illustration' }],
        message_thread: { initial: ['one'], nodes: [{ id: 'one', kind: 'IMAGE', text: 'Text', next: [], upstream_only: true, image: { name: 'picture', kind: 'illustration' } }] } };
    const result = misc.convert_misc_records([source], 'en', {});
    assert.equal(result.files[0].data.tutorial_category, 'system');
    assert.equal(result.list[0].tutorial_category, 'system');
    assert.equal(JSON.stringify(result.files[0].data.message_thread), JSON.stringify({ initial: ['one'], nodes: [
        { id: 'one', kind: 'image', text: 'Text', next: [], image: { name: 'picture', url: null, kind: 'illustration' } },
    ] }));
    source.message_thread.nodes[0].image.name = 'missing';
    assert.throws(() => misc.convert_misc_records([source], 'en', {}), /Missing Graeae image reference/);
});

function narrativeTalk() {
    return { source_id: 1, title: 'Talk', priority: 0, begin_way: null, next_talks: [], trigger_ids: [],
        trigger_points: [], objects: [], dialogs: { '1': { role: 'npc', content: 'Hi', next_dialogs: [] } }, conditions: [] };
}
test('archive generator orders card lists by source rank but keeps manual stage order', () => {
    const entry = (type, id, sortOrder) => ({ ...baseRecord(type), id: `${type}-${id}`, sortOrder,
        talks: {}, entry_talks: [], ...(type === 'card' ? { card_type: { id: 'GCG_CARD_EVENT', name: 'Event' }, tags: [] } : {}) });
    records = [entry('card', 1, 30), entry('card', 9, 5), entry('card', 8, 5), entry('stage', 5, 20), entry('stage', 3, 1)];
    const result = archive.get_archive_export('tcg', 'en');
    assert.deepEqual(result.list.map(page => page.source_id), ['card-8', 'card-9', 'card-1', 'stage-5', 'stage-3']);
    assert(!JSON.stringify(result).includes('sortOrder'));
});

test('archive generator keeps source subcategory positions and multi-category membership', () => {
    const future = { id: 'furniture-999', type: 'furniture', relations: [], furniture_type: 'FUTURE_UNKNOWN' };
    assert.deepEqual([...archive.get_archive_excluded_ids('serenitea', [future], new Set())], []);
    assert.throws(() => archive.get_archive_excluded_ids('serenitea', [future], new Set([future.id])), /Unmapped furniture role/);
    const classifications = [{id: '10', group_id: '1', group_name: 'A', name: 'Child A', order: 2},
        {id: '3', group_id: '2', group_name: 'B', name: 'Child B', order: 5}];
    const entry = (id, value) => ({ ...baseRecord('furniture'), id: `furniture-${id}`, classifications: value, talks: {}, entry_talks: [] });
    records = [entry(10, classifications), entry(2, classifications.slice(0, 1))];
    const result = archive.get_archive_export('serenitea', 'en');
    assert.deepEqual(result.list.map(page => page.source_id), ['furniture-2', 'furniture-10']);
    assert.deepEqual(result.list[1].classifications, classifications);
});

test('archive documents/pages keep converted card metadata and do not mutate source records', () => {
    records = [{ ...baseRecord('card'), card_type: { id: 'GCG_CARD_CHARACTER', name: 'Character' },
        tags: [{ id: 'GCG_TAG_ELEMENT_PYRO', name: 'Pyro', order: 0, hidden: false }], entry_talks: [1], talks: { '1': narrativeTalk() } }];
    const before = JSON.stringify(records);
    const result = archive.get_archive_export('tcg', 'en');
    const expected = { name: 'Fixture', type: 'card', description: 'Description', sections: [],
        card_type: { id: 'character', name: 'Character' }, tags: [{ id: 'element_pyro', name: 'Pyro', order: 0, hidden: false }],
        entry_talks: [1], relations: [], images: [], talks: { '1': narrativeTalk() }, source: records[0].source };
    assert.equal(JSON.stringify(result.files[0].data), JSON.stringify(expected));
    assert.deepEqual(result.list[0].card_type, expected.card_type);
    assert.deepEqual(result.list[0].tags, expected.tags);
    assert.equal(JSON.stringify(records), before);
    records[0].card_type.id = 'GCG_CARD_UNKNOWN';
    assert.throws(() => archive.get_archive_export('tcg', 'en'), /Unmapped card type/);
});

test('archive narrative and source-dialogue paths cannot assert invalid conditions into the contract', () => {
    const talk = narrativeTalk();
    assert.equal(JSON.stringify(archive.convert_archive_talk(talk, 'en')), JSON.stringify(talk));
    assert.throws(() => archive.convert_archive_talk({ ...talk, conditions: [{ type: 'boolean', value: 'bad' }] }, 'en'), /Invalid narrative archive talk/);
    assert.throws(() => archive.convert_archive_talk({ ...talk, dialogs: undefined }, 'en'), /Invalid narrative archive talk/);
    const { conditions, dialogs, ...base } = talk;
    const result = archive.convert_archive_talk({ ...base, source_dialogue: {
        dialogs: [], perform_cfg: '', menu_option: false, conditions: { logic: 'LOGIC_AND', conditions: [] }, labels: [],
    } }, 'en');
    assert.deepEqual(result, { ...base, dialogs: {}, conditions: [] });
});

test('dialogue key rewriting updates nested tokens without mutating input or unrelated strings', () => {
    const token = { id: '["QUEST_COND_ACTIVITY_OPEN",1]', subtitle: 'QUEST_COND_ACTIVITY_OPEN', title: 'Title', type: 'boolean', value: true };
    const talk = { ...narrativeTalk(), conditions: [token], initial_dialogs: [{ dialog: 1, conditions: [token] }] };
    const result = ConvertRaw.convert_dialogue_keys(talk);
    const expectedToken = { ...token, id: '["condition:activity_open",1]', subtitle: 'activity_open' };
    assert.deepEqual(result, { ...talk, conditions: [expectedToken], initial_dialogs: [{ dialog: 1, conditions: [expectedToken] }] });
    assert.equal(talk.conditions[0].subtitle, 'QUEST_COND_ACTIVITY_OPEN');
    assert.throws(() => ConvertRaw.convert_dialogue_keys({ ...talk, conditions: [{ ...token, subtitle: 'QUEST_COND_UNKNOWN' }] }), /Unmapped condition/);
});

test('archive export preserves loose source label text and does not rewrite message parameters', () => {
    const raw = '#{NICKNAME}: $t("task_condition.scene")';
    const condition = {type: 'QUEST_COND_IS_DAYTIME', params: [1]};
    const source = {...narrativeTalk(), source_dialogue: {
        dialogs: [{id: 23, roleType: 'TALK_ROLE_MATE_AVATAR', content: raw, nextDialogs: []}],
        conditions: {logic: 'LOGIC_AND', conditions: [condition, {type: 'QUEST_COND_PLAYER_CHOOSE_MALE', params: [0]}]},
        labels: [{condition, title: raw, subtitle: raw}],
    }};
    const talk = ConvertRaw.convert_dialogue_keys(archive.convert_archive_talk(source, 'en'));
    assert.deepEqual(talk.dialogs[1].speaker, {$t: 'exported.ingame.mate_name'});
    assert.equal(talk.dialogs[1].content, raw);
    assert.equal(talk.conditions[0].title, raw);
    assert.equal(talk.conditions[0].subtitle, raw);
    assert.deepEqual(talk.conditions[1].title, {$t: 'exported.task_condition.player'});
    assert.deepEqual(talk.conditions[1].subtitle, {$t: 'exported.task_condition.male_player'});
    const ref = {$t: 'exported.fixture', params: {subtitle: 'QUEST_COND_FUTURE', id: '["QUEST_COND_FUTURE",[]]'}};
    talk.conditions[1].title = ref;
    assert.deepEqual(ConvertRaw.convert_dialogue_keys(talk).conditions[1].title, ref);
});

test('low-level category writer serializes unchanged JSON and checks identity without disk writes', () => {
    writes.length = 0;
    const pages = [page.create_page({ id: 'fixture', name: 'Fixture' })];
    page.export_category(path.join(root, 'unused-test-output', 'en', 'misc'), pages, [{ id: 'fixture', data: { name: 'Fixture' } }]);
    assert.equal(writes.length, 3);
    assert.equal(writes[0][1], JSON.stringify({ name: 'Fixture' }, null, 4));
    assert.equal(writes[1][1], JSON.stringify(pages, null, 4));
    assert.throws(() => page.export_category('unused', pages, [{ id: 'fixture', data: 42 }]), /Expected one data object/);
    assert.throws(() => page.export_category('unused', pages, []), /Missing data/);
});
