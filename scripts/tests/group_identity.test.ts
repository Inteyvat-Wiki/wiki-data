import assert from 'node:assert/strict';
import test from 'node:test';
import { get_book_groups } from '../../src/book';
import { typed_entries } from '../../src/utils/page';

test('material page ID survives member replacement, reordering and addition', () => {
    for (const items of [['a','b'], ['b','a'], ['a','b','c'], ['new']]) {
        const [group, ...members] = typed_entries({forge: [{id: 'fixed-group', items}]});
        assert.equal(group!.id, 'fixed-group');
        assert.deepEqual(group!.items, items);
        assert.deepEqual(members.map(m => m.id), items);
    }
});

test('book set IDs survive renamed, reordered and homonymous sets; collisions are not silently renumbered', () => {
    const book = (setId: number, setName: string, sortOrder: number, filename = 'volume_' + setId) =>
        ({filename, data: {setId, setName, sortOrder, codexId: setId}});
    const pins = {1: 'historic_id'};
    const before = get_book_groups([book(1, 'Old title', 1)], pins);
    const after = get_book_groups([book(1, 'Renamed', 9), book(2, 'Renamed', 1)], pins);
    assert.equal(before[0]!.id, 'historic_id');
    assert.deepEqual(after.map(g => [g.setId, g.id]), [[2, 'book_set-2'], [1, 'historic_id']]);
    assert.throws(() => get_book_groups([book(1, 'Title', 1, 'historic_id')], pins), /collision/);
    assert.throws(() => get_book_groups([book(1, 'X', 1), book(2, 'Y', 2)], {1: 'same', 2: 'same'}), /collision/);
});
