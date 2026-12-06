const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { assetKey } = require('./map-evidence');
const { parseIndex } = require('./resource-index');
const tools = require('@inteyvat-wiki/resource-tools');

// Short Container values are only lookup hints. For full client art paths
// the exact UInt64 key in the client art index must identify the same pack.
function bindArtPaths({requests, map, output, resourceRoot, studio, game, dotnet, timeoutMs}) {
    const wanted = requests.filter(value => value.startsWith('ART/'));
    if (game !== 'GI' || !wanted.length) return {bindings: new Map(), inputs: []};
    const root = fs.realpathSync(resourceRoot), inputs = [];
    const sdk = {studio, game, dotnet, timeoutMs, map};
    const lookup = (file, types, containers) => {
        const report = tools.readAssetMap({...sdk, output: file, types, containers});
        assert.equal(path.resolve(report.map), path.resolve(map), 'Wrong image path AssetMap');
        inputs.push(file);
        return report.entries;
    };
    const tree = row => {
        const relative = path.relative(root, fs.realpathSync(row.Source));
        const [name, assetBundles, blocks] = relative.split(path.sep);
        assert(!path.isAbsolute(relative) && ['StreamingAssets','Persistent'].includes(name)
            && assetBundles === 'AssetBundles' && blocks === 'blocks', 'Image path outside configured client blocks: ' + row.Source);
        return name;
    };
    const active = rows => {
        const patch = rows.filter(row => tree(row) === 'Persistent');
        return patch.length ? patch : rows;
    };
    const entries = active(lookup(path.join(output, 'art-index-map.json'), ['MiHoYoBinData'], ['111'])
        .filter(row => row.Name === '0000006f' && row.PathID === '3' && row.Offset === 0 && path.basename(row.Source) === '31049740.blk'));
    assert.equal(entries.length, 1, 'Expected one active client art index for full resource paths');
    const indexOutput = path.join(output, 'art-index');
    const raw = tools.extractRawResources({...sdk, entries, output: indexOutput, format: 'payload', inputs: [map, ...inputs]});
    assert(raw.status === 'complete' && raw.resources.length === 1, 'Incomplete client art index');
    inputs.push(path.join(indexOutput, 'extraction-report.json'), raw.resources[0].file);
    const keys = new Map(wanted.map(value => [value, assetKey(value)]));
    const index = parseIndex(fs.readFileSync(raw.resources[0].file), new Set([...keys.values()].map(row => row.resource_key)), {allowMissing: true});
    const found = [...keys].filter(([, key]) => index.has(key.resource_key));
    if (!found.length) return {bindings: new Map(), inputs};
    const images = lookup(path.join(output, 'art-image-map.json'), ['Sprite', 'Texture2D'], [...new Set(found.map(([, key]) => key.container))]);
    const bindings = new Map(found.map(([value, key]) => {
        const {block, offset} = index.get(key.resource_key).pack;
        const name = path.posix.basename(value).replace(/\.(Sprite|Texture2D|png|jpe?g|tga)$/i, '');
        const matches = active(images.filter(row => row.Container === key.container && row.Offset === offset
            && row.Name === name && Number(path.basename(row.Source, '.blk')) === block));
        return [value, matches];
    }));
    return {bindings, inputs};
}

function prepare({paths, output, ...options}) {
    assert(Array.isArray(paths) && paths.length, 'Image path plan requires paths');
    assert(options.resourceRoot, 'Configure resources.root for image path queries');
    const requests = [...new Set(paths.map(row => tools.normalizeImageResourcePath(typeof row === 'string' ? row : row?.path)))];
    fs.mkdirSync(output);
    const {bindings, inputs} = bindArtPaths({...options, requests, output});
    const result = tools.extractImagesByPath({...options, output: path.join(output, 'lookup'), requests: paths, bindings, inputs});
    return {...result, diagnostics: []};
}

module.exports = {prepare};
