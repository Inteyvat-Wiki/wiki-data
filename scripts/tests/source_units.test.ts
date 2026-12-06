import test from 'node:test';
import assert from 'node:assert/strict';
import { ConvertRaw } from '../../src/utils/convert_raw';

test('stat units are explicit; an unknown property must not silently become a flat value', () => {
    assert.equal(ConvertRaw.stat_unit('FIGHT_PROP_ELEMENT_MASTERY'), 'flat');
    assert.equal(ConvertRaw.stat_unit('FIGHT_PROP_CRITICAL_HURT'), 'percent');
    assert.throws(() => ConvertRaw.stat_unit('FIGHT_PROP_NEW' as never), /Unmapped stat unit: FIGHT_PROP_NEW/);
});

test('new food kinds cannot be treated as either a normal recipe or a specialty', () => {
    assert.equal(ConvertRaw.food_kind('NORMAL'), 'normal');
    assert.equal(ConvertRaw.food_kind('SPECIALTY'), 'specialty');
    assert.throws(() => ConvertRaw.food_kind('NEW_FOOD' as never), /Unmapped food kind: NEW_FOOD/);
});
