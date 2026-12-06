const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../../src/utils/task_condition.ts'), 'utf8');
const code = ts.transpileModule(source, {compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
}}).outputText;
const loaded = {exports: {}};
new Function('require', 'module', 'exports', code)(name => {
    if (name === './task_runtime_keys') return require('../../src/utils/task_runtime_keys.ts');
    if (name === './opaque_id') return require('../../src/utils/opaque_id.ts');
    if (name === '~/utils/data') return {find_data_name_by_id: () => null};
    if (name === '@inteyvat-wiki/wiki-contracts/export') return require('@inteyvat-wiki/wiki-contracts/export');
    if (name === '@inteyvat-wiki/wiki-contracts/condition') return require('@inteyvat-wiki/wiki-contracts/condition');
    throw new Error(`Unexpected dependency: ${name}`);
}, loaded, loaded.exports);
const {get_task_conditions} = loaded.exports;
const convert = (conditions, logic = '', references = new Map()) =>
    get_task_conditions({logic, conditions}, references, new Map(), 'en');

test('runtime predicates preserve opaque parameters, without exposing source enums as labels or IDs', () => {
    const {task_runtime_keys} = require('../../src/utils/task_runtime_keys.ts');
    assert.equal(new Set(Object.values(task_runtime_keys)).size, Object.keys(task_runtime_keys).length);
    for (const [type, key] of Object.entries(task_runtime_keys)) {
        const raw = '$t("literal")', params = [raw, 0];
        const [token] = convert([{type, params}]);
        assert.deepEqual(token, {type: 'boolean', value: true, title: raw + ' / 0',
            subtitle: {$t: 'exported.task_condition.runtime.' + key}, id: token.id});
        assert.match(token.id, /^condition-[a-f0-9]{32}$/);
        assert.equal(token.id, get_task_conditions({logic:'',conditions:[{type,params}]},new Map(),new Map(),'zh_hans')[0].id);
        assert.notEqual(token.id, convert([{type, params: [raw, 1]}])[0].id);
    }
});

test('events remain scoped to a step and outcome; only explicit state aliases share a predicate', () => {
    const convertEvent = (type, params, outcome = 'finish', step = 10) =>
        loaded.exports.get_step_event_conditions({type, params}, outcome, step, new Map(), new Map(), 'en');
    const key = 'QUEST_CONTENT_LUA_NOTIFY';
    const [event] = convertEvent(key, [0, 0]);
    assert.match(event.id, /^condition-[a-f0-9]{32}$/);
    assert.notEqual(event.id, convertEvent(key, [0, 0], 'fail')[0].id);
    assert.notEqual(event.id, convertEvent(key, [0, 0], 'finish', 11)[0].id);
    assert.notEqual(event.id, convert([{type:'QUEST_COND_LUA_NOTIFY', params:[0, 0]}])[0].id);
    for (const [suffix, params] of [['QUEST_GLOBAL_VAR_EQUAL', [42, 0]], ['QUEST_STATE_EQUAL', [42, 3]]]) {
        assert.deepEqual(convertEvent('QUEST_CONTENT_' + suffix, params), convert([{type:'QUEST_COND_' + suffix, params}]));
    }
    assert.throws(() => convertEvent('QUEST_CONTENT_QUEST_GLOBAL_VAR_FUTURE', [42, 0]), /Unmapped task condition/);
    assert.throws(() => convertEvent('QUEST_CONTENT_QUEST_STATE_EQUAL', [42, 9]), /Invalid quest state event/);
});

test('only registered condition labels are messages; unknown enum keys fail and game text stays literal', () => {
    const input = {logic: '', conditions: [{type: 'QUEST_COND_PLAYER_CHOOSE_MALE', params: [1]}]};
    for (const lang of ['en', 'zh_hans']) {
        const [condition] = get_task_conditions(input, new Map(), new Map(), lang);
        assert.match(condition.id, /^condition-[a-f0-9]{32}$/);
        assert.deepEqual(condition, {type: 'boolean', id: condition.id, value: true,
            title: {$t: 'exported.task_condition.player'}, subtitle: {$t: 'exported.task_condition.male_player'}});
    }
    for (const type of ['QUEST_COND_FUTURE', 'task_condition.male_player', 'constructor']) {
        assert.throws(() => convert([{type, params: []}]), /Unmapped task condition/);
    }
    for (const [type, label] of [
        ['QUEST_COND_PLAYER_CURRENT_AVATAR', 'character'], ['QUEST_COND_PACK_HAVE_ANY_ITEM', 'item'],
        ['QUEST_COND_WEAPON_IS_ARKHE_OUSIA_OR_PNEUMA', 'weapon'], ['QUEST_COND_QUEST_NOT_RECEIVE', 'task'],
    ]) {
        assert.deepEqual(convert([{type, params: ['', 1]}])[0].title, {$t: 'exported.task_condition.' + label});
    }
});

test('step titles keep the delimiter and source subtitle without coercing a fallback message', () => {
    const raw = '$t("task_condition.task") / #{NICKNAME}';
    const placeholder = {$t: 'exported.task_condition.task'};
    for (const [title, subtitle, expected] of [
        [placeholder, raw, {$t: 'exported.task_condition.task_with_step', params: {step: raw}}],
        [placeholder, '', placeholder], [raw, 'Step', raw + ' / Step'], ['', raw, raw], ['', '', ''],
    ]) {
        const refs = new Map([[31, {task: 'fixture', step: 2, title, subtitle}]]);
        const [combined] = convert([{type: 'QUEST_COND_STATE_EQUAL', params: [31, 3]}], '', refs);
        assert.deepEqual(combined.title, expected);
        const [separate] = convert([{type: 'QUEST_COND_STATE_EQUAL', params: [31, 3], step_id: 31}], '', refs);
        assert.deepEqual(separate.title, title);
        assert.equal(separate.subtitle, subtitle);
    }
    const refs = new Map([[31, {task: '', step: 2, title: {$t: 'exported.ingame.mate_name'}, subtitle: raw}]]);
    assert.throws(() => convert([{type: 'QUEST_COND_STATE_EQUAL', params: [31, 3]}], '', refs),
        /Unsupported task step title composition/);
});

test('mapped numeric operands never turn missing or malformed source values into zero', () => {
    const type = 'QUEST_COND_OPEN_STATE_EQUAL';
    for (const value of [0, '0', 1, '-1', ' 2 ', '1e2', '.5']) {
        assert.equal(convert([{type, params: ['3300', value]}])[0].value, Number(value));
    }
    for (const value of [undefined, null, '', ' ', 'future', '0x10', 'Infinity', Infinity, NaN, true, {}, [], '9007199254740993']) {
        assert.throws(() => convert([{type, params: ['3300', value]}]), /Invalid numeric task condition parameter: QUEST_COND_OPEN_STATE_EQUAL params\[1\]/);
    }
});

test('mapped boolean operands preserve explicit values and reject malformed values', () => {
    const type = 'QUEST_COND_PLAYER_CHOOSE_MALE';
    for (const value of [true, false, 0, 1, '0', '1', '-1']) {
        assert.equal(convert([{type, params: [value]}])[0].value, Boolean(Number(value)));
    }
    for (const value of [undefined, null, '', 'true', 'false', 'NaN', Infinity, '9007199254740993']) {
        assert.throws(() => convert([{type, params: [value]}]), /Invalid numeric task condition parameter/);
    }
});

test('feature and gadget states are retained and do not become quest steps', () => {
    for (const [type, params, expected] of [
        ['QUEST_COND_OPEN_STATE_EQUAL', ['3300', '0'], 0],
        ['QUEST_COND_GROUP_GADGET_STATE_EQUALS', ['235991001', '1001', '201'], 201],
        ['QUEST_COND_GADGET_TALK_STATE_EQUAL', ['1019', '201089001', '2'], 2],
        ['QUEST_COND_EVENT_ITEM_SUBMIT_STATE_EQUAL', ['400101', '1'], 1],
        ['QUEST_COND_EVENT_ITEM_LOCK_STATE_EQUAL', ['4001', '10105', '0'], 0],
    ]) {
        const [condition] = convert([{type, params}]);
        assert.equal(condition.type, 'number');
        assert.equal(condition.value, expected);
        assert.equal(condition.comparison, 'equal');
        assert(!JSON.stringify(condition).includes('QUEST_'));
        const changed = [...params]; changed[changed.length - 1] = '9';
        assert.equal(convert([{type, params: changed}])[0].id, condition.id);
    }
});

test('known quest states map explicitly and unknown states fail', () => {
    const references = new Map([[101, {task: 'fixture', step: 1, title: 'Quest', subtitle: 'Step'}]]);
    const condition = {type: 'QUEST_COND_STATE_EQUAL', params: [101, 3], step_id: 101};
    const states = {QUEST_STATE_NONE: 'unstarted', QUEST_STATE_UNSTARTED: 'unstarted',
        QUEST_STATE_UNFINISHED: 'ongoing', QUEST_STATE_FINISHED: 'finished', QUEST_STATE_FAILED: 'failed'};
    for (const [n, [state, value]] of Object.entries(states).entries()) {
        const c = {...condition, params: [101, n]};
        assert.equal(convert([{...c, state}], '', references)[0].state, value);
        assert.equal(convert([c], '', references)[0].state, value);
    }
    assert.throws(() => convert([{...condition, params: [101, 9]}], '', references), /Unhandled task state/);
    assert.throws(() => convert([{...condition, state: 'QUEST_STATE_FAILED'}], '', references), /Unhandled task state/);
    assert.throws(() => convert([{...condition, state: 'QUEST_STATE_NEW'}], '', references), /Unhandled task state/);
    assert.throws(() => convert([{...condition, state: 'QUEST_STATE_NEW'}]), /Unhandled task state/);
    assert.throws(() => convert([{...condition, type: 'QUEST_COND_OPEN_STATE_EQUAL'}]), /rebuild the upstream task snapshot/);
    assert.throws(() => convert([{...condition, type: 'QUEST_COND_FUTURE_STATE_EQUAL'}]), /Unhandled task step condition/);
});

test('archive raw quest-state predicates agree with enriched unresolved task steps', () => {
    for (const [type, comparison] of Object.entries({QUEST_COND_STATE_EQUAL: 'equal', QUEST_COND_QUEST_STATE_EQUAL: 'equal',
        QUEST_COND_STATE_NOT_EQUAL: 'not_equal', QUEST_COND_QUEST_STATE_NOT_EQUAL: 'not_equal'})) {
        const raw = {type, params: ['101', '3']};
        const [condition] = convert([raw]);
        assert.deepEqual(convert([{...raw, step_id: 101, state: 'QUEST_STATE_FINISHED'}]), [condition]);
        assert.equal(condition.type, 'number');
        assert.equal(condition.value, 3);
        assert.equal(condition.comparison, comparison);
        assert(!JSON.stringify(condition).includes('QUEST_'));
    }
});

test('condition logic is explicit and preserves its source grouping', () => {
    const conditions = Array.from({length: 4}, (_, index) => ({
        type: 'QUEST_COND_LUA_NOTIFY', params: [index],
    }));
    const predicates = {
        '': (a, b, c, d) => a && b && c && d,
        LOGIC_AND: (a, b, c, d) => a && b && c && d,
        LOGIC_OR: (a, b, c, d) => a || b || c || d,
        LOGIC_A_OR_ETCAND: (a, b, c, d) => a || (b && c && d),
        LOGIC_A_AND_ETCOR: (a, b, c, d) => a && (b || c || d),
        LOGIC_A_OR_B_OR_ETCAND: (a, b, c, d) => a || b || (c && d),
        LOGIC_A_AND_B_AND_ETCOR: (a, b, c, d) => a && b && (c || d),
        LOGIC_A_AND_B_OR_ETCAND: (a, b, c, d) => (a && b) || (c && d),
    };
    for (const [logic, predicate] of Object.entries(predicates)) {
        const expression = convert(conditions, logic);
        for (let mask = 0; mask < 16; mask++) {
            const values = conditions.map((_, index) => Boolean(mask & (1 << index)));
            let index = 0;
            const stack = [];
            for (const token of expression) {
                if (typeof token !== 'string') stack.push(values[index++]);
                else { const right = stack.pop(), left = stack.pop(); stack.push(token === 'and' ? left && right : left || right); }
            }
            assert.deepEqual(stack, [predicate(...values)], `${logic} / ${mask}`);
        }
    }
    assert.equal(convert(conditions.slice(0, 1), 'LOGIC_NOT').at(-1), 'not');
    assert.throws(() => convert(conditions, 'LOGIC_NOT'), /requires one condition/);
    for (const list of [[], conditions.slice(0, 1), conditions]) {
        assert.throws(() => convert(list, 'LOGIC_FUTURE'), /Unhandled task condition logic/);
    }
});

test('a source talk with a missing step operand keeps both AND operands without borrowing another talk’s state', () => {
    const named = {type:'QUEST_COND_STATE_EQUAL', params:[7210916, 3]};
    const missing = {type:'QUEST_COND_STATE_EQUAL', params:[]};
    const source = {logic:'LOGIC_AND', conditions:[named, missing]};
    const group = scope => get_task_conditions(source, new Map(), new Map(), 'en', scope);
    const [first, unknown, op] = group(7210924);
    assert.equal(first.value, 3);
    assert.equal(unknown.type, 'boolean'); assert.equal(unknown.subtitle.$t, 'exported.task_condition.incomplete_step');
    assert.equal(op, 'and'); assert.notEqual(unknown.id, group(100)[1].id);
    assert.throws(() => group(undefined), /Missing talk scope/);
});
