import fs from 'fs';

import { ConvertRaw } from "~/utils/convert_raw";
import { gen_character } from "~/character";
import { gen_weapon } from "~/weapon";
import { gen_artifact } from "~/artifact";
import { gen_material } from "~/material";
import { gen_living_being } from "~/living_being";
import { gen_geography } from "~/geography";
import { gen_book } from "~/book";
import { gen_readable } from "~/readable";
import { gen_map } from '~/map';
import { gen_map_task_dependencies } from '~/map_task_dependencies';
import { gen_chapter_group } from "~/chapter_groups";
import { gen_task, release_task_locale } from "~/task";
import { gen_npc } from "~/npc";
import { gen_quest_item } from "~/quest_item";
import { gen_serenitea } from '~/serenitea';
import { gen_tcg } from '~/tcg';
import { gen_miliastra } from '~/miliastra';
import { gen_misc } from '~/misc';
import { gen_outfit } from '~/outfit';
import path from 'node:path';
import { initialize_genshin } from '~/utils/genshin';
import { set_output_root, get_output_root, copy_project_assets } from '~/utils/output';
import { write_image_requests } from '~/utils/images';
import { prepare_map_export } from '~/utils/map_preflight';
import { PUBLISHED_LANGUAGE_CODES } from '@inteyvat-wiki/wiki-contracts/language';

async function main() {
    console.error('Initializing the pinned source data...');
    await initialize_genshin();
    console.error('Checking map records and maintained selections for all published locales...');
    const maps = prepare_map_export();
    const output = path.resolve(process.argv[2] || get_output_root());
    set_output_root(output);
    fs.mkdirSync(path.join(output, 'common'), { recursive: true });
    fs.mkdirSync(path.join(output, 'images'), { recursive: true });
    gen_map_task_dependencies(output);

    for (const lang of PUBLISHED_LANGUAGE_CODES) {
        console.error(`Exporting Wiki categories: ${lang}`);
        const directory = (category: string) => path.join(output, lang, category);
        gen_character(lang, directory('character'));
        gen_outfit(lang, directory('outfit'));
        gen_weapon(lang, directory('weapon'));
        gen_artifact(lang, directory('artifact'));
        gen_material(lang, directory('material'));
        gen_living_being(lang, directory('living_being'));
        gen_geography(lang, directory('geography'));
        gen_book(lang, directory('book'));
        gen_readable(lang, directory('readable'));
        gen_map(lang, directory('map'), maps.get(lang));
        maps.delete(lang);
        gen_chapter_group(lang, directory('chapter_group'));
        gen_task(lang, directory('task'));
        gen_npc(lang, directory('npc'));
        gen_quest_item(lang, directory('quest_item'));
        gen_serenitea(lang, directory('serenitea'));
        gen_tcg(lang, directory('tcg'));
        gen_miliastra(lang, directory('miliastra'));
        gen_misc(lang, directory('misc'));
        release_task_locale(lang);
    }

    console.error('Copying project assets and writing image requests...');
    await copy_project_assets(output);
    write_image_requests();

    console.log(ConvertRaw.get_failed_images_list().join('|'));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
