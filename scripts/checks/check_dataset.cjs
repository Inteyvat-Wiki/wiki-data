'use strict';
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {validateExports} = require('./check_exports.cjs');

function validateDataset(root) {
    root = path.resolve(root);
    const report = validateExports(root);
    if (report.errors.length) {
        const details = report.errors.slice(0, 3).map(item => item.path + ': ' + item.message).join('; ');
        throw new Error('Export validation failed (' + report.errors.length + ' errors): ' + details);
    }
    const checked = spawnSync(process.execPath, ['--import', 'tsx', path.join(__dirname, 'check_map_export.ts'), root], {
        cwd: path.resolve(__dirname, '../..'), encoding: 'utf8', windowsHide: true, maxBuffer: 4 * 1024 * 1024,
    });
    if (checked.error || checked.status !== 0) throw new Error('Map export validation failed; run npm run check:maps:export -- <output> for details');
}
module.exports = {validateDataset};
if (require.main === module) {
    try {
        if (process.argv.length !== 3) throw new Error('Usage: npm run check:dataset -- <output>');
        validateDataset(process.argv[2]);
        console.log('Dataset validation passed.');
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
