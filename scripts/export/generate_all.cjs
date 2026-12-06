'use strict';
// Historical npm run gen -- OUTPUT, using the same transaction as export all.
const path = require('node:path');
const args = process.argv.slice(2);
if (args.length && !args[0].startsWith('--')) process.env.WIKI_DATA_OUTPUT = path.resolve(args.shift());
require('../pipeline.cjs').main(['export', 'all', ...args]).catch(error => {
    console.error(error); process.exitCode = 1;
});
