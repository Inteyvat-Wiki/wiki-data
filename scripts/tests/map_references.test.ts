import test from 'node:test';
import assert from 'node:assert/strict';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { MapLanguage } from '../../src/utils/map_source';
import { reconcileMapReferences } from '../../src/catalogue_updates/map_references';

const record = (id: string, kind: MapRecord['kind'], data: Record<string, unknown>): MapRecord => ({
    id, schema: 1, kind, data: { scene_id: 3, root_name: 'native-root', ...data }, name: '', description: '',
    relations: [], texts: [], source: { file: '', id: '', hashes: [], fields: [] }, diagnostics: [],
});
const label = (id: string, x = 4) => record(id, 'map_place', { text_key: 'UI_KEY', place_name_id: '1001', position: { x, z: 2 } });
const mask = (id: string) => record(id, 'resource', { category: 'atlas-image', asset_name: 'atlas', group_id: 6, layer_id: 60, floor_id: 61,
    area_ids: [9, 2], image_file: 'verified.png', image_sha256: 'a'.repeat(64),
    display_geometry: { space: 'world-xz', corners: [{x:0,y:0},{x:0,y:1},{x:1,y:1},{x:1,y:0}] },
    render_order: { hierarchy: [1, 0] } });
const sources = (en: MapRecord[], zh = en) => new Map<MapLanguage, MapRecord[]>([['zh_hans', zh], ['en', en]]);
const directory = `const data = { schema: 1, scenes: { teyvat: {
    source: 'scene-3',
    boundary: 'resource-boundary-untouched',
    labels: [
        'label-old', // 原注释保留；即使正文包含 label-old
        // 'label-disabled',
    ],
    places: ['point-untouched'],
    areas: [],
    maskGroups: { editor: ["mask-old"] },
} } };
export default data;
`.replaceAll('\n', '\r\n');

test('remap preserves CRLF, comments, group/order and quote style; rerun is a no-op', () => {
    const old = sources([label('label-old'), mask('mask-old')]);
    const image = mask('mask-new'); image.data.area_ids = [2, 9];
    const current = sources([label('label-new', 5), image]);
    const result = reconcileMapReferences(directory, old, current);
    assert.deepEqual(result.remaps.map(({kind, from, to}) => [kind, from, to]),
        [['label', 'label-old', 'label-new'], ['mask', 'mask-old', 'mask-new']]);
    assert.deepEqual(result.review, []);
    assert.equal(result.after, directory.replace("'label-old',", "'label-new',").replace('"mask-old"', '"mask-new"'));
    assert.equal(reconcileMapReferences(result.after, old, current).after, result.after);
});

test('require a unique match in both languages; ambiguous candidates cannot reenter as new labels', () => {
    const old = sources([label('label-old'), mask('mask-old')]);
    const image = mask('mask-old');
    const both = sources([label('label-a'), label('label-b'), image]);
    const result = reconcileMapReferences(directory, old, both);
    assert.equal(result.after, directory);
    assert.match(result.review[0]!.reason, /唯一匹配/);
    assert.deepEqual([...result.reserved], ['label-a', 'label-b']);
    const different = sources([label('label-a'), image], [label('label-b'), image]);
    assert.equal(reconcileMapReferences(directory, old, different).remaps.length, 0);
    const disabled = sources([label('label-disabled'), image]);
    assert.match(reconcileMapReferences(directory, old, disabled).review[0]!.reason, /保留/);
});

test('same native signature can be disambiguated by exact placement, never by nearest coordinates', () => {
    const old = sources([label('label-old'), label('old-other', 7), mask('mask-old')]);
    const current = sources([label('label-new'), label('new-other', 5), mask('mask-old')]);
    assert.equal(reconcileMapReferences(directory, old, current).remaps[0]?.to, 'label-new');
    const moved = sources([label('label-new', 4.01), label('new-other', 5), mask('mask-old')]);
    assert.equal(reconcileMapReferences(directory, old, moved).remaps.length, 0);
});

test('a reused ID with changed native identity is flagged but never overwritten', () => {
    const old = sources([label('label-old'), mask('mask-old')]);
    const reused = label('label-old');
    reused.data.text_key = 'UNRELATED_KEY';
    const result = reconcileMapReferences(directory, old, sources([reused, mask('mask-old'), label('label-new')]));
    assert.equal(result.after, directory);
    assert.match(result.review[0]!.reason, /原生身份发生变化/);
});
