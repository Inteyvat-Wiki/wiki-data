const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { sha256, readResourceCache } = require('./image-plan');
const tcg = require('./prepare-tcg-portraits'), graeae = require('./prepare-graeae-images');

test('stage talk icon and full message attachment select all exact Sprite variants without raw tables', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'named-images-'));
    t.after(() => fs.rmSync(root, {recursive:true, force:true}));
    const file = f => path.join(root, f), map = file('client.map'), mapFile = file('report.json');
    fs.writeFileSync(map, 'map');
    const entries = ['UI_Circle','UI_Full','UI_Fallback','UI_Thumb'].flatMap((Name,i) =>
        ['Sprite','Texture2D','Sprite'].map((Type,j) => ({Name, Type, Source:'block', PathID:String(3*i+j)})));
    const report = {map, sha256:sha256('map'), entries};
    const save = () => fs.writeFileSync(mapFile, JSON.stringify(report)); save();
    const portrait = {id:7, talkIcon:{circle:'UI_Circle', icon:'UI_Other'}, avatarIcon:'UI_Fallback'};
    const snapshotId = '4'.repeat(64), client = {snapshotId,
        tcg:() => [{type:'stage', opponentPortrait:portrait}, {type:'stage', opponentPortrait:portrait},
            {type:'stage', opponentPortrait:{id:8, avatarIcon:'UI_Fallback'}}, {type:'player'}],
        misc:() => [{type:'graeae_message', message_thread:{nodes:[
            {kind:'IMAGE', image:{name:'ART/Full/UI_Full'}}, {kind:'TEXT', image:{name:'UI_Thumb'}}]}}]};
    for (const [kind, api, expected] of [['tcgPortraits', tcg, 'UI_Circle'], ['graeaeImages', graeae, 'UI_Full']]) {
        const options = {mapFile, output:file(kind), client, snapshotId};
        const result = api.prepare(options);
        assert.equal(result.portraits ?? result.names, 1);
        const rows = kind === 'tcgPortraits' ? client.tcg() : client.misc();
        const plan = readResourceCache(result.file, kind, rows);
        assert.throws(() => readResourceCache(result.file, kind, []), /Stale image selection/);
        assert.deepEqual(Object.values(plan.resources).map(row => row.image), entries.filter(e => e.Type === 'Sprite' && e.Name === expected));
        assert.equal(plan.image_selection, 'largest');
        assert.deepEqual(plan.inputs.map(row => row.file), [mapFile,map]);
        assert.throws(() => api.prepare(options), /EEXIST/);
    }
    const options = {mapFile, output:file('invalid'), client, snapshotId};
    report.entries = [...entries, entries[3]]; save();
    assert.throws(() => graeae.prepare(options), /Duplicate named resource identity/);
    report.entries = []; save();
    assert.throws(() => tcg.prepare(options), /Missing named Sprite/);
    delete portrait.talkIcon.circle;
    assert.throws(() => tcg.prepare(options), /Invalid circular portrait/);
    client.misc = () => [{type:'graeae_message', message_thread:{nodes:[{kind:'IMAGE'}]}}];
    assert.throws(() => graeae.prepare(options), /Missing full attachment/);
    fs.writeFileSync(map, 'changed');
    client.misc = () => [];
    assert.throws(() => graeae.prepare(options), /Asset map snapshot changed/);
    assert.throws(() => readResourceCache(file('graeaeImages'), 'graeaeImages', [{type:'graeae_message', message_thread:{nodes:[{kind:'IMAGE', image:{name:'UI_Full'}}]}}]), /Stale image plan/);
    assert(!fs.existsSync(options.output));
});
