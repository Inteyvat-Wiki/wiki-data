const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

const folders = Object.freeze({ miliastra: 'miliastra', profileFrames: 'misc', tcgPortraits: 'tcg', graeaeImages: 'misc' });

/** Only include identities used by the preparer, never translations, order or other folders. */
function imageSelection(kind, rows) {
    assert(Object.hasOwn(folders, kind), 'Unknown image plan kind: ' + kind);
    const wanted = new Set(), portraits = new Map();
    for (const row of rows) {
        if (kind === 'miliastra' || kind === 'profileFrames') {
            if (!(kind === 'miliastra' ? ['costume','suit','catalog'] : ['profile_frame']).includes(row.type)) continue;
            const icons = row.images.filter(image => image.kind === 'icon');
            assert.equal(icons.length, 1, 'Expected one primary icon: ' + row.id);
            const hash = icons[0].name;
            assert(typeof hash === 'string' && /^(?:0|[1-9]\d{0,19})$/.test(hash)
                && BigInt(hash) <= 0xffffffffffffffffn, 'Invalid exact UInt64 icon: ' + row.id);
            wanted.add(hash);
        } else if (kind === 'tcgPortraits' && row.type === 'stage') {
            assert(Object.hasOwn(row, 'opponentPortrait'), 'Rebuild tcg snapshot with opponentPortrait: ' + row.id);
            const portrait = row.opponentPortrait;
            if (!portrait?.talkIcon) continue; // regular Avatar fallback is not an extraction request
            const name = portrait.talkIcon.circle;
            assert(Number.isSafeInteger(portrait.id) && typeof name === 'string' && /^UI_[A-Za-z0-9_]+$/.test(name),
                'Invalid circular portrait: ' + portrait.id);
            if (portraits.has(portrait.id)) assert.equal(portraits.get(portrait.id), name, 'Conflicting circular portrait');
            portraits.set(portrait.id, name); wanted.add(name);
        } else if (kind === 'graeaeImages' && row.type === 'graeae_message') {
            for (const node of row.message_thread.nodes) {
                if (node.kind !== 'IMAGE') continue;
                const name = node.image?.name?.split('/').at(-1);
                assert(typeof name === 'string' && /^UI_[A-Za-z0-9_]+$/.test(name), 'Missing full attachment resource: ' + node.id);
                wanted.add(name);
            }
        }
    }
    const keys = kind === 'tcgPortraits' ? [...portraits].sort(([a],[b]) => a - b) : [...wanted].sort();
    const digest = createHash('sha256').update(JSON.stringify([kind, keys])).digest('hex');
    return { wanted, digest, portraits: portraits.size };
}
module.exports = { folders, imageSelection };
