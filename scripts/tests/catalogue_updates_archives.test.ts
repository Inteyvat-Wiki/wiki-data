import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { Language, type QueryFunction, type QueryOptions } from '@inteyvat-wiki/genshin-db';
import serenitea from '../../src/catalogue_updates/categories/serenitea';
import tcg from '../../src/catalogue_updates/categories/tcg';
import miliastra from '../../src/catalogue_updates/categories/miliastra';
import misc from '../../src/catalogue_updates/categories/misc';
import outfits from '../../src/catalogue_updates/categories/outfits';
import { CatalogueDocument } from '../../src/catalogue_updates/document';
import { planCatalogue } from '../../src/catalogue_updates/planner';
import { readLanguage, pairRecords } from '../../src/catalogue_updates/source';
import type {
    AdapterContext, BilingualRecord, CatalogueAdapter, DirectoryValue, SourceFolder, SourceRecord,
} from '../../src/catalogue_updates/types';

function bilingual(english: SourceRecord, chinese: Partial<SourceRecord> = {}): BilingualRecord {
    return { english, chinese: { ...english, name: '中文名称', ...chinese }, identity: `source:${String(english.id)}` };
}

function archive(type: string, id: number, name = `New ${type}`, extra: Partial<SourceRecord> = {}): BilingualRecord {
    return bilingual({ id: `${type}-${id}`, type, name, version: '7.2', ...extra });
}

function literals(value: DirectoryValue): (string | number)[] {
    if (typeof value !== 'object') return [value];
    if (Array.isArray(value)) return value.flatMap(literals);
    return Object.entries(value).flatMap(([key, child]) => [key, ...literals(child)]);
}

function context(directory: DirectoryValue, records: Partial<Record<SourceFolder, readonly BilingualRecord[]>>,
    disabled: (string | number)[] = []): AdapterContext {
    const known = new Set([...literals(directory), ...disabled]);
    return { directory, records: folder => records[folder] ?? [], contains: value => known.has(value) };
}

function groups(types: readonly string[]): Record<string, DirectoryValue> {
    return Object.fromEntries(types.map(type => [type, {}]));
}

const cases: { adapter: CatalogueAdapter; folder: SourceFolder; types: readonly string[] }[] = [
    { adapter: serenitea, folder: 'serenitea', types: ['realm', 'furniture', 'suite', 'companion'] },
    { adapter: tcg, folder: 'tcg', types: ['card', 'card_back', 'card_table', 'player', 'stage'] },
    { adapter: miliastra, folder: 'miliastra', types: ['costume', 'suit', 'catalog', 'hall'] },
    { adapter: misc, folder: 'misc', types: ['achievement', 'achievement_group', 'namecard', 'profile_picture',
        'profile_frame', 'expedition', 'gallant_path', 'loading_tip', 'tutorial', 'graeae_message', 'lunar_arcana'] },
];

for (const { adapter, folder, types } of cases) {
    test(`${folder}: every supported source type has an explicit existing destination`, () => {
        const records = types.map((type, index) => archive(type, index));
        const result = adapter.collect(context(groups(types), { [folder]: records }));
        assert.equal(adapter.category, folder);
        assert.equal(adapter.file, `${folder}.js`);
        assert.deepEqual(adapter.folders, folder === 'serenitea' ? [folder, 'characters'] : [folder]);
        assert.deepEqual(result.issues, []);
        assert.equal(result.entries.length, types.length);
        for (const [index, entry] of result.entries.entries()) {
            const type = types[index]!;
            assert.deepEqual(entry.path, [type]);
            assert.equal(entry.key, `new_${type}`);
            assert.equal(entry.value, `${type}-${index}`);
            assert.deepEqual(entry.matches, [`${type}-${index}`]);
            assert.equal(entry.identity, records[index]!.identity);
            assert.equal(entry.version, '7.2');
            assert.equal(entry.comment, '中文名称');
        }
    });

    test(`${folder}: unknown source types report versioned issues even if a matching directory exists`, () => {
        const unsupported = ['future_type', '__proto__', 'constructor'];
        const result = adapter.collect(context({ ...groups(types), future_type: {} }, {
            [folder]: unsupported.map((type, index) => archive(type, index)),
        }));
        assert.deepEqual(result.entries, []);
        assert.equal(result.issues.length, unsupported.length);
        assert(result.issues.every(issue => issue.version === '7.2' && /未映射/.test(issue.reason)));
    });

    test(`${folder}: an absent or malformed destination is not created automatically`, () => {
        for (const directory of [{}, { [types[0]!]: [] }, { [types[0]!]: 'not a group' }]) {
            const result = adapter.collect(context(directory, { [folder]: [archive(types[0]!, 1)] }));
            assert.deepEqual(result.entries, []);
            assert.match(result.issues[0]!.reason, /不会自动新增分类/);
            assert.equal(result.issues[0]!.version, '7.2');
        }
    });
}

test('outfits: folder mapping uses numeric source IDs, never material IDs or aliases', () => {
    const result = outfits.collect(context(groups(['character', 'weapon', 'glider']), {
        outfits: [bilingual({ id: 201001, name: 'A Bright Outfit', characterName: 'Hero', version: '7.2' })],
        weaponskins: [bilingual({ id: 301001, itemId: 999, alias: 'Unrelated alias', name: 'Bright Blade', version: '7.3' })],
        windgliders: [bilingual({ id: 140020, name: 'Bright Wings', version: '7.1' })],
    }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => [entry.path, entry.key, entry.value, entry.matches]), [
        [['character'], 'a_bright_outfit', 201001, [201001]],
        [['weapon'], 'bright_blade', 301001, [301001]],
        [['glider'], 'bright_wings', 140020, [140020]],
    ]);
    assert.equal(result.entries[0]!.comment, '中文名称（Hero）');
    assert.equal(result.entries[2]!.version, '7.1', 'version filtering belongs to the main planner');
    assert.deepEqual(outfits.folders, ['outfits', 'weaponskins', 'windgliders']);
});

test('archive names retain punctuation, apostrophe and accent normalization without numeric fallbacks', () => {
    const result = tcg.collect(context({ card: {} }, { tcg: [
        archive('card', 1, '<color=#FFF>Écho’s Light</color> — Dawn!'),
        archive('card', 2, ''), archive('card', 3, '没有英文'),
        archive('card', 4, '#{REALNAME[ID(1)|DELAYHANDLE(true)]}'),
    ] }));
    assert.deepEqual(result.entries.map(entry => entry.key), ['echos_light_dawn']);
    assert.equal(result.issues.length, 3);
    assert(result.issues.every(issue => issue.version === '7.2'));
});

test('structural cross-type duplicates receive type prefixes, unrelated names do not', () => {
    const result = tcg.collect(context(groups(['card', 'player', 'card_back', 'card_table']), { tcg: [
        archive('card', 1, 'New Hero'), archive('player', 2, 'New Hero'),
        archive('card_back', 3, 'New Nation'), archive('card_table', 4, 'New Nation'),
        archive('card', 5, 'Solo Card'),
    ] }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => entry.key), [
        'card-new_hero', 'player-new_hero', 'card_back-new_nation', 'card_table-new_nation', 'solo_card',
    ]);
});

test('already maintained and commented source IDs remain in the prefix census without re-addition', () => {
    const directory = { card: { hand_picked_id: 'card-1' }, player: {}, stage: {} };
    const before = structuredClone(directory);
    const result = tcg.collect(context(directory, { tcg: [
        archive('card', 1, 'New Hero'), archive('player', 2, 'New Hero'),
        archive('stage', 3, 'Renamed Disabled Stage'),
    ] }, ['stage-3']));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => [entry.key, entry.value]), [['player-new_hero', 'player-2']]);
    assert.deepEqual(directory, before);
});

test('same-type duplicate names or punctuation collisions require manual decisions, not numbered IDs', () => {
    const result = misc.collect(context({ achievement: {} }, { misc: [
        archive('achievement', 1, 'A Hero!'), archive('achievement', 2, 'A Hero?'),
    ] }));
    assert.deepEqual(result.entries, []);
    assert.equal(result.issues.length, 2);
    assert(result.issues.every(issue => /不能自动追加数字/.test(issue.reason)));
});

test('an existing Wiki key does not suppress a different source or cause automatic renaming', () => {
    const result = tcg.collect(context({ card: { new_card: 'card-1' } }, { tcg: [archive('card', 2)] }));
    assert.deepEqual(result.issues, []);
    assert.equal(result.entries[0]!.key, 'new_card');
    assert.deepEqual(result.entries[0]!.matches, ['card-2'], 'the main planner must detect the key collision');
});

test('source type, source ID prefix and bilingual identity mismatches are all rejected', () => {
    const result = tcg.collect(context({ card: {} }, { tcg: [
        bilingual({ id: 'player-1', type: 'card', name: 'Bad prefix', version: '7.2' }),
        bilingual({ id: 2, type: 'card', name: 'Numeric source', version: '7.3' }),
        bilingual({ id: 'card-3', type: 'card', name: 'Wrong language', version: '7.4' }, { id: 'card-4' }),
        bilingual({ id: 'card-5', type: 'card', name: 'Wrong type', version: '7.5' }, { type: 'player' }),
    ] }));
    assert.deepEqual(result.entries, []);
    assert.deepEqual(result.issues.map(issue => issue.version), ['7.2', '7.3', '7.4', '7.5']);
});

test('test and disused records are disabled, but show=false and ordinary tests are not', () => {
    const result = misc.collect(context({ tutorial: {} }, { misc: [
        archive('tutorial', 1, '(test) Prototype'),
        bilingual({ id: 'tutorial-2', type: 'tutorial', name: 'A Prototype', version: '7.2' }, { name: 'TEST新教学' }),
        archive('tutorial', 3, 'Retired Tutorial', { isDisuse: true }),
        archive('tutorial', 4, 'Test of Courage'), archive('tutorial', 5, 'The Final Contest'),
        archive('tutorial', 6, 'Hidden but Real', { show: false }),
    ] }));
    assert.deepEqual(result.issues, []);
    assert(result.entries.slice(0, 3).every(entry => entry.disabledReason));
    assert(result.entries.slice(3).every(entry => !entry.disabledReason));
});

test('serenitea excludes known virtual, suite and character furniture without ID-range guesses', () => {
    const result = serenitea.collect(context(groups(['furniture', 'companion']), { serenitea: [
        archive('furniture', 1, 'Virtual Prop', { furniture_type: 'VirtualFurnitrue' }),
        archive('furniture', 2, 'Suite Placeholder', { furniture_type: 'FurnitureSuite' }),
        archive('furniture', 3, 'Character Prop'),
        archive('furniture', 4, 'Ordinary Prop', { furniture_type: 'Fishtank' }),
        archive('furniture', 5, 'Future Prop', { furniture_type: 'UnknownFutureRole' }),
        archive('companion', 9, 'Companion', { relations: [{ category: 'serenitea', role: 'component', id: 'furniture-3' }] }),
    ] }));
    assert.equal(result.issues.length, 1);
    assert.match(result.issues[0]!.reason, /未映射的摆设用途/);
    assert.equal(result.issues[0]!.version, '7.2');
    assert(result.entries.slice(0, 3).every(entry => entry.disabledReason));
    assert(result.entries.slice(3).every(entry => !entry.disabledReason));
});

test('previously excluded categories are not silently brought back', () => {
    for (const [adapter, folder, type] of [
        [serenitea, 'serenitea', 'host'], [miliastra, 'miliastra', 'lore'], [misc, 'misc', 'mail_template'],
    ] as const) {
        const result = adapter.collect(context({ [type]: {} }, { [folder]: [archive(type, 1)] }));
        assert.deepEqual(result.entries, []);
        assert.deepEqual(result.issues, []);
    }
});

test('miliastra preserves namespace prefixes and does not infer hall presentation groups', () => {
    const directory = { costume: {}, suit: {}, hall: { private_hall: 'hall-11', public_hall: 'hall-1011' } };
    const before = structuredClone(directory);
    const result = miliastra.collect(context(directory, { miliastra: [
        archive('costume', 1, 'Snow Dream'), archive('suit', 2, 'Snow Dream'),
        archive('hall', 12, 'New Private Hall'), archive('hall', 1012, 'New Public Hall'),
    ] }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => entry.key), ['costume-snow_dream', 'suit-snow_dream', 'new_private_hall', 'new_public_hall']);
    assert(result.entries.every(entry => entry.path.length === 1 && typeof entry.value === 'string'));
    assert.deepEqual(directory, before);
});

test('outfit manual groups remain untouched and existing nested source IDs reach the main deduplicator', () => {
    const directory = { character: {}, weapon: { curated: { base: 310001, sublimation: 310002 } }, glider: {} };
    const before = structuredClone(directory);
    const ctx = context(directory, { weaponskins: [
        bilingual({ id: 310001, name: 'Renamed Base', version: '7.2' }),
        bilingual({ id: 310003, name: 'Another Form', groups: [{ id: 1, name: 'curated' }], version: '7.2' }),
        bilingual({ id: 310004, name: 'Disabled Old Form', version: '7.2' }),
    ] }, [310004]);
    const result = outfits.collect(ctx);
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.filter(entry => !entry.matches.some(value => ctx.contains(value)))
        .map(entry => [entry.path, entry.key, entry.value]), [[['weapon'], 'another_form', 310003]]);
    assert.deepEqual(directory, before);
    assert(result.entries.every(entry => entry.path.length === 1));
});

test('outfit numeric IDs do not determine their type', () => {
    const result = outfits.collect(context(groups(['character', 'weapon', 'glider']), {
        outfits: [bilingual({ id: 1, name: 'Costume', version: '7.2' })],
        weaponskins: [bilingual({ id: 1, name: 'Blade', version: '7.2' })],
        windgliders: [bilingual({ id: 1, name: 'Wings', version: '7.2' })],
    }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => [entry.path[0], entry.value]), [['character', 1], ['weapon', 1], ['glider', 1]]);
});

test('outfit character names provide semantic disambiguation; unresolved duplicates have no numeric fallback', () => {
    const result = outfits.collect(context({ character: {}, weapon: {} }, {
        outfits: [
            bilingual({ id: 200500, name: 'Rising Star', characterName: 'Aether', version: '7.2' }),
            bilingual({ id: 200700, name: 'Rising Star', characterName: 'Lumine', version: '7.2' }),
        ],
        weaponskins: [
            bilingual({ id: 390002, name: 'Shared Blade', alias: 'SharedBlade0', version: '7.2' }),
            bilingual({ id: 390003, name: 'Shared Blade', alias: 'SharedBlade1', version: '7.2' }),
        ],
    }));
    assert.deepEqual(result.entries.map(entry => entry.key), ['rising_star_aether', 'rising_star_lumine']);
    assert.equal(result.issues.length, 2);
    assert(result.issues.every(issue => issue.version === '7.2' && /不能自动追加数字/.test(issue.reason)));
});

test('outfit invalid source IDs and absent English names are not replaced by material IDs or aliases', () => {
    const result = outfits.collect(context({ weapon: {} }, { weaponskins: [
        ...[undefined, '301001', -1, 1.5, Number.MAX_SAFE_INTEGER + 1].map(id =>
            bilingual({ id, itemId: 999, name: 'Invalid Source', version: '7.2' })),
        bilingual({ id: 301002, name: '', alias: 'SafeLookingAlias', version: '7.2' }),
    ] }));
    assert.deepEqual(result.entries, []);
    assert.equal(result.issues.length, 6);
    assert(result.issues.every(issue => issue.version === '7.2'));
});

test('default outfit placeholders are disabled without excluding real defaults with source text', () => {
    const result = outfits.collect(context({ character: {} }, { outfits: [
        bilingual({ id: 211700, name: 'Default Outfit', characterName: 'Manekin', isDefault: true, version: '7.2' }),
        bilingual({ id: 200200, name: 'Flawless Radiance', isDefault: true, description: 'Original text', version: '7.2' }),
    ] }));
    assert.deepEqual(result.issues, []);
    assert.match(result.entries[0]!.disabledReason!, /无描述的默认衣装占位/);
    assert.equal(result.entries[1]!.disabledReason, undefined);
});

test('comments are single-line Chinese names; source issues retain missing versions for manual review', () => {
    const result = misc.collect(context({ tutorial: {} }, { misc: [
        bilingual({ id: 'tutorial-1', type: 'tutorial', name: 'New Tutorial' }, { name: '第一行\r\n第二行\u2028末行' }),
        bilingual({ id: 'tutorial-2', type: 'tutorial', name: 'Missing Comment' }, { name: '' }),
        bilingual({ id: 'unknown-3', type: 'unknown', name: 'Unknown' }),
    ] }));
    assert.equal(result.entries[0]!.comment, '第一行  第二行 末行');
    assert.equal(result.entries[0]!.version, undefined);
    assert.equal(result.issues.length, 2);
    assert(result.issues.every(issue => issue.version === undefined));
});

function projected(folder: SourceFolder, records: readonly BilingualRecord[]): BilingualRecord[] {
    // Implement only the public dump query used by readLanguage. No provider is
    // initialized and no game files, generated outputs or caches are accessed.
    const query = ((name: string, options?: QueryOptions) => {
        assert.equal(name, 'names');
        assert.equal(options?.dumpResult, true);
        assert.equal(options?.verboseCategories, true);
        const language = options?.resultLanguage === Language.English ? 'english' : 'chinese';
        return { filename: records.map((_, index) => `entry-${index}`), result: records.map(record => ({
            ...record[language], introducedVersion: record[language].version ?? null,
        })) };
    }) as QueryFunction<unknown>;
    return pairRecords(folder, readLanguage(query, 'English'), readLanguage(query, 'ChineseSimplified'));
}

const metadataCases: { adapter: CatalogueAdapter; directory: DirectoryValue; records: Partial<Record<SourceFolder, BilingualRecord[]>> }[] = [
    { adapter: serenitea, directory: groups(['furniture', 'companion']), records: { serenitea: [
        archive('furniture', 1, 'Character Furniture'),
        archive('furniture', 2, 'Virtual Furniture', { furniture_type: 'VirtualFurnitrue' }),
        archive('furniture', 3, 'Ordinary Furniture', { furniture_type: 'Fishtank' }),
        archive('companion', 4, 'Companion', { relations: [{ category: 'serenitea', id: 'furniture-1', role: 'component' }] }),
    ] } },
    { adapter: tcg, directory: groups(['card', 'player']), records: { tcg: [
        archive('card', 1, 'New Hero', { show: false }), archive('player', 2, 'New Hero'),
    ] } },
    { adapter: miliastra, directory: groups(['costume', 'suit', 'hall']), records: { miliastra: [
        archive('costume', 1, 'New Look'), archive('suit', 2, 'New Look'), archive('hall', 3, 'New Hall'),
    ] } },
    { adapter: misc, directory: groups(['tutorial', 'profile_frame']), records: { misc: [
        archive('tutorial', 1, 'Retired Entry', { isDisuse: true }), archive('profile_frame', 2, 'Fresh Frame'),
        archive('future_type', 3, 'Unmapped Entry'),
    ] } },
    { adapter: outfits, directory: groups(['character', 'weapon', 'glider']), records: {
        outfits: [
            bilingual({ id: 1, name: 'Raw Description Only', isDefault: true, descriptionRaw: 'Original text', version: '7.2' }),
            bilingual({ id: 2, name: 'Plain Description Only', isDefault: true, description: 'Original text', version: '7.2' }),
            bilingual({ id: 3, name: 'Story Only', isDefault: true, story: 'Original text', version: '7.2' }),
            bilingual({ id: 4, name: 'Empty Default', isDefault: true, version: '7.2' }),
            bilingual({ id: 5, name: 'Shared Costume', characterName: 'Aether', version: '7.2' }),
            bilingual({ id: 6, name: 'Shared Costume', characterName: 'Lumine', version: '7.2' }),
        ],
        weaponskins: [bilingual({ id: 7, itemId: 999, name: 'New Blade', version: '7.2' })],
        windgliders: [bilingual({ id: 8, name: 'New Wings', version: '7.2' })],
    } },
];

for (const { adapter, directory, records } of metadataCases) {
    test(`${adapter.category}: source metadata projection retains all fields that affect proposals and issues`, () => {
        const full: Partial<Record<SourceFolder, BilingualRecord[]>> = {};
        const metadata: Partial<Record<SourceFolder, BilingualRecord[]>> = {};
        for (const folder of adapter.folders) {
            full[folder] = (records[folder] ?? []).map((record, index) => ({
                ...record, identity: `${folder}/entry-${index}`,
                english: { ...record.english, images: [{ name: 'Not needed' }], talks: { unused: 'Not needed' } },
            }));
            metadata[folder] = projected(folder, full[folder]!);
            assert(metadata[folder]!.every(record => !Object.hasOwn(record.english, 'images') && !Object.hasOwn(record.english, 'talks')));
        }
        const before = structuredClone(full);
        assert.deepEqual(adapter.collect(context(directory, metadata)), adapter.collect(context(directory, full)));
        assert.deepEqual(full, before, 'projection and collection must not mutate upstream records');
    });
}

const catalogueSource = (file: string): string => fs.readFileSync(path.resolve(__dirname, '../../src/data', file), 'utf8');

test('archive mappings match ConvertRaw and point at actual maintained groups', () => {
    const file = path.resolve(__dirname, '../../src/utils/convert_raw.ts');
    const ast = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    let initializer = ast.statements.filter(ts.isVariableStatement)
        .flatMap(statement => [...statement.declarationList.declarations])
        .find(declaration => ts.isIdentifier(declaration.name) && declaration.name.text === 'archive_type_maps')?.initializer;
    assert(initializer);
    while (ts.isAsExpression(initializer) || ts.isSatisfiesExpression(initializer)) initializer = initializer.expression;
    const mappings = new CatalogueDocument(`const data = ${initializer.getText(ast)}; export default data;`, 'mapping.js').value;
    assert(typeof mappings === 'object' && !Array.isArray(mappings));
    for (const { adapter, folder } of cases) {
        const mapping: DirectoryValue | undefined = mappings[folder];
        assert(mapping && typeof mapping === 'object' && !Array.isArray(mapping));
        const document = new CatalogueDocument(catalogueSource(adapter.file), adapter.file);
        const result = adapter.collect(context(document.value, {
            [folder]: Object.keys(mapping).map((type, index) => archive(type, 990000 + index, `Projection Sample ${index}`)),
        }));
        assert.deepEqual(result.issues, []);
        assert.deepEqual(result.entries.map(entry => entry.path[0]), Object.values(mapping));
        for (const entry of result.entries) assert.doesNotThrow(() => document.container(entry.path));
    }
});

test('established cross-type prefixes agree with real TCG and Miliastra catalogue keys', () => {
    for (const [adapter, folder, records] of [
        [tcg, 'tcg', [archive('card', 1101, 'Ganyu'), archive('player', 9510, 'Ganyu'),
            archive('card_back', 339023, 'Fontaine'), archive('card_table', 339504, 'Fontaine')]],
        [miliastra, 'miliastra', [archive('costume', 500901, 'Fluffy Tanuki: Yellow-Green'),
            archive('suit', 265009, 'Fluffy Tanuki: Yellow-Green')]],
    ] as const) {
        const document = new CatalogueDocument(catalogueSource(adapter.file), adapter.file);
        const ctx = context(document.value, { [folder]: records });
        const result = adapter.collect({ ...ctx, contains: () => false });
        assert.deepEqual(result.issues, []);
        assert.equal(result.entries.length, records.length);
        for (const entry of result.entries) {
            const group = document.scope(entry.path).value;
            assert(typeof group === 'object' && !Array.isArray(group));
            assert.equal(group[entry.key!], entry.value);
        }
    }
});

test('same-name outfit sources already in a real manual group are not unresolved new IDs', () => {
    const source = catalogueSource('outfits.js');
    const records = [390002, 390003, 399999].map(id => bilingual({
        id, name: "Exaiphanes' Blade", version: '7.2',
    }));
    const plan = planCatalogue(outfits, source, '7.1', folder => folder === 'weaponskins' ? records : []);
    assert.equal(plan.existing, 2);
    assert.deepEqual(plan.additions, []);
    assert.equal(plan.review.length, 1);
    assert.equal(plan.review[0]!.source, records[2]!.identity);
    assert.match(plan.review[0]!.reason, /不能自动追加数字/);
    assert.equal(plan.after, source);
});

test('existing outfit lookup is type-scoped and retains nested manual keys instead of regenerating them', () => {
    const directory = { character: {}, weapon: { manual: { original: 1, variant: 2 } }, glider: {} };
    const result = outfits.collect(context(directory, {
        outfits: [bilingual({ id: 1, name: 'Brand New Costume', version: '7.2' })],
        weaponskins: [1, 2].map(id => bilingual({ id, name: 'Shared Blade', version: '7.2' })),
    }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries.map(entry => [entry.path, entry.key, entry.value]), [
        [['character'], 'brand_new_costume', 1], [['weapon'], 'original', 1], [['weapon'], 'variant', 2],
    ]);
});

test('commented same-name outfits stay reserved without repeated ambiguity issues', () => {
    const source = 'const data = {character: {}, weapon: {\n// "retired": 1,\n}, glider: {}}; export default data;';
    const rows = [1, 2].map(id => bilingual({id, name: 'Same Blade', version: '7.2'}));
    const plan = planCatalogue(outfits, source, '7.1', folder => folder === 'weaponskins' ? rows : []);
    assert.equal(plan.additions.length, 0); assert.equal(plan.review.length, 1);
    assert.equal(plan.review[0]!.source, rows[1]!.identity);
});
