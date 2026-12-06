const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PNG } = require('pngjs');

test('every homepage section has a fixed game sprite in project assets', () => {
    const assets = path.resolve(__dirname, '../../assets');
    const menu = JSON.parse(fs.readFileSync(path.join(assets, 'common/menu.json'), 'utf8'));
    const sections = ['character', 'weapon', 'outfit', 'artifact', 'material', 'living-being', 'geography',
        'map', 'travel-log', 'book', 'readable', 'serenitea', 'tcg', 'miliastra', 'misc'];
    assert.deepEqual(Object.keys(menu).sort(), sections.sort());
    const files = Object.values(menu).map(({icon}) => {
        assert.match(icon, /^\/images\/menu\/UI_[A-Za-z0-9_]+\.png$/);
        const { data } = PNG.sync.read(fs.readFileSync(path.join(assets, icon)));
        const has_gray_ink = data.some((value, i) => i % 4 === 0 && value === 96 &&
            data[i + 1] === 96 && data[i + 2] === 96 && data[i + 3] === 255);
        assert.ok(has_gray_ink, `Missing opaque #606060 glyph: ${icon}`);
        assert.ok(data.some((a, i) => i % 4 === 3 && a < 2), `Missing transparent background: ${icon}`);
        return path.posix.basename(icon);
    });
    assert.deepEqual(files.sort(), fs.readdirSync(path.join(assets, 'images/menu')).sort());
});
