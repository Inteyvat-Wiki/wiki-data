const { imageSelection } = require('./image-selection');
const { records, assetMap, namedSprites, writePlan } = require('./image-plan');

function prepare(options) {
    const selection = imageSelection('tcgPortraits', records(options, 'tcg'));
    const map = assetMap(options.mapFile);
    const resources = namedSprites(selection.wanted, map.entries);
    const file = writePlan(options, 'tcgPortraits', selection.digest, map.inputs, resources, 'largest');
    return { file, portraits: selection.portraits };
}
module.exports = { prepare };
