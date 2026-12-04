import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import type { RegionIntro } from '@inteyvat-wiki/genshin-db';
import { isGeography } from '@inteyvat-wiki/wiki-contracts/geography';
import { PNG } from 'pngjs';
import geographies from '../src/catalogue_updates/categories/geographies';
import { planCatalogue } from '../src/catalogue_updates/planner';
import { convert_region_intro } from '../src/geography_region_intros';
import { get_output_root, set_output_root } from '../src/utils/output';

function record(id: number, releaseVersion: string): RegionIntro {
    return { id, releaseVersion, name: '大地区', description: '正文第一行\\n第二行',
        backgroundImages: [], source: { file: 'preview.json', fields: [], hashes: [] } };
}

test('region introductions keep source text and release, publish verified backgrounds, and never invent a location', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-region-intro-')), previous = get_output_root();
    t.after(() => { set_output_root(previous); fs.rmSync(root, { recursive: true, force: true }); });
    set_output_root(root);
    const source = record(101, '5.8'), published = new Map<string, string>();
    const asset = (name: string, color: number) => {
        const file = path.join(root, name + '.png'), png = new PNG({width: 1, height: 1});
        png.data.fill(color);
        const bytes = PNG.sync.write(png);
        fs.writeFileSync(file, bytes);
        return { file, sha256: createHash('sha256').update(bytes).digest('hex'), width: 1, height: 1 };
    };
    const a = asset('a', 1), same = asset('same', 1), b = asset('b', 2);
    source.backgroundImages = [a, b];
    const converted = convert_region_intro(source, published);
    assert.deepEqual(converted, { type: 'region_intro', version: '5.8', name: source.name, description: '正文第一行\n第二行',
        backgrounds: [a, b].map(image => `/images/geography/region-intros/${image.sha256}.png`) });
    assert(isGeography(converted));
    assert(!isGeography({ ...converted, area: 'natlan' }));
    assert.throws(() => convert_region_intro({ ...source, id: 0 }), /Invalid region introduction identity/);
    const next = record(102, '6.0');
    next.backgroundImages = [same];
    assert.deepEqual(convert_region_intro(next, published).backgrounds, converted.backgrounds.slice(0, 1));
    const outputs = fs.readdirSync(path.join(root, 'images/geography/region-intros'));
    assert.equal(outputs.length, 2);
    next.backgroundImages = [{ ...same, sha256: b.sha256 }];
    assert.throws(() => convert_region_intro(next, published), /image changed/);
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
    assert.deepEqual(result.additions.map(({ path, value, version }) => [path, value, version]), [[['region_intro'], 'shared_title', '6.0']]);
    assert.match(result.after, /\/\/ "earlier_title_5_1"/);
});
