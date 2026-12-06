// Archive paths are pinned independently of the text source. The 5.0 and 5.1
// activities reference the same sprite. The two 5.8 sprite references are kept.
const byActivity = {
    5064: ['region-intros/UI_Activity_Michiae_Bg.png'],
    5075: ['region-intros/UI_Activity_Chasm_Bg.png'],
    5093: ['region-intros/UI_Activity_Sumeru_Bg.png'],
    5102: ['region-intros/UI_Activity_Sumeru_CWSM_Bg.png'],
    5126: ['region-intros/UI_Activity_Sumeru_QHSD_Bg.png'],
    5131: ['region-intros/UI_Activity_Sumeru_TMHY_Bg.png'],
    5158: ['region-intros/UI_Activity_Fontaine_Panorama.png'],
    5163: ['UI_Activity_Fountaine_FDKXY_Bg'],
    5168: ['UI_Activity_Fountaine_FDFYT_Bg'],
    5180: ['UI_Activity_ChenyuValley_Bg'],
    5196: ['UI_Activity_Deep_Bg'],
    5226: ['UI_Activity_Natlan_Bg'],
    5241: ['UI_Activity_Natlan_Bg'],
    5239: ['UI_Activity_HJC_Bg'],
    5258: ['UI_Activity_Natlan_5_5_Bg'],
    5282: ['UI_Activity_ConfigTheNatlan_5_8_Bg', 'UI_Activity_ConfigTheNatlan_5_8_Bg02'],
    5284: ['UI_Activity_ConfigTheNodKrai_6_0_Bg'],
    5306: ['UI_Activity_ConfigTheNodKrai_6_3_Bg'],
    5321: ['UI_Activity_ConfigTheFirmament_6_5_Bg'],
    5332: ['UI_Activity_ConfigTheNodKrai_6_7Bg'],
    5340: ['UI_Activity_ConfigTheSnezhnaya_7_0_Bg'],
    5354: ['UI_Activity_ConfigTheSnezhnaya_7_2_Bg'],
};

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { records } = require('./image-plan');
const cacheKind = 'region-intro-images';

function regionIntroBackgrounds(activity) {
    return (byActivity[activity] || []).map(ref => ref.includes('/')
        ? {kind: 'bundled', path: ref} : {kind: 'client', name: ref});
}

function readPreparedBackground(cacheFile, name) {
    assert(/^UI_Activity_[\w-]+$/.test(name), 'Invalid region introduction background name');
    if (!cacheFile) return null;
    const report = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    assert(report.schema === 1 && report.kind === cacheKind && Array.isArray(report.names), 'Invalid prepared region backgrounds');
    return report.names.includes(name) ? path.join(path.dirname(cacheFile), name + '.png') : null;
}

function prepare(options, tools = require('@inteyvat-wiki/resource-tools')) {
    const {output, studio, map, game, dotnet, resourceRoot, directories} = options;
    const names = [...new Set(records(options, 'regionintros').flatMap(record =>
        regionIntroBackgrounds(record.id).flatMap(image => image.kind === 'client' ? [image.name] : [])))];
    const selections = new Map(), inputs = [];
    const resourcePath = name => 'region-intros/' + name + '.png';
    fs.mkdirSync(output);
    if (names.length && directories?.length) {
        // Explicit archives provide complete paths, not a recursive same-name search.
        for (const name of names) {
            const files = [...new Set(directories.map(directory => path.resolve(directory, name + '.png')))]
                .filter(file => fs.existsSync(file));
            assert.equal(files.length, 1, 'Expected one explicit historical PNG for ' + name);
            assert(fs.lstatSync(files[0]).isFile(), 'Historical PNG input must be a regular file: ' + files[0]);
            selections.set(name, {file: files[0], source: 'archive'});
        }
    } else if (names.length) {
        assert(studio && map && game && resourceRoot, 'Configure matching resources.root, .assetMap and .studio, or supply historical PNG directories');
        const work = path.join(output, 'native'), inventory = path.join(work, 'asset-map.json');
        fs.mkdirSync(work);
        const {entries, map: sourceMap} = tools.readAssetMap({studio, map, dotnet, output: inventory, names, types: ['Sprite']});
        assert.equal(path.resolve(sourceMap), path.resolve(map), 'Wrong region intro asset map');
        const bindings = new Map(names.map(name => {
            const rows = entries.filter(entry => entry.Name === name && entry.Type === 'Sprite');
            const unique = new Map(rows.map(row => [JSON.stringify([row.Source, row.Offset, row.PathID]), row]));
            assert.equal(unique.size, 1, 'Expected one client Sprite for ' + name + '; choose an explicit historical archive if missing or ambiguous');
            return [resourcePath(name), [...unique.values()]];
        }));
        const requested = new Map(names.map(name => [resourcePath(name), name]));
        const result = tools.extractImagesByPath({studio, map, game, dotnet, output: path.join(work, 'lookup'), resourceRoot,
            requests: [...requested.keys()].map(path => ({path, type: 'Sprite'})), bindings, inputs: [inventory]});
        for (const row of result.images) {
            const name = requested.get(row.path);
            assert(name && !selections.has(name), 'Unexpected extracted region introduction background');
            selections.set(name, {file: row.image.file, source: 'client', entry: row.entry});
        }
        inputs.push(inventory, result.file);
    }
    const evidence = names.map(name => {
        const selection = selections.get(name);
        assert(selection, 'Missing extracted region introduction background: ' + name);
        const {width, height} = tools.readPngHeader(selection.file);
        fs.copyFileSync(selection.file, path.join(output, name + '.png'), fs.constants.COPYFILE_EXCL);
        return {name, ...selection, width, height};
    });
    const file = path.join(output, 'backgrounds.json');
    fs.writeFileSync(file, JSON.stringify({schema: 1, kind: cacheKind, names, inputs, backgrounds: evidence}, null, 2), {flag: 'wx'});
    return {file, imported: names.length, diagnostics: []};
}
module.exports = { regionIntroBackgrounds, readPreparedBackground, prepare };
