import { PUBLISHED_LANGUAGE_CODES } from '@inteyvat-wiki/wiki-contracts/language';
import path from 'node:path';
import { gen_geography } from '../../src/geography';
import { initialize_genshin } from '../../src/utils/genshin';
import { write_image_requests } from '../../src/utils/images';
import { get_output_root, set_output_root } from '../../src/utils/output';

async function main() {
    await initialize_genshin({ folders: ['geographies', 'dungeons', 'maps', 'regionintros'] });
    const output = path.resolve(process.argv[2] || get_output_root());
    set_output_root(output);
    for (const lang of PUBLISHED_LANGUAGE_CODES) gen_geography(lang, path.join(output, lang, 'geography'));
    write_image_requests();
    console.log(`Geography exports written to ${output}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
