const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { lua_opcodes, LuaInspector, read_lua_share_config, read_lua } = require('./lua');
const { bubble_delay_fields, bubble_parameter, get_bubble_rule, get_lua_callback_rule, has_conflicting_bubble_text, bubble_call_identity } = require('./lua_bubble_rules');
function word(op, a = 0, b = 0, c = 0) {
    return (lua_opcodes.indexOf(op) | a << 6 | c << 14 | b << 23) >>> 0;
}
const event = {
    path: '0_0', params: 1, stack: 8, upvalues: [], children: [],
    constants: ['CreateSpeechBubbleTask', 123, 456],
    code: [word('SELF', 1, 0, 256), word('LOADK', 3, 0, 1), word('LOADK', 4, 0, 2),
        word('CALL', 1, 4, 1), word('RETURN', 0, 1)],
};
const root = {
    path: '0', params: 0, stack: 8, upvalues: [[0, 0]], children: [event],
    constants: ['defaultAlias', 'Quest42', 'OnSubFailed4201'],
    code: [word('NEWTABLE'), word('LOADK', 1, 0, 1), word('SETTABLE', 0, 256, 1),
        word('CLOSURE', 1), word('SETTABLE', 0, 258, 1), word('RETURN', 0, 2)],
};
const inspector = new LuaInspector('bubble-fixture', root, new Map());
const shareRoot = { path: '0', params: 0, stack: 2, upvalues: [[0, 0]], children: [],
    constants: ['main_id', 42, 'quest_data'],
    code: [word('SETTABUP', 0, 256, 257), word('NEWTABLE'), word('SETTABUP', 0, 258, 0), word('RETURN', 0, 1)] };
assert.equal(read_lua_share_config('share-fixture', shareRoot)?.id, 42);
assert.equal(read_lua_share_config('share-fixture', { ...shareRoot, code: [word('CALL'), ...shareRoot.code] }), undefined);
assert.equal(read_lua_share_config('share-fixture', { ...shareRoot, code: [word('JMP'), ...shareRoot.code] }), undefined);
const globalEvent = { ...event, upvalues: [[0, 0]], constants: ['CreateSpeechBubbleTask', 'NpcID', 456],
    code: [word('SELF', 1, 0, 256), word('GETTABUP', 3, 0, 257), word('LOADK', 4, 0, 2),
        word('CALL', 1, 4, 1), word('RETURN', 0, 1)] };
const globalRoot = { ...root, children: [globalEvent], constants: [...root.constants, 'NpcID', 123],
    code: [word('SETTABUP', 0, 259, 260), ...root.code] };
const globalInspector = new LuaInspector('global-fixture', globalRoot, new Map(), new Map(), true);
globalInspector.load();
assert.equal(globalInspector.inspect('OnSubFailed4201', 'speech_bubble')[0].args[0], 123);
const isolatedInspector = new LuaInspector('isolated-fixture', { ...globalRoot, code: root.code }, new Map(), new Map(), true);
isolatedInspector.load();
assert.deepEqual(isolatedInspector.inspect('OnSubFailed4201', 'speech_bubble')[0].args[0], { reference: '_G.NpcID' }, 'initialized globals must never leak between actors');
const guardedInspector = new LuaInspector('guarded-global-fixture', { ...globalRoot,
    code: [word('TEST', 0, 0, 0), word('JMP', 0, 256, 0), ...globalRoot.code] }, new Map(), new Map(), true);
guardedInspector.load();
assert.deepEqual(guardedInspector.inspect('OnSubFailed4201', 'speech_bubble')[0].args[0], { reference: '_G.NpcID' }, 'conditional initialization must not turn a possible NPC assignment into a definite one');
const runtimeEvent = { ...globalEvent, constants: [...globalEvent.constants, 999],
    code: [word('SETTABUP', 0, 257, 259), ...globalEvent.code] };
const runtimeInspector = new LuaInspector('runtime-global-fixture', { ...globalRoot, children: [runtimeEvent] }, new Map(), new Map(), true);
runtimeInspector.load();
assert.deepEqual(runtimeInspector.inspect('OnSubFailed4201', 'speech_bubble')[0].args[0], { reference: '_G.NpcID' }, 'a runtime-writable global must not be exported as its initial NPC value');
inspector.load();
assert.deepEqual(inspector.inspect('OnSubFailed4201'), []);
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble').map(call => [call.method, call.args]), [['CreateSpeechBubbleTask', [123, 456]]]);
// One branch returns; only the other branch may register the bubble.
event.code = [word('TEST', 0, 0, 0), word('JMP', 0, 256, 1), word('RETURN', 0, 1), ...event.code];
assert.equal(inspector.inspect('OnSubFailed4201', 'speech_bubble')[0].guards.length, 1);
event.code = [word('RETURN', 0, 1), ...event.code];
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble'), []);
// Unknown native closure arguments are not assumed to execute.
event.code = [word('SELF', 1, 0, 259), word('CLOSURE', 3), word('CALL', 1, 3, 1), word('RETURN', 0, 1)];
event.constants[3] = 'UnknownNativeCallback';
event.children = [{ ...event, path: '0_0_0', children: [], constants: ['TriggerNpcSpeechBubble', 123, 456],
        code: [word('SELF', 1, 0, 256), word('LOADK', 3, 0, 1), word('LOADK', 4, 0, 2),
            word('CALL', 1, 4, 1), word('RETURN', 0, 1)] }];
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble'), []);
event.constants[3] = 'ActionSafeCall';
const safe = inspector.inspect('OnSubFailed4201', 'speech_bubble');
assert.equal(safe.length, 1);
assert.equal(safe[0].callbacks?.[0].method, 'ActionSafeCall');
assert.equal(safe[0].callbacks?.[0].kind, 'safe_call');
// A similar-looking name is not a verified native callback contract.
event.constants[3] = 'ArbitraryNarratorTask';
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble'), []);
event.constants[3] = 'NarratorOnlyTaskByDataWithPriority';
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble'), []);
// NarratorTask has pause/resume arguments BEFORE its fourth-argument completion callback.
event.constants = ['NarratorTask', {}, 16, 8];
event.code = [word('SELF', 1, 0, 256), word('LOADK', 3, 0, 1), word('LOADK', 4, 0, 2),
    word('LOADK', 5, 0, 3), word('CLOSURE', 6), word('CALL', 1, 6, 1), word('RETURN', 0, 1)];
const completion = inspector.inspect('OnSubFailed4201', 'speech_bubble');
assert.equal(completion.length, 1);
assert.equal(completion[0].callbacks?.[0].argument, 3);
assert.equal(completion[0].callbacks?.[0].kind, 'narration_finish');
assert.equal(completion[0].after, 'bubble-fixture:0_0:5');
event.constants = ['CallDelay', { reference: 'runtimeDelay' }];
event.code = [word('SELF', 1, 0, 256), word('LOADK', 3, 0, 1), word('CLOSURE', 4),
    word('CALL', 1, 4, 1), word('RETURN', 0, 1)];
assert.equal(inspector.inspect('OnSubFailed4201', 'speech_bubble')[0].delay_unknown, true);
event.constants[1] = 2.5;
const delayed = inspector.inspect('OnSubFailed4201', 'speech_bubble')[0];
assert.equal(delayed.delay, 2.5);
assert.equal(delayed.delay_unknown, undefined);
event.constants[1] = -1;
assert.equal(inspector.inspect('OnSubFailed4201', 'speech_bubble')[0].delay_unknown, true);
assert.deepEqual(bubble_delay_fields({ delay: 2.5, delay_unknown: true }), { delay_unknown: true });
assert.deepEqual(bubble_delay_fields({ delay: 0 }), {});
assert.deepEqual(bubble_parameter(Infinity), { unknown: true });
assert.equal(get_bubble_rule('constructor'), undefined);
assert.equal(get_lua_callback_rule('constructor', 'speech_bubble'), undefined);
assert.equal(get_bubble_rule('StopQuestSpeechBubbleByNpc')?.scope, 'quest');
assert.equal(get_bubble_rule('ClearNpcSpeechBubble')?.scope, 'npc');
assert.equal(has_conflicting_bubble_text([{ content: '相同文本' }, { content: '相同文本' }]), false);
assert.equal(has_conflicting_bubble_text([{ content: '同号甲' }, { content: '同号乙' }]), true);
const identity = { method: 'CreateSpeechBubbleTask', args: [123, 456], delay: 0,
    guards: [{ id: 'b', value: false }, { id: 'a', value: true }] };
assert.equal(bubble_call_identity(identity), bubble_call_identity({ ...identity, guards: [...identity.guards].reverse() }));
assert.notEqual(bubble_call_identity(identity), bubble_call_identity({ ...identity, args: [124, 456] }));
event.constants = ['ClearSpeechBubbleTask'];
event.children = [];
event.code = [word('SELF', 1, 0, 256), word('CALL', 1, 2, 1), word('RETURN', 0, 1)];
assert.deepEqual(inspector.inspect('OnSubFailed4201', 'speech_bubble').map(call => [call.method, call.args]), [['ClearSpeechBubbleTask', []]]);
const lua = process.env.GENSHIN_LUA_PATH;
if (lua && fs.existsSync(path.join(lua, '23982.luac'))) {
    const share = read_lua_share_config('23982.luac', read_lua(path.join(lua, '23982.luac')));
    assert.equal(share?.id, 398);
    assert.equal(share?.data.QuestData['39805'].npcs[1].id, 140901);
}
console.log('Bubble checks passed');
