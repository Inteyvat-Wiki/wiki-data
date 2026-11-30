'use strict';
// Run on the destination through SSH. The bearer token never crosses plaintext networks.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const http = require('node:http');
const {pipeline} = require('node:stream');
const {createHash} = require('node:crypto');

// Keep this entry standalone: it also runs on a host without wiki-data installed.
// Validate before reading credentials or making any request, and upload the same
// opened file rather than resolving the filename again after the preflight.
function verifyBundle(fd, expected) {
    const stat = fs.fstatSync(fd);
    assert(stat.isFile() && Number.isSafeInteger(stat.size), 'Regular bundle file required');
    let position = 0;
    function read(length) {
        assert(length <= stat.size - position, 'Truncated upload bundle');
        const buffer = Buffer.alloc(length);
        let offset = 0;
        while (offset < length) {
            const count = fs.readSync(fd, buffer, offset, length - offset, position + offset);
            assert(count > 0, 'Truncated upload bundle');
            offset += count;
        }
        position += length;
        return buffer;
    }
    const magic = Buffer.from('INTEYVAT-WIKI-DATA/1\n');
    assert(read(magic.length).equals(magic), 'Invalid upload bundle magic');
    const length = read(4).readUInt32BE();
    assert(length > 0 && length <= 64 * 1024 ** 2, 'Invalid upload manifest length');
    const bytes = read(length);
    const releaseId = createHash('sha256').update(bytes).digest('hex');
    assert.equal(releaseId, expected, 'Bundle does not match the expected release');
    const manifest = JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes));
    assert(manifest.schema === 1 && Array.isArray(manifest.files) && manifest.files.length > 0
        && manifest.files.length <= 250000 && Number.isSafeInteger(manifest.totalBytes)
        && manifest.totalBytes > 0 && manifest.totalBytes <= 20 * 1024 ** 3, 'Invalid upload manifest');
    assert.equal(position + manifest.totalBytes + 32, stat.size, 'Upload bundle length mismatch');
    let total = 0;
    for (const file of manifest.files) {
        assert(Number.isSafeInteger(file.size) && file.size > 0 && file.size <= 256 * 1024 ** 2
            && typeof file.sha256 === 'string' && /^[a-f0-9]{64}$/.test(file.sha256), 'Invalid upload file metadata');
        assert(file.size <= manifest.totalBytes - total, 'Upload payload length mismatch');
        const hash = createHash('sha256');
        for (let remaining = file.size; remaining > 0;) {
            const chunk = read(Math.min(remaining, 1024 * 1024));
            hash.update(chunk);
            remaining -= chunk.length;
        }
        assert.equal(hash.digest('hex'), file.sha256, 'Upload bundle file checksum mismatch');
        total += file.size;
    }
    assert.equal(total, manifest.totalBytes, 'Upload payload length mismatch');
    assert.equal(read(32).toString('hex'), releaseId, 'Invalid upload bundle trailer');
    const after = fs.fstatSync(fd);
    for (const key of ['size', 'mtimeMs', 'ctimeMs', 'ino', 'dev'])
        assert.equal(after[key], stat[key], 'Upload bundle changed during verification');
    return {releaseId, size: stat.size, fileCount: manifest.files.length, totalBytes: total};
}

function publicError(body) {
    // Only known, fixed server messages may be logged. Never echo arbitrary
    // response bodies, headers, paths, or credentials on an error response.
    const allowed = new Set(['Missing or invalid dataset image', 'Invalid UTF-8 JSON',
        'Invalid PNG header', 'Invalid PNG header or ending', 'File checksum mismatch',
        'Invalid dataset structure', 'Truncated upload', 'Unexpected upload bytes',
        'Upload timed out', 'Upload connection interrupted', 'Dataset publication failed',
        'Another upload is in progress', 'Base release changed', 'Missing image override is disabled', 'Invalid missing image override']);
    try { const message = JSON.parse(body).message; return allowed.has(message) ? ` (${message})` : ''; }
    catch { return ''; }
}

function missingImageCount(value) {
    assert(typeof value === 'string' && /^(0|[1-9][0-9]*)$/.test(value)
        && Number.isSafeInteger(Number(value)), 'Server did not confirm the missing-image exception');
    return Number(value);
}

async function main(args = process.argv.slice(2)) {
    const allowMissingImages = args.length === 3 && args[2] === '--allow-missing-images';
    assert(args.length === 2 || allowMissingImages, 'Usage: linux-upload-bundle.cjs BUNDLE EXPECTED_RELEASE_SHA256 [--allow-missing-images]');
    const [filename, expected] = args;
    assert(/^[a-f0-9]{64}$/.test(expected), 'Expected release SHA-256 is required');
    assert(fs.statSync(filename).isFile() && !fs.lstatSync(filename).isSymbolicLink(), 'Regular bundle file required');
    const fd = fs.openSync(filename, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0));
    try {
        const verified = verifyBundle(fd, expected);
        await uploadBundle(fd, expected, allowMissingImages, verified);
    } finally { fs.closeSync(fd); }
}

async function uploadBundle(fd, expected, allowMissingImages, verified) {
    const config = fs.readFileSync('/etc/inteyvat-wiki/environment', 'utf8');
    const token = /^WIKI_UPLOAD_TOKEN=([a-f0-9]{64})$/m.exec(config)?.[1];
    assert(token, 'Upload token is missing');
    const url = 'http://127.0.0.1:4780/api/admin/data';
    const status = await fetch(url, {headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(10000)});
    assert(status.ok, `Upload status failed: ${status.status}`);
    const current = await status.json();
    const result = await new Promise((resolve, reject) => {
        const request = http.request(url, {method: 'POST', headers: {
            Authorization: `Bearer ${token}`,
            'content-type': 'application/vnd.inteyvat-wiki.data-bundle',
            'content-length': verified.size,
            'x-wiki-base-release': current.releaseId || 'none',
            ...(allowMissingImages ? {'x-wiki-allow-missing-images': '1'} : {}),
        }}, response => {
            let body = '';
            response.setEncoding('utf8');
            response.on('data', part => { body += part; if (body.length > 65536) response.destroy(new Error('Excessive response')); });
            response.on('error', reject);
            response.on('end', () => {
                if (response.statusCode !== 200) return reject(new Error(`Upload failed: HTTP ${response.statusCode}${publicError(body)}`));
                try {
                    const receipt = JSON.parse(body);
                    if (allowMissingImages) receipt.missingImageCount = missingImageCount(response.headers['x-wiki-missing-image-count']);
                    resolve(receipt);
                } catch { reject(new Error('Invalid upload response or missing-image acknowledgement; inspect server status before retrying')); }
            });
        });
        request.setTimeout(120000, () => request.destroy(new Error('Upload idle timeout')));
        // Final server validation and durable commit do not produce network bytes.
        // They remain bounded by the total deadline below.
        request.once('finish', () => request.setTimeout(0));
        const deadline = setTimeout(() => request.destroy(new Error('Upload total timeout')), 35 * 60 * 1000);
        request.on('close', () => clearTimeout(deadline));
        request.on('error', reject);
        pipeline(fs.createReadStream(null, {fd, start: 0, autoClose: false}), request, error => {if (error) reject(error);});
    });
    assert.equal(result.releaseId, expected, 'Server published a different release');
    assert.equal(result.fileCount, verified.fileCount, 'Server published a different file count');
    assert.equal(result.totalBytes, verified.totalBytes, 'Server published a different payload size');
    console.log(JSON.stringify(result));
}
module.exports = {main, publicError, missingImageCount, verifyBundle};
if (require.main === module) main().catch(error => {console.error(error.message); process.exitCode = 1;});
