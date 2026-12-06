const test = require('node:test'), assert = require('node:assert/strict');
const {archiveImageAssembly, assembleFrame} = require('../../src/assembly/archive-images.ts');
const image = (name, kind) => ({name, kind});
const row = (id, images = [], relations = []) => ({id, type:id.split('-')[0], images, relations, source:{}});
const hit = {subAssetId:42, pack:{block:1, offset:2}, image:{Name:'UI_Native', PathID:'-23456789012345678'}};

test('Miliastra recovers target, unambiguous equal-hash and native images from the complete source catalogue', () => {
    const rows = [
        row('costume-1', [image('42','icon'), image('UI_Material','material_icon')]),
        row('catalog-2', [image('42','icon')], [{category:'miliastra',role:'costume',id:'costume-1'}]),
        row('suit-3', [image('42','icon')]),
    ];
    const before = structuredClone(rows);
    const run = records => {
        const assemble = archiveImageAssembly('miliastra', records, hash => {assert.equal(hash,'42'); return hit;});
        return records.map(source => {const copy = structuredClone(source); assemble(copy); return copy;});
    };
    const [,catalog,suit] = run(rows);
    assert.deepEqual(catalog.images, [image('42','icon'), image('UI_Material','costume_icon'), image('UI_Native','resource_icon')]);
    assert.deepEqual(suit.images, [image('42','icon'), image('UI_Material','hash_icon'), image('UI_Native','resource_icon')]);
    assert.deepEqual(catalog.source, {});
    assert.deepEqual(rows, before);
    rows.push(row('costume-4',[image('42','icon'), image('UI_Other','material_icon')]));
    assert(!run(rows)[2].images.some(i => i.kind === 'hash_icon'));
    const frame = row('profile_frame-9', [image('42','icon')]); frame.source.references = ['42'];
    assembleFrame(frame, () => hit);
    assert.deepEqual(frame.source.references, ['42']);
    assert.deepEqual(frame.images, [image('42','icon'), image('UI_Native','resource_icon')]);
});
test('only linked opponent stages lend a player their unique display portrait, including regular fallbacks', () => {
    const stage = (id, role, portrait) => ({...row('stage-'+id, [], [{category:'tcg', id:'player-1',role}]), opponentPortrait:portrait});
    const rows = [row('player-1'), stage(1, 'player', {id:7,talkIcon:{circle:'UI_Circle',icon:'UI_Normal'}}),
        stage(2,'dialogue_participant',{id:9,avatarIcon:'UI_Avatar'}), stage(3,'player', null)];
    rows[0].source.references = ['Talk:1', 'GCGTalk:1:happyTalkId'];
    let assemble = archiveImageAssembly('tcg', rows);
    const copy = i => {const result = structuredClone(rows[i]); assemble(result); return result;};
    assert.deepEqual(copy(0).images, [image('UI_Circle','player')]);
    assert.deepEqual(copy(0).source.references, ['Talk:1', 'GCGTalk:1:happyTalkId']);
    assert.deepEqual(copy(1).images, [image('UI_Circle','opponent')]);
    assert.deepEqual(copy(2).images, [image('UI_Avatar','opponent')]);
    rows[2].relations[0].role = 'player'; assemble = archiveImageAssembly('tcg', rows);
    assert.deepEqual(copy(0).images, []);
    assert.deepEqual(copy(0).diagnostics, ['ambiguous_stage_opponent_portrait']);
});
