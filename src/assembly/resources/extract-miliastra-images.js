const fs = require('node:fs');
const path = require('node:path');
const { extractResources } = require('@inteyvat-wiki/resource-tools');
const { readPlan, verifyPlan, records } = require('./image-plan');
const { folders } = require('./image-selection');
const requiredFolder = cacheFile => folders[readPlan(cacheFile).kind];

function prepare(options) {
    const { cacheFile, output, studio, dotnet, game = 'GI', timeoutMs } = options;
    const plan = readPlan(cacheFile);
    const cache = verifyPlan(plan, records(options, folders[plan.kind]));
    const file = path.resolve(output, 'extraction-report.json');
    const report = extractResources({ entries: Object.values(cache.resources).map(record => record.image),
        output: path.resolve(output), studio, dotnet, game, timeoutMs, selection: cache.image_selection,
        inputs: [path.resolve(cacheFile)] });
    fs.copyFileSync(cacheFile, path.join(output, 'resource-plan.json'), fs.constants.COPYFILE_EXCL);
    return { ...report, file };
}
module.exports = { prepare, requiredFolder };
