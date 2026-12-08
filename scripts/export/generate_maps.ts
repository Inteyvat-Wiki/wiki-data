import path from 'node:path';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { isExportMapScene, isExportMapSceneIndex } from '@inteyvat-wiki/wiki-contracts/export';
import { build_map_scene_index } from '../../src/utils/map_scene_index';
import { initialize_genshin } from '../../src/utils/genshin';
import { gen_map_catalogue } from '../../src/map_catalogue';
import { gen_map_scenes } from '../../src/map_scenes';
import { set_output_root, get_output_root } from '../../src/utils/output';
import { write_image_requests } from '../../src/utils/images';
import { gen_map_task_dependencies } from '../../src/map_task_dependencies';
import { prepare_map_export } from '../../src/utils/map_preflight';
import { map_languages } from '../../src/utils/map_source';

async function main() {
    const output = path.resolve(process.argv.find((value, index) => index > 1 && !value.startsWith('--')) || get_output_root());
    for (const argument of process.argv.slice(2).filter(value => value.startsWith('--'))) {
        if (!['--catalogue-only', '--preflight', '--index-only'].includes(argument)) throw new Error(`Unknown map export option: ${argument}`);
    }
    if (process.argv.includes('--index-only')) {
        assert(!process.argv.includes('--preflight') && !process.argv.includes('--catalogue-only'), 'Use --index-only by itself');
        // Refresh only the index of the existing snapshot, never mix a newer directory with older scene files.
        const updates = map_languages.map(lang => {
            const directory = path.join(output, lang, 'map'), file = path.join(directory, 'scenes.json');
            const old: unknown = JSON.parse(fs.readFileSync(file, 'utf8'));
            assert(isExportMapSceneIndex(old), `Invalid map index: ${file}`);
            const scenes = old.scenes.map(entry => {
                const scene: unknown = JSON.parse(fs.readFileSync(path.join(directory, 'scenes', entry.id + '.json'), 'utf8'));
                assert(isExportMapScene(scene) && scene.id === entry.id, `Invalid exported scene: ${entry.id}`);
                return scene;
            });
            return { file, index:build_map_scene_index(scenes) };
        });
        const ids = (index: typeof updates[number]['index']) => index.scenes.map(scene => [scene.id, scene.placeIds!.slice().sort()]);
        for (const item of updates.slice(1)) assert.deepEqual(ids(item.index), ids(updates[0]!.index), 'Localized map place indexes disagree');
        for (const {file, index} of updates) fs.writeFileSync(file, JSON.stringify(index), 'utf8');
        console.log(`Refreshed ${updates.length} scene indexes in ${output}; no scene or image files changed.`);
        return;
    }
    const preflightOnly = process.argv.includes('--preflight');
    await initialize_genshin({ folders: preflightOnly ? ['maps'] : ['maps', 'dungeons', 'tasks'], snapshotOnly: preflightOnly });
    const catalogueOnly = process.argv.includes('--catalogue-only');
    const records = prepare_map_export(catalogueOnly, undefined, undefined, !preflightOnly);
    if (preflightOnly) {
        console.log(`Map export preflight passed (${map_languages.length} locales); no Wiki output written.`);
        return;
    }
    set_output_root(output);
    gen_map_task_dependencies(output);
    for (const lang of map_languages) {
        const directory = path.join(output, lang, 'map');
        gen_map_catalogue(lang, directory, records.get(lang));
        if (!catalogueOnly) gen_map_scenes(lang, directory, records.get(lang));
        records.delete(lang);
    }
    console.log(`Map records exported to ${output}`);
    write_image_requests();
}
main().catch(error => { console.error(error); process.exitCode = 1; });
