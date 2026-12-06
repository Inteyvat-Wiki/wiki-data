import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import genshindb, { type QueryFunction, type SnapshotClient } from '@inteyvat-wiki/genshin-db';
import type { Snapshot } from '@inteyvat-wiki/genshin-data-scripts';
import characters from '../../src/catalogue_updates/categories/characters';
import weapons from '../../src/catalogue_updates/categories/weapons';
import artifacts from '../../src/catalogue_updates/categories/artifacts';
import materials from '../../src/catalogue_updates/categories/materials';
import living from '../../src/catalogue_updates/categories/living_beings';
import geographies from '../../src/catalogue_updates/categories/geographies';
import books from '../../src/catalogue_updates/categories/books';
import { disabledReason } from '../../src/catalogue_updates/categories/classic_helpers';
import { CatalogueDocument } from '../../src/catalogue_updates/document';
import { validateNameQuery } from '../../src/catalogue_updates/source';
import type {
    AdapterContext, BilingualRecord, CatalogueAdapter, DirectoryValue, SourceFolder, SourceRecord,
} from '../../src/catalogue_updates/types';

function record(name: string, chinese: string, extra: Partial<SourceRecord> = {}): BilingualRecord {
    const english: SourceRecord = { name, version: '7.2', ...extra };
    return { english, chinese: { ...english, name: chinese }, identity: `${english.id ?? name}` };
}

function literals(value: DirectoryValue): (string | number)[] {
    if (typeof value !== 'object') return [value];
    if (Array.isArray(value)) return value.flatMap(literals);
    return Object.entries(value).flatMap(([key, child]) => [key, ...literals(child)]);
}

function context(directory: DirectoryValue, records: Partial<Record<SourceFolder, BilingualRecord[]>>,
    disabled: (string | number)[] = []): AdapterContext {
    const maintained = new Set([...literals(directory), ...disabled]);
    return { directory, records: folder => records[folder] ?? [], contains: value => maintained.has(value) };
}

test('classic adapters declare independent file names and their actual query folders', () => {
    for (const adapter of [characters, weapons, artifacts, materials, living, geographies, books]) {
        assert.equal(adapter.file, `${adapter.category}.js`);
    }
    assert.deepEqual(characters.folders, ['characters', 'talents']);
    assert.deepEqual(materials.folders, ['materials', 'foods', 'characters', 'talents']);
    assert.deepEqual(living.folders, ['enemies', 'animals']);
    assert.deepEqual(geographies.folders, ['geographies', 'dungeons', 'regionintros']);
});

for (const [adapter, folder, name, title, value] of [
    [characters, 'characters', 'New Hero', '新角色', 'new_hero'],
    [weapons, 'weapons', 'Étoile’s Sword', '星之剑', 'etoiles_sword'],
    [artifacts, 'artifacts', 'Heart of the Furnace', '炉火融炼之心', 'heart_of_the_furnace'],
] satisfies [CatalogueAdapter, SourceFolder, string, string, string][]) {
    test(`${adapter.category} append a name-based candidate without rewriting existing order`, () => {
        const directory = ['kept_second', 'kept_first'];
        const before = structuredClone(directory);
        const source = record(name, title, { id: 123, version: '7.2' });
        const result = adapter.collect(context(directory, { [folder]: [source] }));
        assert.deepEqual(result.issues, []);
        assert.equal(result.entries.length, 1);
        assert.deepEqual(result.entries[0].path, []);
        assert.equal(result.entries[0].value, value);
        assert.equal(result.entries[0].comment, title);
        assert.equal(result.entries[0].version, '7.2');
        assert.equal(result.entries[0].identity, source.identity);
        assert.equal(result.entries[0].key, undefined);
        assert.deepEqual(directory, before);
    });
}

test('existing compact spellings and commented literals suppress duplicates', () => {
    const records = [record('Yun Jin', '云堇'), record('New Hero', '新人')];
    assert.deepEqual(characters.collect(context(['yunjin'], { characters: records }, ['new_hero'])), { entries: [], issues: [] });
    assert.deepEqual(characters.collect(context([], { characters: records }, ['yunjin', 'new_hero'])), { entries: [], issues: [] });
});

test('upstream duplicate aliases preserve numbered variants without inventing suffixes', () => {
    const sources = [
        record('Isshin Art', '一心传名刀', { id: 1, dupealias: 'Isshin Art 0' }),
        record('Isshin Art', '一心传名刀', { id: 2, dupealias: 'Isshin Art 1' }),
        record('Weapon 2', '武器二', { id: 3 }),
    ];
    const result = weapons.collect(context(['isshin_art-0'], { weapons: sources }));
    assert.deepEqual(result.entries.map(entry => entry.value), ['isshin_art-1', 'weapon_2']);
    assert(!result.entries[0].matches.includes('Isshin Art'));
    assert(!result.entries[0].matches.includes('isshin_art-0'));
    assert.equal(result.issues.length, 0);
    assert.equal(weapons.collect(context([], { weapons: [sources[1]] }, ['isshin_art-1'])).entries.length, 0);
});

test('malformed duplicate aliases and absent English names report versioned issues', () => {
    const result = weapons.collect(context([], { weapons: [
        record('Repeated', '重名', { dupealias: 'unknown alias', id: 1 }),
        record('', '只有中文', { id: 2 }),
    ] }));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 2);
    assert(result.issues.every(issue => issue.version === '7.2'));
});

test('traveler elemental entries are never inferred from base characters', () => {
    const result = characters.collect(context(['aether_anemo', 'lumine_anemo'], {
        characters: [record('Aether', '空'), record('Lumine', '荧'), record('New Hero', '新人')],
        talents: [record('Traveler (Anemo)', '旅行者（风）'), record('Traveler (Cryo)', '旅行者（冰）')],
    }));
    assert.deepEqual(result.entries.map(entry => entry.value), ['new_hero']);
    assert.equal(result.issues.length, 1);
    assert.match(result.issues[0].reason, /Cryo/);
    assert.equal(result.issues[0].version, '7.2');
    const unknown = characters.collect(context([], { characters: [record('Traveler', '旅行者')] }));
    assert.equal(unknown.entries.length, 0);
    assert.equal(unknown.issues.length, 1);
});

test('traveler checks respect commented elemental literals and flag incomplete pairs', () => {
    const records = { talents: [record('Traveler (Cryo)', '旅行者（冰）')] };
    assert.equal(characters.collect(context([], records, ['aether_cryo', 'lumine_cryo'])).issues.length, 0);
    assert.equal(characters.collect(context(['aether_cryo'], records)).issues.length, 1);
});

test('living beings use enemy/animal destinations, without manual source subcategories', () => {
    const result = living.collect(context({ enemy: ['old_slime'], animal: [] }, {
        enemies: [record('Old Slime', '旧史莱姆'), record('New Slime', '新史莱姆', { categoryType: 'CODEX_SUBTYPE_ELEMENTAL' })],
        animals: [record('New Bird', '新鸟', { categoryType: 'SUBTYPE_AVIARY' })],
    }));
    assert.deepEqual(result.entries.map(entry => [entry.path, entry.value]), [
        [['enemy'], 'new_slime'], [['animal'], 'new_bird'],
    ]);
    assert.deepEqual(result.issues, []);
});

test('unknown, mismatched-folder and inconsistent bilingual codex categories require review', () => {
    const differing = record('Bird', '鸟', { categoryType: 'SUBTYPE_AVIARY' });
    differing.chinese.categoryType = 'SUBTYPE_FISH';
    const result = living.collect(context({ enemy: [], animal: [] }, {
        animals: [record('Future', '未知', { categoryType: 'SUBTYPE_FUTURE' }),
            record('Inherited', '非源字段', { categoryType: 'constructor' }),
            record('Wrong', '错误目录', { categoryType: 'CODEX_SUBTYPE_BOSS' }), differing],
    }));
    assert.deepEqual(result.entries, []);
    assert.deepEqual(result.issues.map(issue => issue.source), ['Future', 'Inherited', 'Wrong', 'Bird']);
});

test('geographies append to viewpoint/domain lists, not legacy region groups', () => {
    const result = geographies.collect(context({ viewpoint: [], dungeon: ['old_gate'] }, {
        geographies: [record('New Vista', '新风景', { regionId: 8, sortOrder: 631, id: 101 })],
        dungeons: [record('Old Gate', '旧门'), record('New Gate', '新门', { regionId: 8, entryId: 123 })],
    }));
    assert.deepEqual(result.entries.map(entry => [entry.path, entry.value]), [
        [['viewpoint'], 'new_vista'], [['dungeon'], 'new_gate'],
    ]);
    assert.deepEqual(result.issues, []);
});

test('books use exact upstream filename aliases and keep homonymous volumes distinct', () => {
    const result = books.collect(context(['records_of_dust'], { books: [
        record('Records of Dust', '留尘', { alias: ['Book 1', 'records_of_dust'] }),
        record('Records of Dust', '留尘', { alias: ['Book 2', 'records_of_dust-01'] }),
    ] }));
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].value, 'records_of_dust-01');
    assert.deepEqual(result.entries[0].matches, ['records_of_dust-01', 'Book 2']);
    assert(!result.entries[0].matches.includes('Records of Dust'));
});

test('book missing/ambiguous aliases are reported rather than rebuilt from a title', () => {
    const result = books.collect(context([], { books: [
        record('Some Book', '某书', { alias: ['Book 1'] }),
        record('Other Book', '另一书', { alias: ['other_book', 'different_book'] }),
    ] }));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 2);
    assert(result.issues.every(issue => issue.version === '7.2'));
});

test('books honor exact commented aliases and upstream disuse flags', () => {
    const result = books.collect(context([], { books: [
        record('Hidden Book', '隐藏书', { alias: ['Book 1', 'hidden_book'] }),
        record('Old Volume', '旧卷', { alias: ['Book 2', 'old_volume'], isDisuse: true }),
    ] }, ['hidden_book']));
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].value, 'old_volume');
    assert.match(result.entries[0].disabledReason!, /废弃/);
});

test('materials use explicit type rules while preserving nested existing groups', () => {
    const directory = { forge: [['old_ore', 'older_ore']], develop: [['old_drop']], food: [] };
    const before = structuredClone(directory);
    const result = materials.collect(context(directory, {
        materials: [
            record('Old Ore', '旧矿', { category: 'EXCHANGE', typeText: 'Forging Ore' }),
            record('Older Ore', '更旧的矿', { category: 'EXCHANGE', typeText: 'Forging Ore' }),
            record('New Ore', '新矿', { category: 'EXCHANGE', typeText: 'Forging Ore' }),
            record('Old Drop', '旧掉落物', { category: 'AVATAR_MATERIAL', typeText: 'Character and Weapon Enhancement Material' }),
            record('New Drop', '新掉落物', { category: 'AVATAR_MATERIAL', typeText: 'Character and Weapon Enhancement Material' }),
        ],
        foods: [record('New Dish', '新菜')],
    }));
    assert.deepEqual(result.entries.map(entry => [entry.path, entry.value]), [
        [['forge'], 'new_ore'], [['develop'], 'new_drop'], [['food'], 'new_dish'],
    ]);
    assert.deepEqual(result.issues, []);
    assert.deepEqual(directory, before);
});

test('materials never fall back to a guessed category for unknown or ambiguous types', () => {
    const result = materials.collect(context({ forge: ['ore'], material: ['fruit'], food: [] }, {
        materials: [
            record('Ore', '矿石', { category: 'EXCHANGE', typeText: 'Material' }),
            record('Fruit', '水果', { category: 'EXCHANGE', typeText: 'Material' }),
            record('Ambiguous Item', '不明确物品', { category: 'EXCHANGE', typeText: 'Material' }),
            record('Unknown Item', '未知物品', { category: 'FUTURE', typeText: 'New Type' }),
            record('Incomplete Item', '缺少分类', { category: 'EXCHANGE' }),
        ],
    }));
    assert.deepEqual(result.entries, []);
    assert.equal(result.issues.length, 3);
    assert.match(result.issues[0].reason, /通用素材未命中/);
    assert.match(result.issues[1].reason, /未映射/);
    assert.match(result.issues[2].reason, /缺失/);
    assert(result.issues.every(issue => issue.version === '7.2'));
});

test('existing ambiguous material names do not supply guessed classification evidence', () => {
    const result = materials.collect(context({ forge: ['old_item'], food: [] }, {
        materials: [
            record('Old Item', '旧物一', { id: 1, category: 'EXCHANGE', typeText: 'Ore' }),
            record('Old Item', '旧物二', { id: 2, category: 'EXCHANGE', typeText: 'Ore' }),
            record('New Item', '新物', { id: 3, category: 'EXCHANGE', typeText: 'Ore' }),
        ],
    }));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 1);
    assert.match(result.issues[0].reason, /未映射/);
});

test('commented materials remain skipped even when there is no known classification', () => {
    const result = materials.collect(context({ food: [] }, {
        materials: [record('Hidden Item', '隐藏物品', { category: 'FUTURE', typeText: 'Unknown' })],
        foods: [record('Hidden Dish', '隐藏菜')],
    }, ['hidden_item', 'hidden_dish']));
    assert.deepEqual(result, { entries: [], issues: [] });
});

test('test-name candidates are disabled, without matching innocent word substrings', () => {
    const result = weapons.collect(context([], { weapons: [
        record('test_sword', '测试物品剑'), record('Contest Blade', '竞赛剑'), record('Testament', '誓约'),
    ] }));
    assert.match(result.entries[0].disabledReason!, /测试/);
    assert.equal(result.entries[1].disabledReason, undefined);
    assert.equal(result.entries[2].disabledReason, undefined);
});

test('known material test candidates use existing classification but stay disabled', () => {
    const result = materials.collect(context({ wood: ['old_wood'], food: [] }, {
        materials: [record('Old Wood', '旧木', { category: 'WOOD', typeText: 'Wood' }),
            record('test_wood', '测试用木', { category: 'WOOD', typeText: 'Wood' })],
    }));
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.entries[0].path, ['wood']);
    assert.match(result.entries[0].disabledReason!, /测试/);
});

test('only explicit development markers disable classic candidates', () => {
    for (const name of ['(test) Sword', 'Sword(test)', 'Sword [DEBUG]', 'Sword（测试）',
        'test_sword', 'debug-sword', 'test: sword', 'TEST Item', 'Debug Placeholder', ' Test Entry ', 'test测试剑']) {
        assert.match(disabledReason(record(name, '普通名称'))!, /测试/, name);
    }
    for (const name of ['测试用木', '测试物品剑', '测试条目', '測試資源', '（測試）旧剑']) {
        assert.match(disabledReason(record('Ordinary Name', name))!, /测试/, name);
    }
});

test('gameplay tests and ordinary test-named items remain enabled', () => {
    for (const name of ['Test of Courage', 'Ultra-Hot Burner Lamp Test Model', 'Stress Test',
        'Testing Grounds', 'Contest Blade', 'Testament', 'Test Sword', 'Test Itemization']) {
        assert.equal(disabledReason(record(name, '试胆测试')), undefined, name);
    }
    for (const name of ['勇气测试', '测试勇气', '抗压测试', '试验型超燃灯']) {
        assert.equal(disabledReason(record('Test of Courage', name)), undefined, name);
    }
    const result = weapons.collect(context([], { weapons: [record('Test of Courage', '试胆测试')] }));
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].disabledReason, undefined);
    assert.deepEqual(result.issues, []);
});

test('explicit upstream disuse remains authoritative for ordinary names', () => {
    const source = record('Test of Courage', '试胆测试', { isDisuse: true });
    assert.match(disabledReason(source)!, /废弃/);
    source.english.isDisuse = false;
    assert.match(disabledReason(source)!, /废弃/);
});

test('missing destinations and Chinese names become versioned issues', () => {
    const absent = geographies.collect(context({ viewpoint: [] }, { dungeons: [record('New Gate', '新门')] }));
    assert.equal(absent.entries.length, 0);
    assert.match(absent.issues[0].reason, /不是现有数组/);
    assert.equal(absent.issues[0].version, '7.2');
    const nameless = artifacts.collect(context([], { artifacts: [record('Some Set', '')] }));
    assert.equal(nameless.entries.length, 0);
    assert.match(nameless.issues[0].reason, /中文名称/);
});

test('version filtering is left to the main updater, including unknown versions', () => {
    const result = artifacts.collect(context([], { artifacts: [
        record('Older Set', '旧套装', { version: '1.x' }),
        record('Future Set', '新套装', { version: '7.2' }),
        record('Unknown Set', '未知套装', { version: undefined }),
    ] }));
    assert.deepEqual(result.entries.map(entry => entry.version), ['1.x', '7.2', undefined]);
});

test('books recognize an existing alias before deciding that other aliases are ambiguous', () => {
    const source = record('Some Book', '某书', { alias: ['Book 1', 'some_book', 'legacy_wiki_title'] });
    assert.deepEqual(books.collect(context(['legacy_wiki_title'], { books: [source] })), { entries: [], issues: [] });
    assert.deepEqual(books.collect(context([], { books: [source] }, ['legacy_wiki_title'])), { entries: [], issues: [] });
    assert.equal(books.collect(context([], { books: [source] })).issues.length, 1);
});

test('a new book alias must be available to the Chinese BookData reader as well', () => {
    const source = record('Some Book', '某书', { alias: ['Book 1', 'some_book', 'another_alias'] });
    source.chinese.alias = ['Book 1', 'some_book'];
    const result = books.collect(context([], { books: [source] }));
    assert.equal(result.entries[0].value, 'some_book');
    source.chinese.alias = ['Book 1'];
    assert.equal(books.collect(context([], { books: [source] })).entries.length, 0);
    source.english.alias = ['Book 1', 'some_book', 'some_book'];
    source.chinese.alias = ['Book 1', 'some_book'];
    assert.equal(books.collect(context([], { books: [source] })).entries.length, 1);
});

test('missing runtime dungeon names produce issues instead of crashing the entire update', () => {
    const unnamed = record('', '');
    Reflect.deleteProperty(unnamed.english, 'name');
    Reflect.deleteProperty(unnamed.chinese, 'name');
    const result = geographies.collect(context({ viewpoint: [], dungeon: [] }, { dungeons: [unnamed] }));
    assert.equal(result.entries.length, 0);
    assert.equal(result.issues.length, 1);
    assert.equal(result.issues[0].version, '7.2');
});

/** Query exactly as the classic Data.get_XXX consumers do, without initializing or preparing raw inputs. */
function lookup(client: SnapshotClient, folder: SourceFolder, value: string, language: 'English' | 'ChineseSimplified') {
    const query: QueryFunction<unknown> = client[folder];
    const result = query(folder === 'books' ? value : value.replace(/-(\d+)$/, '$1').replace(/_/g, ''), {
        resultLanguage: genshindb.Language[language], matchAliases: true, dumpResult: true,
        ...(folder === 'books' ? { matchNames: false, matchAltNames: false } : {}),
    });
    if (result.result === undefined) return undefined;
    assert.equal(typeof result.filename, 'string');
    return { data: publicRecord(result.result), filename: String(result.filename) };
}

const classicAdapters = [characters, weapons, artifacts, materials, living, geographies, books];
const classicFolders = [...new Set(classicAdapters.flatMap(adapter => adapter.folders))];

function publicRecord(value: unknown): SourceRecord {
    assert(value && typeof value === 'object' && !Array.isArray(value));
    assert(!('name' in value) || typeof value.name === 'string');
    return value as SourceRecord;
}

function publicRecords(client: SnapshotClient): Partial<Record<SourceFolder, BilingualRecord[]>> {
    const records: Partial<Record<SourceFolder, BilingualRecord[]>> = {};
    for (const folder of classicFolders) {
        const query: QueryFunction<unknown> = client[folder];
        const options = { matchNames: false, matchAltNames: false, matchAliases: false,
            matchCategories: true as const, verboseCategories: true as const, dumpResult: true as const };
        const en = query('names', { ...options, resultLanguage: genshindb.Language.English });
        const zh = query('names', { ...options, resultLanguage: genshindb.Language.ChineseSimplified });
        assert(Array.isArray(en.result) && Array.isArray(zh.result));
        assert(Array.isArray(en.filename) && Array.isArray(zh.filename));
        assert.deepEqual(en.filename, zh.filename);
        const filenames = en.filename;
        const english = en.result.map(publicRecord), chinese = zh.result.map(publicRecord);
        // Both enumerations traverse the same snapshot filename order, including duplicate names and IDs.
        assert.equal(english.length, chinese.length);
        records[folder] = english.map((data, index) => {
            assert.deepEqual([data.id, data.codexId, data.entryId],
                [chinese[index].id, chinese[index].codexId, chinese[index].entryId]);
            return { english: data, chinese: chinese[index], identity: `${folder}/${filenames[index]}` };
        });
    }
    return records;
}

function sameRecord(hit: ReturnType<typeof lookup>, expected: SourceRecord, alias?: string, filename?: string): boolean {
    const actual = hit?.data;
    return actual !== undefined && (filename === undefined || hit?.filename === filename)
        && JSON.stringify([actual.id, actual.entryId, actual.codexId, actual.name])
        === JSON.stringify([expected.id, expected.entryId, expected.codexId, expected.name])
        && (alias === undefined || (Array.isArray(actual.alias) && actual.alias.includes(alias)));
}

// Keep genuine public-query/index semantics, while discarding only optional on-disk index-cache writes.
// This prevents synthetic tests and the opt-in real audit from modifying another repository or cache.
function readOnlyIndexCache(t: import('node:test').TestContext): string {
    const root = path.resolve('src/catalogue_updates/.discarded-test-index');
    const check = (target: fs.PathLike | number) => {
        assert(path.resolve(String(target)).startsWith(root + path.sep), `Unexpected write: ${target}`);
    };
    t.mock.method(fs, 'mkdirSync', check);
    t.mock.method(fs, 'writeFileSync', check);
    t.mock.method(fs, 'renameSync', (from: fs.PathLike, to: fs.PathLike) => { check(from); check(to); });
    return root;
}

function fixtureSnapshot(records: Partial<Record<SourceFolder, BilingualRecord[]>>): Snapshot {
    const rows = (folder: string) => records[folder as SourceFolder] ?? [];
    return {
        snapshotId: 'a'.repeat(64),
        keys: (_language, folder) => rows(folder).map((_, index) => String(index)),
        catalog: () => [],
        getRecord: <T>(language: string, folder: string, key: string | number) => {
            const row = rows(folder)[Number(key)];
            return row === undefined ? undefined : structuredClone(language === 'English' ? row.english : row.chinese) as T;
        },
        *entries<T>(): IterableIterator<{ key: string; data: T }> {},
        getAuxiliary: () => undefined,
        getInteractionGiving: () => undefined,
        verify: () => true,
        manifest: () => ({ schema: 1, snapshotId: 'a'.repeat(64), plan: {}, files: {},
            changes: { added: [], modified: [], removed: [] } }),
    };
}

test('every classic category round-trips synthetic proposals through the real public query API', t => {
    const fixture: Partial<Record<SourceFolder, BilingualRecord[]>> = {
        characters: [record('New Hero', '新角色', { id: 1 })],
        weapons: [record('Étoile’s Sword', '星之剑', { id: 2 }),
            record('Isshin Art', '一心传名刀', { id: 3, dupealias: 'Isshin Art 1' })],
        artifacts: [record('Some Set', '某套装', { id: 4 })],
        materials: [record('Old Ore', '旧矿', { id: 5, category: 'EXCHANGE', typeText: 'Forging Ore' }),
            record('New Ore', '新矿', { id: 6, category: 'EXCHANGE', typeText: 'Forging Ore' })],
        foods: [record('New Dish', '新菜', { id: 7 })],
        enemies: [record('New Slime', '新史莱姆', { id: 8, categoryType: 'CODEX_SUBTYPE_ELEMENTAL' })],
        animals: [record('New Bird', '新鸟', { id: 9, categoryType: 'SUBTYPE_AVIARY' })],
        geographies: [record('New Vista', '新风景', { id: 10, regionId: 1, sortOrder: 11 })],
        dungeons: [record('New Gate', '新门', { id: 11, entryId: 12 })],
        books: [record('Repeated Book', '重名书籍', { id: 13, alias: ['Book 1', 'repeated_book-01'] })],
    };
    const client = genshindb.createClient(fixtureSnapshot(fixture), { cacheRoot: readOnlyIndexCache(t) });
    const records = publicRecords(client);
    const directories: Record<string, DirectoryValue> = { materials: { forge: [['old_ore']], food: [] },
        living_beings: { enemy: [], animal: [] }, geographies: { viewpoint: [], dungeon: [] } };
    for (const adapter of classicAdapters) {
        const result = adapter.collect(context(directories[adapter.category] ?? [], records));
        assert.equal(result.issues.length, 0);
        assert(result.entries.length > 0);
        for (const entry of result.entries) {
            const folder = entry.identity.split('/')[0] as SourceFolder;
            const source = records[folder]!.find(item => item.identity === entry.identity)!;
            assert.equal(typeof entry.value, 'string');
            for (const language of ['English', 'ChineseSimplified'] as const) {
                assert(sameRecord(lookup(client, folder, String(entry.value), language),
                    language === 'English' ? source.english : source.chinese,
                    folder === 'books' ? String(entry.value) : undefined,
                    entry.identity.slice(folder.length + 1)), `${folder}/${entry.value}/${language}`);
            }
        }
    }
});

test('public API fuzzy matches must be checked for record identity, not just a truthy result', t => {
    const fixture = { weapons: [record('AB', '第一把', { id: 1 }), record('A B', '第二把', { id: 2 })] };
    const client = genshindb.createClient(fixtureSnapshot(fixture), { cacheRoot: readOnlyIndexCache(t) });
    const found = lookup(client, 'weapons', 'a_b', 'English');
    assert(found);
    assert.equal(found.data.id, 1);
    assert.equal(sameRecord(found, fixture.weapons[1].english), false);
    assert.match(validateNameQuery(client.weapons, 'weapons', {
        path: [], value: 'a_b', comment: '第二把', identity: 'weapons/1', matches: ['a_b'], version: '7.2',
    })!, /预期源条目/);
});

test('real cached classic candidates round-trip through the public API in both languages', {
    skip: !process.env.CATALOGUE_CLASSIC_SNAPSHOT_CACHE,
}, t => {
    const snapshot = genshindb.openSnapshot({ cacheRoot: process.env.CATALOGUE_CLASSIC_SNAPSHOT_CACHE,
        snapshotId: process.env.CATALOGUE_CLASSIC_SNAPSHOT_ID });
    const client = genshindb.createClient(snapshot, { cacheRoot: readOnlyIndexCache(t) });
    const records = publicRecords(client);
    t.diagnostic(`Snapshot: ${snapshot.snapshotId}`);
    for (const adapter of classicAdapters) {
        const document = new CatalogueDocument(fs.readFileSync(path.resolve('src/data', adapter.file), 'utf8'), adapter.file);
        const result = adapter.collect({ directory: document.value, records: folder => records[folder] ?? [],
            contains: value => document.literals.has(value) });
        let checked = 0;
        for (const entry of result.entries) {
            const folder = entry.identity.split('/')[0] as SourceFolder;
            const source = records[folder]!.find(item => item.identity === entry.identity)!;
            assert.equal(validateNameQuery(client[folder], folder, entry), undefined, entry.identity);
            for (const language of ['English', 'ChineseSimplified'] as const) {
                assert(sameRecord(lookup(client, folder, String(entry.value), language),
                    language === 'English' ? source.english : source.chinese,
                    folder === 'books' ? String(entry.value) : undefined,
                    entry.identity.slice(folder.length + 1)), `${folder}/${entry.value}/${language}`);
                checked++;
            }
        }
        t.diagnostic(`${adapter.category}: ${result.entries.length} candidates, ${checked} lookups, ${result.issues.length} review issues`);
    }
});
