const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');

test('declared script entry points exist before commands are offered to maintainers', () => {
    const metadata = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    for (const [name, command] of Object.entries(metadata.scripts)) {
        for (const match of command.matchAll(/(?:^|\s)(?:\.\/)?(scripts\/[\w/_.-]+\.(?:[cm]?js|[cm]?ts))(?=\s|$)/g)) {
            assert(fs.statSync(path.join(root, match[1]), { throwIfNoEntry: false })?.isFile(), `${name}: missing ${match[1]}`);
        }
    }
});

test('the dispatcher, shared workflow and sandbox reference existing script files', () => {
    for (const caller of ['scripts/pipeline.cjs', '.github/workflows/check-consumer.yml', 'scripts/deployment/sandbox-guest.cjs']) {
        const text = fs.readFileSync(path.join(root, caller), 'utf8');
        const matches = [...text.matchAll(/\bscripts\/[\w/.-]+\.(?:[cm]?js|[cm]?ts|json)(?=[\s'"`),]|$)/g)];
        assert(matches.length > 0, `${caller} did not reference any script targets`);
        for (const [target] of matches) assert(fs.statSync(path.join(root, target), { throwIfNoEntry: false })?.isFile(), `${caller}: missing ${target}`);
    }
});
