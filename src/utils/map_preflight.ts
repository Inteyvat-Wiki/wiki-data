import mapDirectory from '~/data/maps';
import { inspect_map_directory, type MapSelection } from './map_directory';
import { map_atlas_key, map_atlas_layouts, map_mask_controllers } from './map_atlas_layouts';
import { statSync } from 'node:fs';
import { create_map_export_reader, map_languages, type MapLanguage } from './map_source';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import { ConvertRaw } from './convert_raw';

function is_map_image_file(file: unknown) {
    if (typeof file !== 'string') return false;
    return statSync(file, { throwIfNoEntry: false })?.isFile() === true;
}

function inspect_map_masks(records: MapRecord[], selection: MapSelection) {
    const { images, conflicts } = map_atlas_layouts(records, selection);
    const atlasIds = new Set(images.map(record => record.id));
    const members = new Set([...selection.values()].flatMap(scene => Object.values(scene.maskGroups).flat()));
    const shown = new Set<string>(), seen = new Set<string>(), issues: string[] = [];
    for (const record of images) {
        const scene = selection.get(record.data.scene_id as number)!;
        const key = map_atlas_key(record);
        const geometry = record.data.display_geometry as { space?: unknown; corners?: {x?: unknown; y?: unknown}[] } | undefined;
        const file = record.data.image_file;
        if (geometry?.space !== 'world-xz' || !file || conflicts.has(key) || seen.has(key)) continue;
        seen.add(key);
        shown.add(record.id);
        const name = `${scene.id}/${record.id}`;
        // Floor images can also become masks through exported task links, which
        // the final scene conversion checks after tasks have been resolved.
        const isMask = !record.data.floor_id || map_mask_controllers(record).length > 0;
        if (isMask && !members.has(record.id)) issues.push(`Mask requires explicit directory grouping: ${name}`);
        if (!isMask && !members.has(record.id)) continue;
        if (!Array.isArray(geometry.corners) || geometry.corners.length !== 4
            || geometry.corners.some(point => !Number.isFinite(point?.x) || !Number.isFinite(point?.y))) {
            issues.push(`Invalid map mask geometry: ${name}`);
        }
        if (!is_map_image_file(file)) issues.push(`Missing or unreadable map mask image file: ${name}`);
    }
    for (const scene of selection.values()) for (const id of Object.values(scene.maskGroups).flat())
        if (atlasIds.has(id) && !shown.has(id)) issues.push(`Selected mask has no unique drawable placement: ${scene.id}/${id}`);
    return issues;
}

function inspect_cross_scene_entries(records: MapRecord[], selection: MapSelection) {
    const places = new Set([...selection.values()].flatMap(scene => [...scene.places]));
    const issues: string[] = [];
    for (const record of records) {
        if (record.kind !== 'cross_scene_entry' || !places.has(record.id)) continue;
        try {
            const entry = ConvertRaw.get_map_cross_scene_entry(record);
            if (!selection.has(entry.destinationScene)) issues.push(`Cross-scene entry has no exported destination: ${record.id}`);
            if (!record.name || !record.description) issues.push(`Cross-scene entry is missing game text: ${record.id}`);
            if (!entry.art || !is_map_image_file(entry.art.icon.file) || !is_map_image_file(entry.art.picture.file))
                issues.push(`Cross-scene entry is missing client art: ${record.id}. Prepare the mapCrossScenes resource cache.`);
        } catch (error) { issues.push(`${record.id}: ${error instanceof Error ? error.message : String(error)}`); }
    }
    return issues;
}

/** Run before any export writes. Equal failures across locales are listed once. */
export function prepare_map_export(catalogueOnly = false, read: (lang: MapLanguage) => MapRecord[] = create_map_export_reader(),
    directory: unknown = mapDirectory, retainRecords = true) {
    const issues = new Map<string, MapLanguage[]>();
    const records = new Map<MapLanguage, MapRecord[]>();
    const add = (lang: MapLanguage, issue: string) => {
        const languages = issues.get(issue) || [];
        if (!languages.includes(lang)) languages.push(lang);
        issues.set(issue, languages);
    };
    for (const lang of map_languages) {
        let source: MapRecord[];
        try { source = read(lang); }
        catch (error) { add(lang, error instanceof Error ? error.message : String(error)); continue; }
        if (retainRecords) records.set(lang, source);
        if (!catalogueOnly) {
            const { selection, issues: directoryIssues } = inspect_map_directory(source, directory);
            for (const issue of [...directoryIssues, ...inspect_map_masks(source, selection), ...inspect_cross_scene_entries(source, selection)]) add(lang, issue);
        }
    }
    if (issues.size) throw new Error(`Map export preflight found ${issues.size} issue(s):\n`
        + [...issues].map(([issue, languages]) => `- [${languages.join(', ')}] ${issue}`).join('\n'));
    return records;
}
