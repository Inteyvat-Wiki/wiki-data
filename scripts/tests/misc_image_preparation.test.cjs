'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {prepareMiscImages} = require('../maintenance/prepare_misc_images.cjs');
function fixture(t, names) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(),'wiki-image-preparation-'));
    t.after(()=>{
        assert.equal(path.dirname(root),os.tmpdir()); assert(path.basename(root).startsWith('wiki-image-preparation-'));
        fs.rmSync(root,{recursive:true,force:true});
    });
    const manifest = path.join(root,'data/common/misc/assets.json');
    fs.mkdirSync(path.dirname(manifest),{recursive:true});
    fs.writeFileSync(manifest,JSON.stringify(names.map((name,i)=>({name,id:`item-${i}`,category:'misc',available:true}))));
    const source = path.join(root,'block.blk'); fs.writeFileSync(source,'synthetic block');
    const map = path.join(root, 'synthetic.map'); fs.writeFileSync(map, 'test asset map');
    return {root,manifest,source,workDirectory:path.join(root,'work'),map};
}
test('misc preparation writes one resource-tools plan without extraction or XML', t=>{
    const setup=fixture(t,['UI_A','UI_B','UI_Missing','1234']);
    const entry=(Name,Type,PathID)=>({Name,Type,PathID,Source:setup.source,Offset:Number(PathID),Container:'container'});
    let reads=0;
    const summary=prepareMiscImages({...setup,readMap(options){
        reads++; assert.deepEqual(options.names,['UI_A','UI_B','UI_Missing']);
        fs.writeFileSync(options.output, '{}');
        return {sha256:'fixture',entries:[entry('UI_A','Sprite','1'),entry('UI_A','Sprite','2'),entry('UI_A','Texture2D','3'),entry('UI_B','Texture2D','4')]};
    }});
    assert.equal(reads,1); assert.equal(summary.selected_unique_names,2); assert.equal(summary.selected_map_entries,3);
    assert.equal(summary.extraction_started,false);
    const report=JSON.parse(fs.readFileSync(path.join(setup.workDirectory,'misc-images-match-report.json')));
    assert.deepEqual(report.selected_names,[{name:'UI_A',kind:'Sprite',entries:2},{name:'UI_B',kind:'Texture2D',entries:1}]);
    assert.equal(report.diagnostics.length,2);
    assert.equal(summary.plan, path.join(setup.workDirectory,'misc-images-extract-plan.json'));
    assert.deepEqual(JSON.parse(fs.readFileSync(summary.plan)), {
        entries: [entry('UI_A','Sprite','1'),entry('UI_A','Sprite','2'),entry('UI_B','Texture2D','4')],
        inputs: [setup.manifest, setup.map, path.join(setup.workDirectory, 'misc-images-map.json')], selection:'largest',
    });
    assert.deepEqual(fs.readdirSync(setup.workDirectory).sort(), [
        'misc-images-extract-plan.json', 'misc-images-map.json', 'misc-images-match-report.json',
    ]);
    assert.throws(()=>prepareMiscImages({...setup,readMap(){throw new Error('must not load');}}),/already exists/);
});
test('unresolved-only manifests never load AnimeStudio and empty arrays retain their shape', t=>{
    const setup=fixture(t,['1234','0x1234']);
    const summary=prepareMiscImages({...setup,readMap(){throw new Error('must not load');}});
    assert.equal(summary.selected_map_entries,0);
    assert.deepEqual(JSON.parse(fs.readFileSync(summary.plan)), {entries: [], inputs: [setup.manifest], selection: 'largest'});
});
test('resource-tools rejects split inputs before starting extraction', t=>{
    const setup=fixture(t,['UI_A']);
    const {extractResources}=require('@inteyvat-wiki/resource-tools');
    const input = path.join(setup.root, 'split-input'); fs.mkdirSync(input);
    const source = path.join(input, 'bundle.blk'); fs.writeFileSync(source, 'fixture');
    fs.writeFileSync(source+'.split0','fixture');
    assert.throws(()=>extractResources({entries:[{Name:'UI_A',Type:'Sprite',PathID:'1',Source:source,Offset:1}],
        studio:path.join(setup.root,'not-installed'),game:'GI',output:setup.workDirectory}),/Refuse split-file merging/);
    assert(!fs.existsSync(setup.workDirectory));
});
test('changed manifests cannot produce accepted plans', t=>{
    const setup=fixture(t,['UI_A']);
    const readMap=()=>({entries:[{Name:'UI_A',Type:'Sprite',PathID:'1',Source:setup.source,Offset:1}]});
    assert.throws(()=>prepareMiscImages({...setup,readMap(){fs.appendFileSync(setup.manifest,' ');return readMap();}}),/Manifest changed/);
    assert(!fs.existsSync(path.join(setup.workDirectory,'misc-images-extract-plan.json')));
});
