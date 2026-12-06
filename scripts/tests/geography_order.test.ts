import assert from 'node:assert/strict';
import test from 'node:test';
import geographies from '../../src/catalogue_updates/categories/geographies';
import { planCatalogue } from '../../src/catalogue_updates/planner';
import { compare_viewpoint_positions, geography_area, viewpoint_source_position } from '../../src/utils/geography_order';

test('viewpoints use the source region, Codex rank, then numeric source ID', () => {
    const rows = [
        { id: 200, regionId: 3, sortOrder: 201 },
        { id: 86, regionId: 2, sortOrder: 422 },
        { id: 88, regionId: 2, sortOrder: 101 },
        { id: 87, regionId: 2, sortOrder: 101 },
    ];
    const positions = rows.map(viewpoint_source_position).map(value => {
        assert(value);
        return value;
    });
    assert.deepEqual(positions.sort(compare_viewpoint_positions).map(position => position[2]), [87, 88, 86, 200]);
    assert.equal(geography_area(3), 'inazuma');
    assert.equal(geography_area(105), 'temple_of_space');
    assert.deepEqual(viewpoint_source_position({ regionId: 105, sortOrder: 623, id: 70800023 }), [105, 623, 70800023]);
    assert.equal(viewpoint_source_position({ regionId: 999, sortOrder: 1, id: 80 }), undefined);
    assert.equal(viewpoint_source_position({ regionId: 2, sortOrder: '101', id: 80 }), undefined);
});

test('catalogue additions use source ranks and region comments without changing the directory shape', () => {
    const row = (id: number, name: string, regionId: number, sortOrder: number, translatedOrder = sortOrder) => ({
        identity: String(id),
        english: { id, name, regionId, sortOrder, version: '7.2' },
        chinese: { id, name: '观景点', regionId, sortOrder: translatedOrder, version: '7.2' },
    });
    const rows = [row(40, 'Existing', 2, 422), row(50, 'Island', 3, 201), row(65, 'New Vista', 2, 101),
        row(66, 'Later Vista', 2, 430), row(67, 'Mismatched Rank', 2, 4, 5)];
    const source = `const data = {
        viewpoint: [
            // #region viewpoint:liyue
            "existing",
            // #endregion viewpoint:liyue
            // #region viewpoint:inazuma
            "island",
            // #endregion viewpoint:inazuma
        ],
        dungeon: [],
        region_intro: [],
    }; export default data;`;
    const plan = planCatalogue(geographies, source, '7.1', folder => folder === 'geographies' ? rows : []);
    assert.deepEqual(plan.additions.map(entry => [entry.path, entry.region, entry.value]), [
        [['viewpoint'], 'viewpoint:liyue', 'new_vista'], [['viewpoint'], 'viewpoint:liyue', 'later_vista'],
    ]);
    assert.equal(plan.review.length, 1);
    assert.match(plan.review[0]!.reason, /sortOrder/);
    assert.match(plan.after, /#region viewpoint:liyue[\s\S]*?"new_vista"[\s\S]*?"existing"[\s\S]*?"later_vista"[\s\S]*?#endregion viewpoint:liyue/);
});
