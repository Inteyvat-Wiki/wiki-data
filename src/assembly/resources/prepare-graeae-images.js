const { imageSelection } = require('./image-selection');
const { records, assetMap, namedSprites, writePlan } = require('./image-plan');

function prepare(options) {
    const selection = imageSelection('graeaeImages', records(options, 'misc'));
    const map = assetMap(options.mapFile);
    const resources = namedSprites(selection.wanted, map.entries);
    const file = writePlan(options, 'graeaeImages', selection.digest, map.inputs, resources, 'largest');
    return { file, names: selection.wanted.size, candidates: Object.keys(resources).length };
}
module.exports = { prepare };
