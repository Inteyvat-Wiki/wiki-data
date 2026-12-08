import assert from 'node:assert/strict';
import test from 'node:test';
import tasks from '../../src/data/tasks';
import questItems from '../../src/data/quest_items';
import readables from '../../src/data/readables';
import chapters from '../../src/data/chapters';
import { CatalogueDocument } from '../../src/catalogue_updates/document';
import { compareVersions } from '../../src/catalogue_updates/version';
import { catalogue_periods, earliest_period, newest_period_first, read_catalogue_periods } from '../../src/utils/catalogue_periods';
import { character_display_positions } from '../../src/utils/character_order';
import { named_entries } from '../../src/utils/page';

test('world quest periods go newest first without reversing same-period series and standalone tasks', () => {
    const periods = catalogue_periods('tasks', 'world_quests');
    const original = Object.keys(tasks.world_quests);
    const displayed = newest_period_first(original, id => periods.get(id));
    assert.notDeepEqual(displayed, original);
    assert.deepEqual([...new Set(displayed.map(id => periods.get(id)))], [...new Set(periods.values())].sort((a, b) => compareVersions(b, a)));
    for (const version of new Set(periods.values())) {
        assert.deepEqual(displayed.filter(id => periods.get(id) === version), original.filter(id => periods.get(id) === version));
    }
});

test('the former hidden placeholder is listed under its 7.2 story and chapter', () => {
    const id = 'hatred_and_the_throne_of_those_who_hate';
    const sequel = 'kristallblight_echoes';
    const periods = catalogue_periods('tasks', 'world_quests');
    assert.equal(tasks.world_quests[id], 'Quest 77114');
    assert.equal(periods.get(id), '7.2');
    const order = Object.keys(tasks.world_quests);
    assert.equal(order[order.indexOf(id) + 1], sequel);
    const group = 'an_ancient_song_of_flowing_crystal_and_stone_chests';
    assert.equal(chapters.world_quests[group].at(-1), 'a_mirror_that_reflects_the_foe');
    assert.equal(catalogue_periods('chapters', 'world_quests').get(group), '7.2');
});

test('verified placeholders do not determine the period of the finished entry', () => {
    const world = catalogue_periods('tasks', 'world_quests');
    for (const id of Object.keys(tasks.world_quests).filter(id => id.startsWith('leroy_')))
        assert.equal(world.get(id), '4.3');
    assert.equal(world.get('priorities_first'), '6.0');
    assert.equal(world.get('priorities_first_afterword'), '6.5');
    assert.equal(world.get('quest_72219'), '2.1');
    assert.equal(world.get('quest_72220'), '2.1');
    assert.equal(catalogue_periods('tasks', 'archon_quests').get('the_servants_path'), '2.1');
    assert.equal(catalogue_periods('readables').get('marionettes_notebook'), '6.3');
    assert.equal(world.get('game_of_the_rich'), '4.1');
});

test('quest item page members and covers are unchanged, and the latest readable period comes first', () => {
    const periods = catalogue_periods('quest_items');
    const sorted = Object.fromEntries(newest_period_first(Object.entries(questItems), ([id]) => periods.get(id)));
    const originalPages = new Map(named_entries(questItems).map(page => [page.id, page]));
    const sortedPages = named_entries(sorted);
    assert.notEqual(sortedPages[0]!.id, Object.keys(questItems)[0]);
    for (const page of sortedPages) assert.deepEqual(page, originalPages.get(page.id));

    const readablePeriods = catalogue_periods('readables');
    const ids = Object.keys(readables);
    const ordered = newest_period_first(ids, id => readablePeriods.get(id));
    assert(ordered.findIndex(id => readablePeriods.get(id) === '7.1') < ordered.findIndex(id => readablePeriods.get(id) === '1.0'));
    assert.deepEqual(ordered.filter(id => readablePeriods.get(id) === '7.1'), ids.filter(id => readablePeriods.get(id) === '7.1'));
});

test('character-linked lists use the displayed character order', () => {
    assert.deepEqual([...character_display_positions([12, 23, 34])], [[34, 0], [23, 1], [12, 2]]);
});

test('versioned appends start a new period and neither nested nor inline comments change the list period', () => {
    const original = `const data = {
    // #region readables:7.2 7.2 前后
    old: {
        // #region readables:1.5
        item: 'Document 1',
        // #endregion readables:1.5
    }, // #region readables:9.9
    next: 'Document 2',
    // #endregion readables:7.2
    undated: 'Document 3',
};
export default data;
`;
    const document = new CatalogueDocument(original, 'readables.js');
    const updated = document.append(['first', 'second'].map((key, index) => ({ key, version: '7.10', path: [],
        value: `Document ${index + 4}`, identity: key, matches: [], comment: key })), undefined, true);
    assert.equal(updated.match(/\/\/ #region readables:7\.10/g)?.length, 1);
    assert.equal(updated.match(/\/\/ #endregion readables:7\.10/g)?.length, 1);
    const periods = read_catalogue_periods(updated);
    assert.deepEqual([...periods], [['old', '7.2'], ['next', '7.2'], ['first', '7.10'], ['second', '7.10']]);
    assert.deepEqual(newest_period_first(['old', 'next', 'undated', 'first', 'second'], id => periods.get(id)),
        ['first', 'second', 'old', 'next', 'undated']);
    assert.equal(earliest_period(['7.2', '1.x', 'invalid', '7.10']), '1.0');
});
