import assert from 'node:assert/strict';
import { regionIntroBackgrounds } from '../../src/assembly/resources/region-intro-images';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import type { RegionIntro } from '@inteyvat-wiki/genshin-db';
import { isGeography } from '@inteyvat-wiki/wiki-contracts/geography';
import { PNG } from 'pngjs';
import geographies from '../../src/catalogue_updates/categories/geographies';
import { planCatalogue } from '../../src/catalogue_updates/planner';
import { convert_region_intro } from '../../src/geography_region_intros';
import { get_output_root, set_output_root } from '../../src/utils/output';
import { ImageStore } from '../../src/utils/images';
import directory from '../../src/data/geographies';
import { build_geography_export } from '../../src/geography';
import { GeographyData, MapData } from '../../src/utils/data';
import { ConvertRaw } from '../../src/utils/convert_raw';

function record(id: number, releaseVersion: string): RegionIntro {
    return { id, releaseVersion, name: '大地区', description: '正文第一行\\n第二行',
        source: { file: 'preview.json', fields: [], hashes: [] } };
}

test('region introductions keep source text and release, publish historical backgrounds, and never invent a location', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-region-intro-')), previous = get_output_root();
    t.after(() => { set_output_root(previous); fs.rmSync(root, { recursive: true, force: true }); });
    set_output_root(root);
    const input = path.join(root, 'source');
    fs.mkdirSync(input);
    const source = record(5093, '3.0'), store = new ImageStore(input, root);
    const bg = regionIntroBackgrounds(source.id).flatMap(value => value.kind === 'bundled' ? [value] : []);
    assert.equal(bg.length, 1);
    // A local namesake must not override the exact packaged historical asset.
    const filename = path.basename(bg[0]!.path);
    fs.writeFileSync(path.join(input, filename), PNG.sync.write(new PNG({width: 1, height: 1})));
    const converted = convert_region_intro(source, 'zh_hans', store);
    assert.deepEqual(converted, { type: 'region_intro', version: source.releaseVersion, name: source.name, description: '正文第一行\n第二行',
        backgrounds: ['/images/geography/region-intros/' + filename] });
    assert(isGeography(converted));
    assert(!isGeography({ ...converted, area: 'natlan' }));
    assert.throws(() => convert_region_intro({ ...source, id: 0 }, 'zh_hans'), /Invalid region introduction identity/);
    const untranslated = { ...source, name: '', description: '' };
    assert.throws(() => convert_region_intro(untranslated, 'en', store), /Missing original/);
    const historical = convert_region_intro(untranslated, 'it', store);
    assert.deepEqual(historical, { ...converted, name: '', description: '' });
    assert(isGeography(historical));
    assert.equal(store.requests.size, 0);
    assert.equal(fs.readdirSync(path.join(root, 'images/geography/region-intros')).length, 1);
    const native = record(5282, '5.8'), names = regionIntroBackgrounds(native.id).flatMap(x => x.kind === 'client' ? [x.name] : []);
    const batch = path.join(root, 'prepared'), report = path.join(batch, 'backgrounds.json');
    fs.mkdirSync(batch);
    fs.writeFileSync(report, JSON.stringify({schema: 1, kind: 'region-intro-images', names}));
    for (const name of names) {
        fs.writeFileSync(path.join(input, name + '.png'), PNG.sync.write(new PNG({width: 32, height: 8})));
        fs.writeFileSync(path.join(batch, name + '.png'), PNG.sync.write(new PNG({width: 4, height: 8})));
    }
    const data = convert_region_intro(native, 'zh_hans', store, report);
    assert(isGeography(data));
    assert.deepEqual(data.backgrounds, names.map(name => '/images/geography/region-intros/' + name + '.png'));
    for (const url of data.backgrounds) assert.equal(PNG.sync.read(fs.readFileSync(path.join(root, url))).width, 4);
    fs.unlinkSync(path.join(batch, names[0]! + '.png'));
    assert.throws(() => convert_region_intro(native, 'zh_hans', store, report), /Missing prepared/);
});

test('packaged paths bypass the image cache and never enter the extraction manifest', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-bundled-image-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const cache = path.join(root, 'cache'), store = new ImageStore(cache, root);
    const name = 'UI_Activity_Fontaine_Panorama.png';
    fs.mkdirSync(cache);
    fs.writeFileSync(path.join(cache, name), PNG.sync.write(new PNG({width: 1, height: 1})));
    const result = convert_region_intro(record(5158, '4.0'), 'zh_hans', store);
    assert(isGeography(result));
    assert(!isGeography({...result, backgrounds: ['/images/geography/region-intros/other.png']}));
    const [url] = result.backgrounds;
    assert.equal(url, '/images/geography/region-intros/' + name);
    const bytes = fs.readFileSync(path.join(root, url!));
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [4812, 1000]);
    assert.equal(store.fromBundled('other/' + name, 'geography/region-intros'), null);
    assert.equal(store.requests.size, 0);
});

test('both languages export every intro at its filename-region page and leave place IDs unchanged', t => {
    t.mock.method(GeographyData, 'get_region_intro', (_file: string, lang: string) =>
        ({ ...record(1, '7.2'), name: lang === 'en' ? 'English title' : '中文标题' }));
    const place = { id: 1, name: 'Place', description: '', regionId: 1, sortOrder: 1, images: {} };
    t.mock.method(GeographyData, 'get_geography', () => ({ ...place, areaId: 1 }));
    t.mock.method(GeographyData, 'get_dungeon', () => ({ ...place, sceneId: 3, entryId: 1 }));
    t.mock.method(MapData, 'get_record', () => undefined);
    t.mock.method(ConvertRaw, 'get_images_url', () => null);
    const expected = directory.region_intro.map(filename => filename + '-region').sort();
    for (const lang of ['zh_hans', 'en'] as const) {
        const { files, list } = build_geography_export(lang);
        assert.deepEqual(files.filter(row => row.data.type === 'region_intro').map(row => row.id).sort(), expected);
        const pages = list.filter(row => row.type === 'region_intro');
        assert.deepEqual(pages.map(row => row.id).sort(), expected);
        for (const page of pages) assert.deepEqual(page.items, [page.id]);
        assert.deepEqual(files.filter(row => row.data.type !== 'region_intro').map(row => row.id).sort(),
            [...directory.viewpoint, ...directory.dungeon].sort());
        assert.equal(new Set(files.map(row => row.id)).size, files.length);
    }
});

test('the geography catalogue keeps commented intros disabled and allows a homonymous viewpoint', () => {
    const pair = (filename: string, { id, name, releaseVersion }: RegionIntro) => ({ identity: 'regionintros/' + filename,
        chinese: { id, name, releaseVersion }, english: { id, name: 'Region', releaseVersion, version: '7.2' } });
    const source = `const data = {
        viewpoint: ["shared_title"],
        dungeon: [],
        region_intro: [
            "earlier_title",
            // "earlier_title_5_1", // Duplicate
        ],
    }; export default data;`;
    const result = planCatalogue(geographies, source, '4.0', folder => folder === 'regionintros' ? [
        pair('earlier_title', record(100, '5.0')), pair('earlier_title_5_1', record(101, '5.1')),
        pair('shared_title', record(102, '6.0')),
    ] : []);
    assert.deepEqual(result.review, []);
    assert.deepEqual(result.additions.map(({ path, value, pageId, version }) => [path, value, pageId, version]),
        [[['region_intro'], 'shared_title', 'shared_title-region', '6.0']]);
    assert.match(result.after, /\/\/ "earlier_title_5_1"/);
});

test('intro filenames do not reserve place routes in either insertion order; actual page ID collisions need review', () => {
    const source = 'const data = { viewpoint: [], dungeon: [], region_intro: [] }; export default data;';
    const pair = (folder: string, filename: string, id: number) => {
        const english = { id, name: 'Shared Name', version: '7.2', releaseVersion: '7.2', regionId: 1, sortOrder: 1 };
        return { identity: folder + '/' + filename, english, chinese: { ...english, name: '同名' } };
    };
    const place = pair('geographies', 'sharedname', 123), intro = pair('regionintros', 'shared_name', 456);
    const discover = (text: string) => planCatalogue(geographies, text, '7.1', folder =>
        folder === 'geographies' ? [place] : folder === 'regionintros' ? [intro] : []);
    const both = discover(source);
    assert.deepEqual(both.review, []);
    assert.deepEqual(both.additions.map(row => row.path), [['viewpoint'], ['region_intro']]);
    assert.deepEqual(discover(both.after).additions, []);
    const withIntro = source.replace('region_intro: []', 'region_intro: ["shared_name"]');
    assert.deepEqual(discover(withIntro).additions.map(row => row.path), [['viewpoint']]);
    const duplicate = pair('regionintros', 'other_name', 456);
    const clash = planCatalogue(geographies, withIntro, '7.1', folder => folder === 'regionintros' ? [intro, duplicate] : []);
    assert.equal(clash.additions.length, 0);
    assert.match(clash.review[0].reason, /活动 ID/);
    const reserved = discover(source.replace('dungeon: []', 'dungeon: ["shared_name-region"]'));
    assert.equal(reserved.additions.some(row => row.pageId === 'shared_name-region'), false);
    assert.match(reserved.review[0].reason, /页面 ID.*shared_name-region/);
});
