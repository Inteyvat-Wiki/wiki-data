// Real-data deployment sample; never synthesizes missing rows or presents a subset as a full release.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import db, { initialize_genshin, genshin_source_info } from '../../src/utils/genshin';
import { sourceLanguage } from '../../src/utils/language.cjs';
import { get_output_root } from '../../src/utils/output';
import { convert_outfit_records } from '../../src/outfit';
import { export_category } from '../../src/utils/page';
import { write_image_requests } from '../../src/utils/images';
import type { OutfitSourceRecord } from '../../src/utils/data';
import type { OutfitDirectory } from '../../src/data/data';
import directory from '../../src/data/outfits.js';

async function main() {
assert(process.env.INTEYVAT_SANDBOX_RUN, 'Run only as a sandbox deployment sample');
// The guest verifies the complete input lock before running this data-only check.
const {job} = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
assert(job?.mode === 'smoke' && Array.isArray(job.ids) && job.ids.length >= 1 && job.ids.length <= 5
    && job.ids.every((id: unknown) => typeof id === 'number' && Number.isSafeInteger(id) && id > 0), 'Invalid windglider sample job');
const ids: number[] = job.ids;
const chosen = new Set(ids);
assert.equal(chosen.size, ids.length, 'Duplicate sample ID');
const entries = Object.entries(directory.glider).filter(([, source]) => typeof source === 'number' && chosen.has(source));
assert.equal(entries.length, chosen.size, 'Sample IDs must be in the maintained glider export catalogue');
const selected: OutfitDirectory = {character: {}, weapon: {}, glider: Object.fromEntries(entries)};
const languages = ['zh_hans', 'en'] as const;
await initialize_genshin({folders: ['windgliders'], locales: languages});
const output = get_output_root();
assert(!fs.existsSync(output), 'Sample requires a new output directory');
for (const language of languages) {
    const resultLanguage = sourceLanguage(language);
    const records: OutfitSourceRecord[] = ids.map(id => {
        const data = db.windgliders(String(id), {matchIds: true, matchNames: false, matchAltNames: false, resultLanguage});
        assert(data && !Array.isArray(data) && typeof data !== 'string' && data.name, `Missing real windglider ${id}/${language}`);
        return {folder: 'windgliders', data};
    });
    const converted = convert_outfit_records(records, selected, {output, character: () => null});
    assert.equal(converted.files.length, chosen.size);
    if (job.requireImages) assert(converted.files.every(file => file.data.images.length > 0), 'Each sample must include at least one real extracted image');
    export_category<'outfit'>(path.join(output, language, 'outfit'), converted.list, converted.files, {assets: converted.assets});
}
write_image_requests();
fs.writeFileSync(process.argv[3], JSON.stringify({schema: 1, kind: 'real-windglider-sample', completeDataset: false, uploadAllowed: false,
    versions: job.versions, ids: entries.map(([id, source]) => ({id, source})), languages,
    source: genshin_source_info()}, null, 2) + '\n', {flag: 'wx'});
console.log(`Exported ${chosen.size} real windglider(s) in two languages. This is not a complete production dataset.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
