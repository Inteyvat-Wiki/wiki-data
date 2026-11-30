import test from 'node:test';
import assert from 'node:assert/strict';
import { parse_source_alias } from '../src/utils/source_alias';

test('source aliases share one exact parser and retain large file IDs as strings', () => {
    assert.deepEqual(parse_source_alias('Quest 7031, File 16072349837766113727'),
        {kind: 'Quest', id: 7031, file: '16072349837766113727'});
    for (const kind of ['Quest', 'QuestItem', 'Book', 'Document', 'NPC']) {
        assert.deepEqual(parse_source_alias(`${kind} 12`), {kind, id: 12});
    }
    for (const value of [undefined, 1, '', 'Quest 0', 'Quest 01', 'Quest 1 ', 'Quest 1, File 01',
        'Quest 1, File unknown', 'Quest 9007199254740993', 'Book 1, File 1', 'QuestItem 1, File 2']) {
        assert.equal(parse_source_alias(value), undefined, String(value));
    }
});
