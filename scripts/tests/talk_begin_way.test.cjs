const test = require('node:test');
const assert = require('node:assert/strict');
const {talk_begin_way} = require('../../src/utils/dialogue.ts');

test('an absent talk begin mode is different from an unmapped source value', () => {
    assert.equal(talk_begin_way('TALK_BEGIN_AUTO', 42), 'auto');
    assert.equal(talk_begin_way('TALK_BEGIN_MANUAL', 42), 'manual');
    for (const missing of ['', undefined, null]) assert.equal(talk_begin_way(missing, 42), null);
    assert.throws(() => talk_begin_way('TALK_BEGIN_NEW', 42), /42: TALK_BEGIN_NEW/);
});
