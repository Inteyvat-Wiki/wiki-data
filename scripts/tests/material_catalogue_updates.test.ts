import test from 'node:test';
import assert from 'node:assert/strict';
import {Language, type QueryFunction} from '@inteyvat-wiki/genshin-db';
import materials from '../../src/catalogue_updates/categories/materials';
import {classifyMaterial, materialUses} from '../../src/catalogue_updates/categories/material_rules';
import {planCatalogue} from '../../src/catalogue_updates/planner';
import {readLanguage} from '../../src/catalogue_updates/source';
import type {AdapterContext, BilingualRecord, SourceFolder, SourceRecord} from '../../src/catalogue_updates/types';

const emptyUses = {ascension: new Set<number>(), talents: new Set<number>()};
function row(english: Partial<SourceRecord>, chinese: Partial<SourceRecord> = {}): BilingualRecord {
    const data: SourceRecord = {name: 'Future Material', id: 999999, version: '7.2', ...english};
    return {english: data, chinese: {...data, name: '新素材', ...chinese}, identity: `materials/${data.id}`};
}
function context(rows: Partial<Record<SourceFolder, BilingualRecord[]>>): AdapterContext {
    return {directory: {}, records: folder => rows[folder] ?? [], contains: () => false};
}

test('forge accepts forging ore and bilingual billets without requiring an old sample', () => {
    assert.deepEqual(classifyMaterial(row({category: 'EXCHANGE', typeText: 'Forging Ore'}), emptyUses), {category: 'forge'});
    for (const weapon of ['Sword', 'Bow', 'Claymore', 'Polearm', 'Catalyst']) {
        const billet = row({name: `Futureland ${weapon} Billet`, category: 'EXCHANGE', typeText: 'Material', sortRank: 300},
            {name: '新大陆武器原胚'});
        assert.deepEqual(classifyMaterial(billet, emptyUses), {category: 'forge'});
    }
});

test('forge does not generalize the two legacy teeth, arbitrary materials or billet boxes', () => {
    for (const item of [
        row({name: 'New Tooth', category: 'EXCHANGE', typeText: 'Material', sortRank: 200}),
        row({name: 'Futureland Sword Billet', category: 'EXCHANGE', typeText: 'Material', sortRank: 999}, {name: '新原胚'}),
        row({name: 'Futureland Sword Billet', category: 'EXCHANGE', typeText: 'Material', sortRank: 300}, {name: '原胚之匣'}),
        row({name: 'Something Else', category: 'EXCHANGE', typeText: 'Material', sortRank: 300}),
    ]) assert('reason' in classifyMaterial(item, emptyUses));
    assert.deepEqual(classifyMaterial(row({name: 'Futureland Billet Trove', category: 'CHEST_BATCH_USE'}), emptyUses), {category: 'chest'});
});

test('explicit material categories do not require typeText or existing classification samples', () => {
    for (const [category, target] of [['WOOD', 'wood'], ['WIDGET', 'gadget'], ['FISH_BAIT', 'fish'],
        ['FISH_ROD', 'fish'], ['CHEST', 'chest'], ['CHEST_BATCH_USE', 'chest'], ['ELEM_CRYSTAL', 'precious']] as const)
        assert.deepEqual(classifyMaterial(row({category}), emptyUses), {category: target});
    for (const [typeText, target] of [['Character and Weapon Enhancement Material', 'develop'],
        ['Character Ascension Material', 'character_ascension'], ['Character Talent Material', 'talent_develop'],
        ['Weapon Ascension Material', 'weapon_ascension']] as const)
        assert.deepEqual(classifyMaterial(row({category: 'AVATAR_MATERIAL', typeText}), emptyUses), {category: target});
});

test('gathering, new regional specialties, cooking ingredients, cloth and dyes stay distinct', () => {
    for (const typeText of ['Local Specialty (Future Nation)', 'Cooking Ingredient'])
        assert.deepEqual(classifyMaterial(row({category: 'EXCHANGE', typeText}), emptyUses), {category: 'material'});
    assert.deepEqual(classifyMaterial(row({category: 'NOTICE_ADD_HP', typeText: 'Food'}), emptyUses), {category: 'material'});
    assert.deepEqual(classifyMaterial(row({category: 'EXCHANGE', typeText: 'Material', sortRank: 320}), emptyUses), {category: 'material'});
    assert.deepEqual(classifyMaterial(row({category: 'EXCHANGE', typeText: 'Material', sortRank: 331}), emptyUses), {category: 'wood'});
    assert('reason' in classifyMaterial(row({category: 'EXCHANGE', typeText: 'Material', sortRank: 999}), emptyUses));
    assert('reason' in classifyMaterial(row({category: 'EXCHANGE', typeText: 'Material', sortRank: 331}, {sortRank: 320}), emptyUses));
});

test('precious consumables, consumable gadgets and reliquary boxes use explicit rules', () => {
    for (const typeText of ['Consumable', 'City States Sigil', 'Very Special Item', 'Wishing Item'])
        assert.deepEqual(classifyMaterial(row({category: 'CONSUME', typeText}), emptyUses), {category: 'precious'});
    assert.deepEqual(classifyMaterial(row({category: 'CONSUME', typeText: 'Gadget'}), emptyUses), {category: 'gadget'});
    assert.deepEqual(classifyMaterial(row({category: 'CONSUME_BATCH_USE', typeText: 'Reliquary'}), emptyUses), {category: 'chest'});
    assert('reason' in classifyMaterial(row({category: 'CONSUME', typeText: 'Unknown New Type'}), emptyUses));
});

test('boss and trounce materials use source IDs in bilingual costs, not names, rarity or ID ranges', () => {
    const uses = materialUses(context({
        characters: [row({costs: {ascend2: [{id: 42, count: 2, name: 'Drop'}]}})],
        talents: [row({costs: {lvl7: [{id: 43, count: 1, name: 'Drop'}]}})],
    }));
    const material = (id: number) => row({id, category: 'AVATAR_MATERIAL', typeText: 'Character Level-Up Material', rarity: 5});
    assert.deepEqual(classifyMaterial(material(42), uses), {category: 'character_develop'});
    assert.deepEqual(classifyMaterial(material(43), uses), {category: 'character_talent'});
    assert('reason' in classifyMaterial(material(44), uses));
    assert('reason' in classifyMaterial(material(42), {...uses, talents: new Set([42])}));
    assert('reason' in classifyMaterial({...material(42), chinese: {...material(42).chinese, id: 43}}, uses));
});

test('malformed, zero-count and bilingual inconsistent costs are not classification evidence', () => {
    const uses = materialUses(context({characters: [
        row({costs: {ascend1: [{id: 1, count: 1}]}}, {costs: {ascend1: [{id: 2, count: 1}]}}),
        row({costs: {ascend1: [{id: 3, count: -1}]}}),
        row({costs: {ascend1: [{id: '4', count: 1}]}}),
        row({costs: {ascend1: [{id: 5, count: 0}]}}),
        row({costs: {unrecognized: [{id: 6, count: 1}]}}),
        row({costs: {ascend1: [{id: 7, count: 1, name: 'English'}]}},
            {costs: {ascend1: [{id: 7, count: 1, name: '中文'}]}}),
    ]}));
    assert.deepEqual([...uses.ascension], [7]);
});

test('unknown source categories cannot leak through familiar type text', () => {
    assert('reason' in classifyMaterial(row({category: 'FUTURE', typeText: 'Forging Ore'}), emptyUses));
    assert('reason' in classifyMaterial(row({category: 'WOOD'}, {category: 'EXCHANGE'}), emptyUses));
});

test('adapter keeps legacy teeth, disabled items and manual groups while appending only newer items', () => {
    const source = 'const data = {forge: [["strange_tooth", "empowered_dragontooth"],\n// "hidden_ore",\n], material: [], food: []}; export default data;';
    const rows = [row({name: 'Strange Tooth', category: 'EXCHANGE', typeText: 'Material', sortRank: 200}),
        row({name: 'Empowered Dragontooth', category: 'EXCHANGE', typeText: 'Material', sortRank: 200}),
        row({name: 'Hidden Ore', category: 'EXCHANGE', typeText: 'Forging Ore'}),
        row({name: 'New Ore', category: 'EXCHANGE', typeText: 'Forging Ore'}),
        row({name: 'Earlier Ore', category: 'EXCHANGE', typeText: 'Forging Ore', version: '7.1'}),
        row({name: 'New Tooth', category: 'EXCHANGE', typeText: 'Material', sortRank: 200}),
    ];
    const plan = planCatalogue(materials, source, '7.1', folder => folder === 'materials' ? rows : []);
    assert.deepEqual(plan.additions.map(item => item.value), ['new_ore']);
    assert.equal(plan.review.length, 1); assert.equal(plan.notNewer, 1);
    assert(plan.after.includes('[["strange_tooth", "empowered_dragontooth"]'));
    assert.equal(planCatalogue(materials, plan.after, '7.1', folder => folder === 'materials' ? rows : []).after, plan.after);
});

test('public source metadata retains sortRank and costs while dropping unrelated bodies', () => {
    const query = (() => ({filename: ['example'], result: [{name: 'Example', sortRank: 300,
        costs: {ascend1: [{id: 42, count: 1}]}, talks: ['Not catalogue metadata']}]})) as unknown as QueryFunction<unknown>;
    const record = readLanguage(query, 'English').get('example')!;
    assert.equal(record.sortRank, 300); assert.deepEqual(record.costs, {ascend1: [{id: 42, count: 1}]});
    assert.equal(record.talks, undefined); assert.equal(Language.English, 'English');
});
