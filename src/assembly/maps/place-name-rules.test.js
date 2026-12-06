const test = require('node:test');
const assert = require('node:assert/strict');
const { surfaceLabelRecords } = require('./surface-labels');
const { linkPlaceNameRules } = require('./place-name-rules');

const target = 'map-place-sample';
const rules = r => r.relations.filter(ref => ref.role === 'name_rule').map(ref => ref.id);
function catalogue(lang) {
    const [original, alternate] = lang === 'CHS' ? ['沙之眼', '圣显厅'] : ['Eye of the Sands', 'Khaj-Nisut'];
    const rule = (id, hash, data) => ({id, kind: 'label', data: {condition: {type: 'Quest', parameters: ['7305437', '2']}, ...data},
        texts: [{role:'replacement_name', text: alternate, hash}], relations: [{role:'condition_quest', category:'quest_step', id:'7305437'}]});
    const records = {'map-tag-4': {kind:'map_tag', data:{scene_ids:[3]}},
        'world-area-4702': {kind:'world_area', relations:[{role:'name_rule',id:'label-36'}]},
        'label-36': rule('label-36','2215081832',{target_type:'SubArea'}),
        'label-40': rule('label-40','2557506272',{place_name_id:'26_2'})};
    Object.assign(records, surfaceLabelRecords([{ id: 'map-label-sample', sceneId: 3, textKey: 'UI_MAP_AREA26_TITLE_2',
        gameObjectName: '26_2', entry: { PathID: '-3688014165754499514' }, nativeLabel: { group: 0, offset: 5676 } }],
        'verified-base', {UI_MAP_AREA26_TITLE_2:{hash:'364614943',text:original}}));
    return records;
}
test('scene marker and SubArea follow distinct SwitchName rows, retaining the original and raw quest parameters', () => {
    for (const lang of ['EN', 'CHS']) {
        const c = catalogue(lang), original = structuredClone(c[target]);
        assert.deepEqual(linkPlaceNameRules(c), [c[target]]);
        assert.deepEqual(rules(c[target]), ['label-40']);
        assert.deepEqual(rules(c['world-area-4702']), ['label-36']);
        assert.deepEqual({ ...c[target], relations: original.relations }, original);
        assert.deepEqual(c[target].texts, [{ role: 'name', text: lang === 'CHS' ? '沙之眼' : 'Eye of the Sands', hash: '364614943' }]);
        for (const [id, hash] of [['label-40', '2557506272'], ['label-36', '2215081832']]) {
            assert.deepEqual(c[id].texts, [{ role: 'replacement_name', text: lang === 'CHS' ? '圣显厅' : 'Khaj-Nisut', hash }]);
            assert.deepEqual(c[id].data.condition, { type: 'Quest', parameters: ['7305437', '2'] });
            assert(c[id].relations.some(r => r.role === 'condition_quest' && r.category === 'quest_step' && r.id === '7305437'));
        }
        assert.deepEqual(linkPlaceNameRules(c), []);
    }
});
test('scope exact IDs, reject cross-group ambiguity, and never use SubArea/foreign-tag rules as map targets', () => {
    const c = catalogue('EN'), place = c[target];
    // Real mixed-target rows (e.g. 78) can also carry a placeNameID.
    c['label-36'].data.place_name_id = '26_2';
    c.foreign = { id: 'foreign', kind: 'map_place', data: { ...place.data, scene_id: 5 }, relations: [
        { role: 'name_rule', category: 'maps', id: 'label-40' }] };
    c.tag = { kind: 'map_tag', data: { tag_type: 'Abyssalisle', scene_ids: [5] } };
    c.visibility = { id: 'label-open', kind: 'label', data: { target_type: 'Map', map_tag_type: 'Abyssalisle', action: 'Open', place_name_id: '26_2' } };
    linkPlaceNameRules(c);
    assert.deepEqual(rules(place), ['label-40']);
    assert.deepEqual(rules(c.foreign), ['label-open']);
    assert.equal(c.foreign.data.condition, undefined);
    c.same = { ...place, id: 'other-group', data: { ...place.data, native_label: { group: 1 } }, relations: [] };
    linkPlaceNameRules(c);
    assert.deepEqual(rules(c.same), []); assert.deepEqual(rules(place), []);
    delete c.same; c.tag.data.scene_ids.push(3);
    linkPlaceNameRules(c);
    assert.deepEqual(rules(place), []); assert.deepEqual(rules(c.foreign), []);
});
