'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {createHash, randomUUID} = require('node:crypto');

const contains = (parent, child) => {
    const relative = path.relative(parent, child);
    return !relative || relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
};

// A failed generation/validation never changes the previous export. Windows
// cannot atomically replace a nonempty directory: retain a backup and roll back
// a failed second rename. Abrupt process termination may require restoring it.
function replaceExport(output, produce, validate, {protectedPaths = [], preserveParentsOf = [], retryAfterFirst} = {}) {
    const requested = path.resolve(output), parent = path.dirname(requested);
    if (requested === parent || requested === path.resolve(os.homedir())) throw new Error('Refusing broad export destination');
    fs.mkdirSync(parent, {recursive: true});
    const realParent = fs.realpathSync(parent), destination = path.join(realParent, path.basename(requested));
    if (destination === fs.realpathSync(os.homedir())) throw new Error('Refusing broad export destination');
    for (const input of protectedPaths.filter(Boolean)) {
        const resolved = fs.existsSync(input) ? fs.realpathSync(input) : path.resolve(input);
        if (contains(destination, resolved) || contains(resolved, destination)) throw new Error(`Export destination overlaps protected input: ${input}`);
    }
    for (const input of preserveParentsOf.filter(Boolean)) {
        const resolved = fs.realpathSync(input);
        if (contains(destination, resolved)) throw new Error(`Export destination contains protected directory: ${input}`);
    }
    if (fs.existsSync(destination)) {
        const info = fs.lstatSync(destination);
        if (!info.isDirectory() || info.isSymbolicLink()
            || ['.git', 'package.json', 'node_modules', 'src'].some(name => fs.existsSync(path.join(destination, name))))
            throw new Error(`Refusing non-export directory: ${destination}`);
    }
    const identity = createHash('sha256').update(process.platform === 'win32' ? destination.toLowerCase() : destination).digest('hex').slice(0, 20);
    const lock = path.join(realParent, `.inteyvat-export-${identity}.lock`);
    try { fs.mkdirSync(lock); }
    catch (error) { if (error.code === 'EEXIST') throw new Error(`Export is locked: ${lock}`); throw error; }
    let stage, previous, failure;
    try {
        stage = fs.mkdtempSync(path.join(realParent, '.inteyvat-export-stage-'));
        produce(stage);
        if (retryAfterFirst?.(stage)) {
            // This directory was allocated above under the export lock, never a
            // previous/published dataset. A fresh directory avoids orphan assets.
            if (path.dirname(stage) !== realParent || fs.realpathSync(stage) !== stage)
                throw new Error('Unexpected export staging directory');
            fs.rmSync(stage, {recursive: true});
            stage = fs.mkdtempSync(path.join(realParent, '.inteyvat-export-stage-'));
            produce(stage);
        }
        validate(stage);
        if (fs.existsSync(destination)) {
            const backup = path.join(realParent, `.inteyvat-export-previous-${randomUUID()}`);
            fs.renameSync(destination, backup);
            previous = backup;
        }
        try { fs.renameSync(stage, destination); }
        catch (error) {
            if (previous && !fs.existsSync(destination)) {
                try { fs.renameSync(previous, destination); previous = undefined; }
                catch (rollback) {
                    throw new AggregateError([error, rollback], 'Export promotion and rollback both failed', {cause: error});
                }
            }
            throw error;
        }
        return {output: destination, ...(previous ? {previousOutput: previous} : {})};
    } catch (error) {
        const retained = stage && fs.existsSync(stage) ? ` Incomplete output retained at ${stage}.` : '';
        const backup = previous ? ` Previous output retained at ${previous}.` : '';
        failure = new Error(`${error instanceof Error ? error.message : String(error)}${retained}${backup}`, {cause: error});
        throw failure;
    } finally {
        try { fs.rmdirSync(lock); }
        catch (unlock) {
            const message = 'Could not release export lock: ' + lock;
            if (failure) throw new AggregateError([failure, unlock], failure.message + ' ' + message, {cause: failure});
            throw new Error('Export promoted, but ' + message, {cause: unlock});
        }
    }
}

module.exports = {replaceExport};
