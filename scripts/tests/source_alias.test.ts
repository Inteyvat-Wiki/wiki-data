import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue_filename, parse_source_alias, task_reference_ids, validate_task_sources } from '../../src/utils/source_alias';

test('one primary page per complete quest file; bare references are independent of directory order', () => {
    const primary = {id: 'primary', source: 'Quest 3'}, explicit = {id: 'copy', source: 'Quest 3, File 3'};
    const a = {id: 'other', source: 'Quest 3, File 999'}, b = {id: 'another', source: 'Quest 3, File 888'};
    assert.throws(() => validate_task_sources([primary, explicit]), /Duplicate task source Quest 3, File 3: primary \/ copy/);
    validate_task_sources([primary, a, b]);
    assert.equal(task_reference_ids([a]).get(3), 'other');
    assert.equal(task_reference_ids([a, b]).has(3), false);
    for (const entries of [[a, primary, b], [primary, b, a], [a, b, primary]]) {
        assert.equal(task_reference_ids(entries).get(3), 'primary');
    }
});

test('classic filenames preserve word boundaries, historic spellings and upstream duplicate suffixes', () => {
    for (const [folder, page, file] of [
        ['weapons', 'a_b', 'a_b'], ['materials', 'key_sigil-0', 'key_sigil'],
        ['materials', 'key_sigil-2', 'key_sigil-02'], ['characters', 'lanyan', 'lan_yan'],
        ['materials', 'lanyan', 'lanyan'], ['constellations', 'lumine_geo', 'travelergeo'],
        ['stories', 'aether_geo', 'aether'],
    ] as const) assert.equal(catalogue_filename(folder, page), file);
});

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
