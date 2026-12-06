import test from 'node:test';
import assert from 'node:assert/strict';
import {CatalogueDocument} from '../../src/catalogue_updates/document';
import {planCatalogue} from '../../src/catalogue_updates/planner';
import {adapters} from '../../src/catalogue_updates';
import {materialCatalogueOrder, bookCatalogueOrder, livingBeingCatalogueOrder} from '../../src/catalogue_updates/categories/catalogue_order';
import materials from '../../src/catalogue_updates/categories/materials';
import livingBeings from '../../src/catalogue_updates/categories/living_beings';
import books from '../../src/catalogue_updates/categories/books';
import misc from '../../src/catalogue_updates/categories/misc';
import serenitea from '../../src/catalogue_updates/categories/serenitea';
import tcg from '../../src/catalogue_updates/categories/tcg';
import miliastra from '../../src/catalogue_updates/categories/miliastra';
import outfits from '../../src/catalogue_updates/categories/outfits';
import {readLanguage} from '../../src/catalogue_updates/source';
import type {QueryFunction} from '@inteyvat-wiki/genshin-db';
import type {AdapterContext, BilingualRecord, CatalogueAdapter, DirectoryValue, EntryProposal, SourceFolder, SourceRecord} from '../../src/catalogue_updates/types';

const entry = (value: string, extra: Partial<EntryProposal> = {}): EntryProposal => ({
    path: [], value, identity: value, matches: [value], comment: '新增', version: '7.2', ...extra,
});
const fixture = (entries: EntryProposal[], ranks?: Record<string, number>): CatalogueAdapter => ({
    category: 'example', file: 'example.js', folders: [], collect: () => ({entries, issues: []}),
    ...(ranks ? {ordering: () => (_path, value) => typeof value === 'string' && ranks[value] !== undefined ? [ranks[value]!] : undefined} : {}),
});
const wrap = (value: string) => `const data = ${value};\nexport default data;\n`;
const value = (source: string) => new CatalogueDocument(source, 'example.js').value;
const empty = () => [];
function row(english: SourceRecord, chinese: Partial<SourceRecord> = {}): BilingualRecord {
    return {english, chinese: {...english, ...chinese}, identity: `${english.id ?? english.name}`};
}
function context(directory: DirectoryValue, records: Partial<Record<SourceFolder, BilingualRecord[]>>): AdapterContext {
    return {directory, records: folder => records[folder] ?? [], contains: () => false};
}

test('directories without an insertion rule keep tail appending', () => {
    assert.deepEqual(adapters.filter(adapter => adapter.ordering).map(adapter => adapter.category), ['materials', 'living_beings', 'geographies', 'books', 'serenitea', 'tcg', 'miliastra', 'misc', 'outfits']);
    assert.deepEqual(value(planCatalogue(fixture([entry('earlier')]), wrap('["later"]'), '7.1', empty).after), ['later', 'earlier']);
});

test('new outfits follow their last maintained same-character entry, or append without an existing outfit', () => {
    const source = wrap('{character: { first: 1, existing_group: { other: 2, second: 3 }, last: 4 }, weapon: {}, glider: { existing_glider: 11 }}');
    const costume = (id: number, name: string, characterId: number, version = '7.1', zh = characterId) =>
        row({id, name, characterId, version}, {characterId: zh});
    const rows = [
        costume(1, 'First', 101), costume(2, 'Other', 102), costume(3, 'Second', 101), costume(4, 'Last', 103),
        costume(9, 'Existing Owner', 101, '7.3'), costume(10, 'Tail Owner', 103, '7.2'),
        costume(8, 'New Owner', 104, '7.2'), costume(6, 'Another Owner', 105, '7.3'),
        costume(7, 'New Owner Again', 104, '7.4'), costume(5, 'Conflicting Owner', 101, '7.4', 102),
    ];
    const plan = planCatalogue(outfits, source, '7.1', folder => folder === 'outfits' ? rows :
        folder === 'windgliders' ? [row({id: 10, name: 'New Glider', version: '7.2'})] : []);
    const actual = value(plan.after) as Record<string, DirectoryValue>;
    const character = actual.character as Record<string, DirectoryValue>;
    assert.deepEqual(Object.keys(character), ['first', 'existing_group', 'existing_owner', 'last', 'tail_owner',
        'new_owner', 'new_owner_again', 'another_owner', 'conflicting_owner']);
    assert.deepEqual(Object.values(character.existing_group!), [2, 3]);
    assert.deepEqual(Object.values(actual.glider!), [11, 10]);
});

test('companions insert by the maintained character order, before unlinked companions', () => {
    const relation = (id: number) => [{category: 'character', role: 'character', source_id: id}];
    const records = [row({id: 21, name: 'Amber'}), row({id: 15, name: 'Kaeya'}), row({id: 6, name: 'Lisa'})];
    const companion = (id: number, name: string, avatar: number | undefined, version = '7.1') => row({
        id: `companion-${id}`, type: 'companion', name, version, relations: avatar === undefined ? [] : relation(avatar),
    });
    const companions = [companion(2, 'Amber', 21), companion(1, 'Lisa', 6), companion(4, 'Paimon', undefined),
        companion(3, 'Kaeya', 15, '7.2')];
    const plan = planCatalogue(serenitea, wrap('{companion: {amber: "companion-2", lisa: "companion-1", paimon: "companion-4"}}'),
        '7.1', folder => folder === 'serenitea' ? companions : folder === 'characters' ? records : []);
    assert.deepEqual(Object.values((value(plan.after) as Record<string, DirectoryValue>).companion!),
        ['companion-2', 'companion-3', 'companion-1', 'companion-4']);
});

test('living beings insert by Codex rank and stay inside their source subtype comment regions', () => {
    const source = wrap(`{enemy: [
        // #region enemy_elemental
        "old_elemental",              // 原注释甲
        // #endregion enemy_elemental
        // #region enemy_hilichurl
        "old_hilichurl",              // 原注释乙
        // #endregion enemy_hilichurl
    ], animal: [
        // #region animal_bird
        "old_bird"                    // 原注释丙
        // #endregion animal_bird
    ]}`);
    const elemental = 'CODEX_SUBTYPE_ELEMENTAL', hilichurl = 'CODEX_SUBTYPE_HILICHURL', bird = 'SUBTYPE_AVIARY';
    const record = (name: string, id: number, sortOrder: number, categoryType: string, version = '7.2', chinese = {}) =>
        row({name, id, sortOrder, categoryType, version}, chinese);
    const rows = {enemies: [record('Old Elemental', 20, 10, elemental, '7.1'),
        record('New Earlier Elemental', 60, 3, elemental), record('New Later Elemental', 10, 20, elemental),
        record('Old Hilichurl', 90, 1001, hilichurl, '7.1'), record('New Hilichurl', 80, 1001, hilichurl)],
        animals: [record('Old Bird', 100, 10001, bird, '7.1'), record('New Bird', 110, 10002, bird)]};
    const plan = planCatalogue(livingBeings, source, '7.1', folder => rows[folder as keyof typeof rows] ?? []);
    const after = plan.after;
    assert.deepEqual(JSON.parse(JSON.stringify(value(after))), {
        enemy: ['new_earlier_elemental', 'old_elemental', 'new_later_elemental', 'new_hilichurl', 'old_hilichurl'],
        animal: ['old_bird', 'new_bird'],
    });
    assert(after.indexOf('"new_later_elemental"') < after.indexOf('// #endregion enemy_elemental'));
    assert(after.indexOf('"new_hilichurl"') > after.indexOf('// #region enemy_hilichurl'));
    assert(after.indexOf('"new_bird"') < after.indexOf('// #endregion animal_bird'));
    assert(after.includes('"old_bird",                   // 原注释丙'));
    assert.equal(planCatalogue(livingBeings, after, '7.1', folder => rows[folder as keyof typeof rows] ?? []).after, after);
});

test('living beings require an unambiguous bilingual Codex rank and numeric identity', () => {
    const order = livingBeingCatalogueOrder(context({}, {enemies: [
        row({name: 'Equal', id: 25, sortOrder: 3}),
        row({name: 'Different Rank', id: 25, sortOrder: 4}, {sortOrder: 5}),
        row({name: 'Different Id', id: 25, sortOrder: 6}, {id: 24}),
        row({name: 'No Rank', id: 27}),
        row({name: 'Duplicate', id: 28, sortOrder: 8}), row({name: 'Duplicate', id: 29, sortOrder: 9}),
    ]}));
    assert.deepEqual(order(['enemy'], 'equal'), [3, 25]);
    for (const name of ['different_rank', 'different_id', 'no_rank', 'duplicate']) assert.equal(order(['enemy'], name), undefined);
    assert.equal(order(['animal'], 'equal'), undefined);
});

test('archive insertions share furniture ID, card rank and the separate suit fallback for unranked costumes', () => {
    const sourceRow = (id: string, name: string, extra: Partial<SourceRecord> = {}) => row({id, name, type: id.split('-')[0], version: '7.2', ...extra});
    const suit = (id: string) => [{category: 'miliastra', role: 'suit', id}];
    for (const [adapter, type, rows, expected] of [
        [serenitea, 'furniture', [sourceRow('furniture-10', 'Old'), sourceRow('furniture-2', 'Early'), sourceRow('furniture-99', 'Late')],
            ['furniture-2', 'furniture-10', 'furniture-99']],
        [tcg, 'card', [sourceRow('card-10', 'Old', {sortOrder: 20}), sourceRow('card-99', 'Early', {sortOrder: 5}), sourceRow('card-2', 'Late', {sortOrder: 30})],
            ['card-99', 'card-10', 'card-2']],
        [miliastra, 'costume', [sourceRow('costume-10', 'Old', {relations: suit('suit-10')}), sourceRow('costume-99', 'First', {sortOrder: 61001}),
            sourceRow('costume-33', 'Suit Early', {relations: suit('suit-20')}), sourceRow('costume-2', 'Unknown'),
            sourceRow('suit-10', 'A', {sortOrder: 23, version: '1.x'}), sourceRow('suit-20', 'B', {sortOrder: 5, version: '1.x'})],
            ['costume-99', 'costume-33', 'costume-10', 'costume-2']],
        [misc, 'profile_frame', [sourceRow('profile_frame-10', 'Old', {sortOrder: 20}), sourceRow('profile_frame-99', 'Early', {sortOrder: 5})],
            ['profile_frame-99', 'profile_frame-10']],
    ] as const) {
        const source = wrap(`{${type}: {old: "${type}-10"}, suit: {a: "suit-10", b: "suit-20"}}`);
        const plan = planCatalogue(adapter, source, '7.1', () => rows);
        assert.deepEqual(Object.values((value(plan.after) as Record<string, DirectoryValue>)[type]!), expected);
    }
});

test('misc inserts only achievements and collections by bilingual source order and retains object comments', () => {
    const source = wrap(`{achievement: {
        "old": "achievement-20",                       // 旧成就
        // #endregion achievement
    }, achievement_group: {old_group: "achievement_group-1"}, namecard: {old_card: "namecard-1"}}`);
    const record = (type: string, id: number, name: string, sortOrder: number, version = '1.x', chinese: Partial<SourceRecord> = {}) =>
        row({type, id: `${type}-${id}`, name, sortOrder, version}, chinese);
    const rows = [record('achievement', 20, 'Old', 2), record('achievement', 10, 'Tie', 2, '7.3'),
        record('achievement', 30, 'New', 1, '7.2'), record('achievement', 40, 'Disagree', 0, '7.2', {sortOrder: 9}),
        record('achievement_group', 1, 'Old Group', 2), record('achievement_group', 0, 'New Group', 1, '7.2'),
        record('namecard', 1, 'Old Card', 2), record('namecard', 2, 'New Card', 1, '7.2')];
    const plan = planCatalogue(misc, source, '7.1', () => rows);
    assert.deepEqual(JSON.parse(JSON.stringify(value(plan.after))), {
        achievement: {new: 'achievement-30', tie: 'achievement-10', old: 'achievement-20', disagree: 'achievement-40'},
        achievement_group: {new_group: 'achievement_group-0', old_group: 'achievement_group-1'},
        namecard: {old_card: 'namecard-1', new_card: 'namecard-2'},
    });
    assert.deepEqual(Object.keys((value(plan.after) as Record<string, DirectoryValue>).achievement!), ['new', 'tie', 'old', 'disagree']);
    assert.deepEqual(Object.keys((value(plan.after) as Record<string, DirectoryValue>).achievement_group!), ['new_group', 'old_group']);
    assert.deepEqual(Object.keys((value(plan.after) as Record<string, DirectoryValue>).namecard!), ['old_card', 'new_card']);
    assert(plan.after.includes('"old": "achievement-20",                       // 旧成就'));
    assert(plan.after.indexOf('"disagree"') < plan.after.indexOf('// #endregion achievement'));
    assert.equal(planCatalogue(misc, plan.after, '7.1', () => rows).after, plan.after);
});

test('source insertion merges positions without reprinting existing aligned comments', () => {
    const source = wrap('[\n    "ten",                         // 原注释甲\n    "thirty",                      // 原注释乙\n    "old_unknown",                 // 原注释丙\n]');
    const adapter = fixture([entry('twenty'), entry('five', {version: '7.10'}), entry('same'), entry('new_unknown')],
        {five: 5, ten: 10, same: 10, twenty: 20, thirty: 30});
    const plan = planCatalogue(adapter, source, '7.1', empty);
    assert.deepEqual(value(plan.after), ['five', 'ten', 'same', 'twenty', 'thirty', 'old_unknown', 'new_unknown']);
    assert.deepEqual(plan.additions.map(entry => entry.value), ['five', 'same', 'twenty', 'new_unknown']);
    const oldLines = source.split('\n').filter(line => line.includes('//'));
    for (const line of oldLines) assert(plan.after.includes(line));
    assert(plan.after.split('\n').filter(line => line.includes('//')).every(line => line.indexOf('//') === oldLines[0]!.indexOf('//')));
    assert.equal(planCatalogue(adapter, plan.after, '7.1', empty).after, plan.after);
});

test('head and tail insertion into inline arrays repairs only required commas', () => {
    const adapter = fixture([entry('early'), entry('late')], {early: 1, middle: 2, late: 3});
    for (const source of [wrap('["middle"]'), wrap('[ "middle" ]'), wrap('[]')]) {
        const after = planCatalogue(adapter, source, '7.1', empty).after;
        assert.deepEqual(value(after), source.includes('middle') ? ['early', 'middle', 'late'] : ['early', 'late']);
    }
    const onlyHead = planCatalogue(fixture([entry('early')], {early: 1, middle: 2}), wrap('["middle"]'), '7.1', empty).after;
    assert.deepEqual(value(onlyHead), ['early', 'middle']);
    assert(onlyHead.includes('"middle"]'));
});

test('insertion between same-line manual groups never inserts into a group or leaves trailing whitespace', () => {
    const source = wrap('{group: [\n        [\n            "first", // 第一组\n        ], [\n            "last", // 第二组\n        ],\n    ]}');
    const rank = {first: 1, middle: 2, last: 3};
    const adapter = fixture([entry('middle', {path: ['group']})]);
    adapter.ordering = () => (_path, input) => {
        const name = Array.isArray(input) ? input[0] : input;
        return typeof name === 'string' ? [rank[name as keyof typeof rank]] : undefined;
    };
    const after = planCatalogue(adapter, source, '7.1', empty).after;
    assert.deepEqual(JSON.parse(JSON.stringify(value(after))), {group: [['first'], 'middle', ['last']]});
    assert(after.includes('"first", // 第一组')); assert(after.includes('"last", // 第二组'));
    assert(!/[ \t]+\r?$/m.test(after));
});

test('ordered insertion preserves BOM, CRLF, footers and disabled reservations', () => {
    const source = '\uFEFF' + wrap('{group: [\n        // #region group\n        // "disabled",               // 已禁用\n        "late",                       // 旧\n        // #endregion group\n    ]}').replaceAll('\n', '\r\n');
    const adapter = fixture([entry('early', {path: ['group']}), entry('disabled', {path: ['group']}),
        entry('unknown', {path: ['group'], disabledReason: '测试'})], {early: 1, late: 2});
    const plan = planCatalogue(adapter, source, '7.1', empty);
    assert(plan.after.startsWith('\uFEFF')); assert(!/(?<!\r)\n/.test(plan.after));
    assert.equal(plan.additions.length, 2);
    assert(plan.after.indexOf('"early"') < plan.after.indexOf('"late"'));
    assert(plan.after.indexOf('"unknown"') < plan.after.indexOf('// #endregion group'));
    assert.equal(planCatalogue(adapter, plan.after, '7.1', empty).after, plan.after);
});

test('material insertion uses archive positions and group minima rather than versions or member IDs', () => {
    const source = wrap('{forge: ["old", {id: "pinned-group", items: ["group_first", "group_last"]}, "unknown"], food: []}');
    const rows = [row({name: 'Old', sortOrder: 10, version: '1.x'}), row({name: 'Group First', sortOrder: 30, version: '1.x'}),
        row({name: 'Group Last', sortOrder: 15, version: '1.x'}), row({name: 'Unknown', version: '1.x'}),
        row({name: 'New Early', category: 'EXCHANGE', typeText: 'Forging Ore', sortOrder: 5, version: '7.3'}),
        row({name: 'New Middle', category: 'EXCHANGE', typeText: 'Forging Ore', sortOrder: 20, version: '7.2'})];
    const plan = planCatalogue(materials, source, '7.1', folder => folder === 'materials' ? rows : []);
    assert.deepEqual(JSON.parse(JSON.stringify(value(plan.after))), {forge: ['new_early', 'old', {id: 'pinned-group', items: ['group_first', 'group_last']}, 'new_middle', 'unknown'], food: []});
});

test('food inserts ordinary dishes before existing equal-rank specialties; unknown ranks still append', () => {
    const source = wrap('{food: ["special", "last", "old_unknown"]}');
    const rows = [row({name: 'Special', foodtype: 'SPECIALTY', sortRank: 10, version: '1.x'}),
        row({name: 'Last', foodtype: 'NORMAL', sortRank: 20, version: '1.x'}), row({name: 'Old Unknown', version: '1.x'}),
        row({name: 'Normal', foodtype: 'NORMAL', sortRank: 10, version: '7.2'}), row({name: 'New Unknown', foodtype: 'NORMAL', version: '7.2'})];
    const plan = planCatalogue(materials, source, '7.1', folder => folder === 'foods' ? rows : []);
    assert.deepEqual(JSON.parse(JSON.stringify(value(plan.after))), {food: ['normal', 'special', 'last', 'old_unknown', 'new_unknown']});
});

test('ambiguous names, invalid ranks and bilingual disagreements cannot provide source order', () => {
    const order = materialCatalogueOrder(context({}, {materials: [
        row({name: 'Duplicate', sortOrder: 1}), row({name: 'Duplicate', sortOrder: 2}),
        row({name: 'Disagree', sortOrder: 3}, {sortOrder: 4}), row({name: 'Negative', sortOrder: -1}), row({name: 'Zero', sortOrder: 0}),
    ], foods: [row({name: 'Dish', foodtype: 'SPECIALTY', sortRank: 2}, {foodtype: 'NORMAL'})]}));
    for (const name of ['duplicate', 'disagree', 'negative']) assert.equal(order(['forge'], name), undefined);
    assert.deepEqual(order(['forge'], 'zero'), [0, 0]); assert.equal(order(['food'], 'dish'), undefined);
});

test('books insert inside their collection and place new collections by their first selected volume', () => {
    const book = (name: string, alias: string, sortOrder: number, setId: number, version = '1.x') => row({
        name, alias: [alias], sortOrder, codexId: sortOrder + 1000, setId, version,
    });
    const rows = [book('Series A One', 'a1', 10, 1), book('Series A Three', 'a3', 30, 1), book('Series B One', 'b1', 20, 2),
        book('Series A Two', 'a2', 25, 1, '7.3'), book('Series C One', 'c1', 15, 3, '7.2')];
    const plan = planCatalogue(books, wrap('["a1", "a3", "b1"]'), '7.1', () => rows);
    assert.deepEqual(value(plan.after), ['a1', 'a2', 'a3', 'c1', 'b1']);
    assert.deepEqual(plan.additions.map(entry => entry.value), ['a2', 'c1']);
});

test('unselected and disabled book volumes cannot move a collection anchor', () => {
    const rows = [row({name: 'Hidden', alias: ['hidden'], sortOrder: 1, codexId: 1, setId: 2}),
        row({name: 'Selected', alias: ['selected'], sortOrder: 20, codexId: 2, setId: 2})];
    const ctx = context(['selected'], {books: rows});
    assert.deepEqual(bookCatalogueOrder(ctx, [entry('hidden', {disabledReason: '测试'})])([], 'selected'), [20, 2, 20, 2]);
    assert.equal(bookCatalogueOrder(ctx, [])([], 'unknown'), undefined);
});

test('source projection retains fields needed for food and book insertion', () => {
    const query = (() => ({filename: ['example'], result: [{name: 'Example', sortOrder: 2, sortRank: 3,
        foodtype: 'NORMAL', setId: 4, codexId: 5}]})) as unknown as QueryFunction<unknown>;
    assert.deepEqual(readLanguage(query, 'English').get('example'), {name: 'Example', sortOrder: 2, sortRank: 3, foodtype: 'NORMAL', setId: 4, codexId: 5});
});
