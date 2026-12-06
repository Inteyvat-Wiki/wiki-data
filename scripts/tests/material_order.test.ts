import test from 'node:test';
import assert from 'node:assert/strict';
import {typed_entries} from '../../src/utils/page';
import {sort_material_entries} from '../../src/utils/material_order';

test('archive order sorts within categories without changing category order or entry metadata', () => {
    const entries = typed_entries({develop: ['later', 'earlier'], wood: ['wood']});
    const before = structuredClone(entries), ranks: Record<string, number> = {later: 30, earlier: 10, wood: 0};
    const sorted = sort_material_entries(entries, (_type, id) => ranks[id]);
    assert.deepEqual(sorted.map(entry => entry.id), ['earlier', 'later', 'wood']);
    assert.deepEqual(entries, before);
    assert.strictEqual(sorted[0], entries[1]);
});

test('group position is its earliest archive member, not the first or representative member', () => {
    const entries = typed_entries({develop: ['single', {id: 'last-group', items: ['first', 'last']}]});
    const ranks: Record<string, number> = {single: 10, first: 40, last: 5};
    const sorted = sort_material_entries(entries, (_type, id) => ranks[id]);
    assert.deepEqual(sorted.map(entry => entry.id), ['last-group', 'first', 'last', 'single']);
    assert.deepEqual(sorted[0]!.items, ['first', 'last']);
    assert.deepEqual(sorted[1]!.related_items, ['last']);
    assert.deepEqual(sorted[2]!.related_items, ['first']);
    assert.deepEqual(sorted.map(entry => entry.show), [true, false, false, true]);
});

test('group anchor uses any known member; unordered groups and ties are stable at the category tail', () => {
    const entries = typed_entries({develop: [{id: 'known-group', items: ['unknown', 'known']}, 'same', {id: 'no_two-group', items: ['no_one', 'no_two']}, 'also_missing', 'first']});
    const ranks: Record<string, number | undefined> = {known: 20, same: 20, first: 1};
    const sorted = sort_material_entries(entries, (_type, id) => ranks[id]);
    assert.deepEqual(sorted.filter(entry => entry.show).map(entry => entry.id),
        ['first', 'known-group', 'same', 'no_two-group', 'also_missing']);
});

test('zero is a valid archive order; invalid values cannot become sorting positions', () => {
    const entries = typed_entries({forge: ['negative', 'fraction', 'infinite', 'nan', 'zero', 'one']});
    const ranks: Record<string, number> = {negative: -1, fraction: 0.5, infinite: Infinity, nan: NaN, zero: 0, one: 1};
    assert.deepEqual(sort_material_entries(entries, (_type, id) => ranks[id]).map(entry => entry.id),
        ['zero', 'one', 'negative', 'fraction', 'infinite', 'nan']);
});

test('no archive data preserves the maintained order, including the entire food category', () => {
    const entries = typed_entries({forge: ['one', {id: 'three-group', items: ['two', 'three']}], food: ['dish_b', 'dish_a']});
    assert.deepEqual(sort_material_entries(entries, () => undefined), entries);
    assert.deepEqual(sort_material_entries([], () => undefined), []);
});

test('standalone compatibility pages cannot silently attach to a different category', () => {
    const entries = typed_entries({forge: ['one']});
    assert.throws(() => sort_material_entries([{...entries[0]!, show: false}], () => 1), /Orphan/);
    assert.throws(() => sort_material_entries([entries[0]!, {...entries[0]!, show: false, type: 'wood'}], () => 1), /Orphan/);
});

test('equal-rank food sorts ordinary before specialty without sorting missing ranks or other categories by type', () => {
    const entries = typed_entries({food: ['special', 'normal', 'next', 'missing_special', 'missing_normal']});
    const ranks: Record<string, number> = {special: 10, normal: 10, next: 20};
    const sorted = sort_material_entries(entries, (_type, id) => ranks[id], (_type, id) => id.includes('special') ? 1 : 0);
    assert.deepEqual(sorted.map(entry => entry.id), ['normal', 'special', 'next', 'missing_special', 'missing_normal']);
    assert.deepEqual(sort_material_entries(entries, () => undefined, () => 1), entries);
});

test('food group tie-break belongs to its earliest ranked member, never a later normal member', () => {
    const entries = typed_entries({food: [{id: 'earlier_special-group', items: ['later_normal', 'earlier_special']}, 'single_normal']});
    const ranks: Record<string, number> = {later_normal: 20, earlier_special: 10, single_normal: 10};
    const sorted = sort_material_entries(entries, (_type, id) => ranks[id], (_type, id) => id.includes('special') ? 1 : 0);
    assert.deepEqual(sorted.map(entry => entry.id), ['single_normal', 'earlier_special-group', 'later_normal', 'earlier_special']);
    assert.deepEqual(sorted[1]!.items, ['later_normal', 'earlier_special']);
});
