const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(name, dependencies) {
    const source = fs.readFileSync(path.join(__dirname, '../src/utils', name + '.ts'), 'utf8');
    const code = ts.transpileModule(source, {compilerOptions: {
        target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    }}).outputText;
    const loaded = {exports: {}};
    new Function('require', 'module', 'exports', code)(dependency => {
        if (Object.hasOwn(dependencies, dependency)) return dependencies[dependency];
        throw new Error(`Unexpected dependency: ${dependency}`);
    }, loaded, loaded.exports);
    return loaded.exports;
}
const {get_task_conditions} = load('task_condition', {
    '~/utils/data': {find_data_name_by_id: () => null},
    '~/utils/export_message': require('@inteyvat-wiki/wiki-contracts/export_message'),
});
const {get_interaction_dialogs} = load('task_interaction', {
    '~/utils/data': {InteractionData: {get_giving() { throw new Error('Unexpected giving lookup'); }}},
});

test('mate is a whole speaker ref for speech and choices; other speaker labels and delimiters are literal', () => {
    const {get_talk_dialogs} = load('dialogue', {
        '~/utils/data': {}, '~/utils/task_condition': {}, '~/utils/task_interaction': {},
        '~/utils/task_item': {}, '~/utils/export_message': require('@inteyvat-wiki/wiki-contracts/export_message'),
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
