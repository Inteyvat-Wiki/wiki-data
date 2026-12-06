const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const resources = path.resolve(__dirname, '../../src/assembly/resources');
const kinds = {worldAreas:'world-areas', mapAreaConfigs:'map-area-configs', mapIcons:'map-icons', mapAtlas:'map-atlas',
    maps:'maps', mapEntries:'map-entries', mapBase:'map-base', mapFog:'map-fog', mapEffects:'map-effects',
    mapLimitOutlines:'map-limit-outlines', levelTags:'level-tag-groups', mapCrossScenes:'map-cross-scenes'};

test('public map preparers uniformly forward one pinned client and return their adapter output', () => {
    const exported = {}, calls = [];
    vm.runInNewContext(fs.readFileSync(path.join(resources,'index.js'),'utf8'), {exports:exported, require(name) {
        if(name==='node:path') return path;
        return {prepare(options){calls.push({name,options}); return {file:'actual.json'};}};
    }});
    const client = {}, snapshotId = 'a'.repeat(64);
    for (const [kind, file] of Object.entries(kinds)) {
        assert.equal(typeof require(path.join(resources,file)).prepare,'function');
        const result = exported.prepare(kind, {client,snapshotId,output:'new',dotnet:'dotnet',sceneIds:[3]});
        const call = calls.at(-1);
        assert.equal(call.name,'./'+file); assert.equal(call.options.client,client); assert.equal(call.options.snapshotId,snapshotId);
        assert.equal(call.options.dotnet,'dotnet'); assert.equal(result.cachePath,path.resolve('actual.json'));
    }
});
test('map native bridge calls propagate the explicit dotnet host, including shared cross-scene options', () => {
    let count = 0;
    for (const file of Object.values(kinds)) {
        const source = fs.readFileSync(path.join(resources,file+'.js'),'utf8');
        const calls = source.matchAll(/(?:tools|resources)\.(readAssetMap|inspectResourceFiles|extractRawResources|extractResources|extractSpriteResources|extractMeshResources)\(\{([\s\S]*?)\}\)/g);
        for (const [,method,args] of calls) {
            count++;
            if(args.includes('...sdk')) assert.match(source,/const sdk = {[^}]*\bdotnet\b/);
            else assert.match(args,/\bdotnet\b/,file+'.'+method);
        }
    }
    assert(count>=30);
});
