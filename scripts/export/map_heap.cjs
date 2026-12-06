'use strict';
const os = require('node:os');
const v8 = require('node:v8');
const MiB = 1024 * 1024;

// The native atlas resolves a large Unity object graph. Size only this CLI
// invocation, not the shell, and never override an operator's explicit limit.
function mapHeap(config, {command, apply, target = 'all', preparedOnly}, {
    args = process.execArgv, options = process.env.NODE_OPTIONS || '', memory = os.totalmem(),
    constrained = process.constrainedMemory?.(), current = v8.getHeapStatistics().heap_size_limit,
} = {}) {
    if (preparedOnly || !((command === 'prepare-maps' && apply) || (command === 'export' && ['maps', 'all'].includes(target)))) return;
    if (config.query.backend !== 'snapshot' || !['root', 'assetMap', 'studio'].every(k => config.resources[k])) return;
    if (/(?:^|[\s"'])--max[-_]old[-_]space[-_]size(?:[-_]percentage)?(?:[=\s"']|$)/.test([options, ...args].join(' '))) return;
    const usable = constrained > 0 ? Math.min(memory, constrained) : memory;
    const mb = Math.min(12 * 1024, Math.floor(usable / (2 * MiB)));
    if (mb > current / MiB) return mb;
}
module.exports = {mapHeap};
