const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(name, dependencies) {
    const source = fs.readFileSync(path.join(__dirname, '../../src/utils', name + '.ts'), 'utf8');
    const code = ts.transpileModule(source, {compilerOptions: {
        target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    }}).outputText;
    const loaded = {exports: {}};
    new Function('require', 'module', 'exports', code)(dependency => {
        if (dependency === './opaque_id') return require('../../src/utils/opaque_id.ts');
        if (Object.hasOwn(dependencies, dependency)) return dependencies[dependency];
        throw new Error(`Unexpected dependency: ${dependency}`);
    }, loaded, loaded.exports);
    return loaded.exports;
}
const {get_task_conditions} = load('task_condition', {
    './task_runtime_keys': load('task_runtime_keys', {}),
    '~/utils/data': {find_data_name_by_id: () => null},
    '@inteyvat-wiki/wiki-contracts/export': require('@inteyvat-wiki/wiki-contracts/export'),
    '@inteyvat-wiki/wiki-contracts/condition': require('@inteyvat-wiki/wiki-contracts/condition'),
});
const {get_interaction_dialogs} = load('task_interaction', {
    '~/utils/data': {InteractionData: {get_giving() { throw new Error('Unexpected giving lookup'); }}},
});

test('interaction item giving projects source fields without losing zero or false', () => {
    const giving = {items: [{id: 10, count: 0, raw: 'ignored'}], choices: [{id: 20, raw: 'ignored'}],
        count: 0, remove: false, giving_id: 999, type: 'raw_value', raw: 'ignored'};
    const {get_interaction_dialogs} = load('task_interaction', {
        '~/utils/data': {InteractionData: {get_giving: id => id === 47 ? giving : undefined}},
    });
    const graph = get_interaction_dialogs({
        actions: [[47, 48, 0].map(param => ({type: 'UI_TRIGGER', contextName: 'GivenDialog', param})),
            [{type: 'DIALOG', dialogId: 101}]],
        groups: [{grpId: 1, index: 0, nextGrpId: 2, nextGrpIdList: []}, {grpId: 2, index: 1, nextGrpId: 0, nextGrpIdList: []}],
    }, [101], () => []);
    assert.deepEqual(graph.operations, [
        {type: 'item', action: 'give', items: [{id: 10, count: 0}], choices: [{id: 20}], count: 0, remove: false},
        {type: 'item', action: 'give', giving_id: 48, items: []},
        {type: 'item', action: 'give', items: []},
    ]);
});

test('opaque keys join interaction variable writers to their conditions', () => {
    const graph = get_interaction_dialogs({
        actions: [[{type: 'SET_QUEST_VAR', subQuestId: 700901, index: 3, value: 2},
            {type: 'UI_TRIGGER', contextName: 'ActiveQuestCheck', param: 'quest-choice'}],
            [{type: 'DIALOG', dialogId: 101}]],
        groups: [{grpId: 1, index: 0, nextGrpId: 2, nextGrpIdList: []}, {grpId: 2, index: 1, nextGrpId: 0, nextGrpIdList: []}],
    }, [101], () => []);
    const tests = [{type: 'QUEST_COND_QUEST_VAR_EQUAL', params: [3, 2, 700901]},
        {type: 'QUEST_COND_QUEST_CHECK_RESULT', params: ['quest-choice', 2]}];
    const expected = tests.map(condition => get_task_conditions({logic: '', conditions: [condition]}, new Map(), new Map(), 'en')[0].id);
    assert.deepEqual(graph.operations.map(operation => operation.id), expected);
    assert(expected.every(id => /^condition-[a-f0-9]{32}$/.test(id)));
});

test('mate is a whole speaker ref for speech and choices; other speaker labels and delimiters are literal', () => {
    const {get_talk_dialogs} = load('dialogue', {
        '~/utils/data': {}, '~/utils/task_condition': {}, '~/utils/task_interaction': {},
        '~/utils/task_item': {}, '@inteyvat-wiki/wiki-contracts/export': require('@inteyvat-wiki/wiki-contracts/export'),
    });
    const raw = '#{NICKNAME}: $t("ingame.mate_name") / {F#Lumine}';
    for (const lang of ['zh_hans', 'en']) {
        const roles = ['MATE_AVATAR', 'NPC', 'PLAYER', 'MATE_AVATAR'];
        const {dialogs} = get_talk_dialogs({dialogs: roles.map((role, i) => ({
            id: i + 1, role: 'TALK_ROLE_' + role, content: raw, next_dialogs: i === 0 ? [2, 4] : [],
            ...(i === 0 || i === 1 ? {speaker_title: raw, speaker_subtitle: raw} : {}),
        }))}, new Map(), new Map(), lang);
        assert.deepEqual(dialogs[1].speaker, {$t: 'exported.ingame.mate_name'});
        assert.equal(dialogs[1].role, 'npc');
        assert.equal(dialogs[1].content, raw);
        assert.equal(dialogs[1].speaker_subtitle, raw);
        assert.equal(dialogs[2].speaker, raw);
        assert.equal(dialogs[3].speaker, '#{NICKNAME}');
        assert.equal(dialogs[4].role, 'select');
        assert.deepEqual(dialogs[4].speaker, dialogs[1].speaker);
    }
});

function interaction(type, params, underscored = true) {
    const raw = {
        actions: [
            [{type: 'DIALOG', dialogId: 101}],
            [{type: 'CONDITION_JUMP_GROUP', routes: [{jumpIndex: 0, condComb: 'LOGIC_AND', jumpCond: [{type, param: params}]}]}],
            [{type: 'DIALOG', dialogId: 102}],
        ],
        groups: [
            {grpId: 1, index: 0, nextGrpId: 2, nextGrpIdList: []},
            {grpId: 2, index: 1, nextGrpId: 0, nextGrpIdList: [3]},
            {grpId: 3, index: 2, nextGrpId: 0, nextGrpIdList: []},
        ],
    };
    const keys = new Set(['type', 'param', 'grpId', 'index', 'nextGrpId', 'nextGrpIdList', 'jumpIndex', 'condComb', 'jumpCond']);
    function rename(value) {
        if (Array.isArray(value)) return value.map(rename);
        if (!value || typeof value !== 'object') return value;
        return Object.fromEntries(Object.entries(value).map(([key, child]) =>
            [underscored && keys.has(key) ? '_' + key : key, rename(child)]));
    }
    return rename(raw);
}

function conditions(type, params, underscored, references = new Map()) {
    const graph = get_interaction_dialogs(interaction(type, params, underscored), [101, 102],
        source => get_task_conditions(source, references, new Map(), 'en'));
    const next = graph.dialogs.get(101).next_dialogs;
    assert.equal(next.length, 1);
    assert.equal(next[0].dialog, 102);
    return next[0].conditions;
}

test('omitted jump index selects target zero; omitted predicate type never borrows its neighbor', () => {
    const cfg = interaction('QUEST_COND_QUEST_GLOBAL_VAR_EQUAL', ['700901','0'], false);
    const rules = cfg.actions[1][0].routes;
    delete rules[0].jumpIndex;
    rules.push({jumpIndex:1, jumpCond:[{param:['700901','1']}]});
    cfg.groups[1].nextGrpIdList.push(4);
    cfg.actions.push([{type:'DIALOG', dialogId:103}]);
    cfg.groups.push({grpId:4, index:3, nextGrpId:0, nextGrpIdList:[]});
    const parse = data => get_interaction_dialogs(data, [101,102,103],
        group => get_task_conditions(group, new Map(), new Map(), 'en')).dialogs.get(101).next_dialogs;
    const [zero, one] = parse(cfg);
    assert.deepEqual([zero.dialog,zero.conditions[0].type,zero.conditions[0].value], [102,'number',0]);
    assert.deepEqual([one.dialog,one.conditions[0].type,one.conditions[0].subtitle], [103,'boolean','700901 / 1']);
    assert.match(one.conditions[0].id, /^condition-[a-f0-9]{32}$/);
    assert.equal(one.conditions[0].id, parse(structuredClone(cfg))[1].conditions[0].id);
    const single = structuredClone(cfg);
    single.actions[1][0].routes.pop();
    assert.equal(parse(single)[0].dialog,102);
    const newlyNamed = structuredClone(cfg);
    newlyNamed.actions[1][0].routes[1].jumpCond[0].type = 'QUEST_COND_FUTURE';
    assert.throws(()=>parse(newlyNamed), /Unmapped task condition/);
});

test('interaction state predicates preserve non-quest conditions with both source field styles', () => {
    for (const underscored of [true, false]) {
        for (const [type, params, expected] of [
            ['QUEST_COND_OPEN_STATE_EQUAL', [3300, 0], 0],
            ['QUEST_COND_GROUP_GADGET_STATE_EQUALS', [235991001, 1001, 201], 201],
            ['QUEST_COND_GADGET_TALK_STATE_EQUAL', [1019, 201089001, 2], 2],
            ['QUEST_COND_EVENT_ITEM_SUBMIT_STATE_EQUAL', [400101, 1], 1],
            ['QUEST_COND_EVENT_ITEM_LOCK_STATE_EQUAL', [4001, 10105, 0], 0],
        ]) {
            const [condition] = conditions(type, params, underscored);
            assert.equal(condition.type, 'number');
            assert.equal(condition.value, expected);
            assert.equal(condition.comparison, 'equal');
        }
    }
});

test('interaction recognizes only the four explicit quest-step state predicates', () => {
    const references = new Map([[201, {task: 'fixture', step: 1, title: 'Quest', subtitle: 'Step'}]]);
    for (const underscored of [true, false]) {
        for (const type of ['QUEST_COND_STATE_EQUAL', 'QUEST_COND_QUEST_STATE_EQUAL',
            'QUEST_COND_STATE_NOT_EQUAL', 'QUEST_COND_QUEST_STATE_NOT_EQUAL']) {
            const expression = conditions(type, ['201', '3'], underscored, references);
            assert.equal(expression[0].type, 'step');
            assert.equal(expression[0].state, 'finished');
            assert.equal(expression[0].task, 'fixture');
            assert.equal(expression.length, type.includes('NOT_EQUAL') ? 2 : 1);
            if (expression.length === 2) assert.equal(expression[1], 'not');
        }
    }
});

test('invalid interaction quest-state operands cannot become an unspecified timeline state', () => {
    for (const underscored of [true, false]) {
        for (const params of [[201], [201, 5], [201, -1], [201, 'future'], [201, ''], [201, null],
            [201, false], ['', 3], [0, 3], [true, 3], ['9007199254740993', 3]]) {
            assert.throws(() => conditions('QUEST_COND_STATE_EQUAL', params, underscored),
                /Invalid interaction quest-state condition/);
        }
    }
});
