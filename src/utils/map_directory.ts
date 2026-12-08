import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { ExportMapScene as MapScene } from '@inteyvat-wiki/wiki-contracts/export';
import { PUBLISHED_LANGUAGE_CODES } from '@inteyvat-wiki/wiki-contracts/language';
import type { MapDirectoryScene } from '../data/data';

export interface MapDirectoryEntry {
    id: string; source: string; sceneId: number; title?: MapDirectoryScene['title']; boundary?: string; boundaryParts?: number;
    places: Set<string>; labels: Set<string>; areas: Set<string>; maskGroups: Record<string, string[]>;
    renameGroups?: Record<string, string[]>;
}
export type MapSelection = Map<number, MapDirectoryEntry>;
// Single ownership rule for explicit scene lists, shared with the update planner.
export function map_directory_list(kind: string): 'places' | 'labels' | 'areas' | undefined {
    switch (kind) {
        case 'point': case 'viewpoint': case 'npc_instance': case 'cross_scene_entry': return 'places';
        case 'map_place': return 'labels';
        case 'world_area': return 'areas';
    }
}
function object(value: unknown, allowed: string[], context: string): Record<string, unknown> {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`Invalid map directory ${context}`);
    for (const key of Object.keys(value)) if (!allowed.includes(key)) throw new Error(`Unknown map directory field ${context}.${key}`);
    return value as Record<string, unknown>;
}
export function map_directory_entries(value: unknown): MapSelection {
    const root = object(value, ['schema', 'scenes'], 'root');
    if (root.schema !== 1 || !root.scenes || typeof root.scenes !== 'object' || Array.isArray(root.scenes)) throw new Error('Invalid map directory schema');
    const result: MapSelection = new Map(), seen = new Set<string>();
    for (const [id, raw] of Object.entries(root.scenes)) {
        if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) throw new Error(`Invalid map route ${id}`);
        const entry = object(raw, ['source', 'title', 'places', 'labels', 'areas', 'maskGroups', 'renameGroups', 'boundary'], id);
        if (typeof entry.source !== 'string' || !/^scene-[1-9]\d*$/.test(entry.source)) throw new Error(`Invalid map scene source ${id}`);
        const sceneId = Number(entry.source.slice(6));
        if (!Number.isSafeInteger(sceneId) || result.has(sceneId)) throw new Error(`Duplicate or invalid map scene ${id}`);
        if (entry.boundary !== undefined && (typeof entry.boundary !== 'string' || !/^resource-boundary-[a-z0-9-]+$/.test(entry.boundary)))
            throw new Error(`Invalid fixed map boundary ${id}`);
        const list = (key: 'places' | 'labels' | 'areas') => {
            const values = entry[key];
            if (!Array.isArray(values)) throw new Error(`Missing map directory ${id}.${key}`);
            for (const source of values) {
                if (typeof source !== 'string' || !/^[a-z][a-z0-9-]*$/.test(source) || seen.has(source)) throw new Error(`Duplicate or invalid map directory source ${source}`);
                seen.add(source);
            }
            return new Set(values as string[]);
        };
        let title: MapDirectoryEntry['title'];
        if (entry.title !== undefined) {
            const text = object(entry.title, [...PUBLISHED_LANGUAGE_CODES], `${id}.title`);
            if (!Object.hasOwn(text, 'zh_hans') || !Object.hasOwn(text, 'en')
                || Object.values(text).some(value => typeof value !== 'string' || !value.trim())) throw new Error(`Invalid map title ${id}`);
            title = Object.fromEntries(Object.entries(text)) as MapDirectoryScene['title'];
        }
        if (!entry.maskGroups || typeof entry.maskGroups !== 'object' || Array.isArray(entry.maskGroups)) throw new Error(`Missing map directory ${id}.maskGroups`);
        const maskGroups: Record<string, string[]> = {}, maskIds = new Set<string>();
        for (const [groupId, members] of Object.entries(entry.maskGroups)) {
            if (!/^[a-z][a-z0-9-]*$/.test(groupId) || !Array.isArray(members) || !members.length) throw new Error(`Invalid mask group ${id}/${groupId}`);
            for (const member of members) {
                if (typeof member !== 'string' || !/^[a-z][a-z0-9-]*$/.test(member) || maskIds.has(member)) throw new Error(`Duplicate or invalid mask group member ${id}/${member}`);
                maskIds.add(member);
            }
            maskGroups[groupId] = [...members];
        }
        const renameGroups: Record<string, string[]> = Object.create(null), rules = new Set<string>();
        if (entry.renameGroups !== undefined) {
            if (!entry.renameGroups || typeof entry.renameGroups !== 'object' || Array.isArray(entry.renameGroups)) throw new Error(`Invalid rename groups: ${id}`);
            for (const [group, members] of Object.entries(entry.renameGroups)) {
                if (!/^[a-z][a-z0-9-]*$/.test(group) || !Array.isArray(members) || !members.length) throw new Error(`Invalid rename group: ${id}/${group}`);
                for (const rule of members) {
                    if (typeof rule !== 'string' || !/^label-[1-9]\d*$/.test(rule) || rules.has(rule)) throw new Error(`Invalid or duplicate rename rule: ${id}/${rule}`);
                    rules.add(rule);
                }
                renameGroups[group] = [...members];
            }
        }
        result.set(sceneId, { id, source:entry.source, sceneId, ...(title ? {title} : {}), ...(entry.boundary ? { boundary:entry.boundary as string } : {}), places:list('places'), labels:list('labels'), areas:list('areas'), maskGroups, renameGroups });
    }
    return result;
}
export function inspect_map_directory(records: MapRecord[], value: unknown) {
    const selection = map_directory_entries(value), byId = new Map(records.map(record => [record.id, record]));
    const baseScenes = new Set(records.filter(record => record.kind === 'resource' && record.data.category === 'base-tile')
        .map(record => record.data.scene_id));
    const issues: string[] = [];
    for (const entry of selection.values()) {
        const scene = byId.get(entry.source);
        if (!scene || scene.kind !== 'scene' || scene.data.scene_id !== entry.sceneId) issues.push(`Missing map scene source ${entry.source}`);
        if (!baseScenes.has(entry.sceneId)) issues.push(`Selected map scene has no native base: ${entry.id}`);
        if (entry.boundary) {
            const boundary = byId.get(entry.boundary);
            if (!boundary || boundary.kind !== 'resource' || boundary.data.category !== 'native-boundary' || boundary.data.scene_id !== entry.sceneId)
                issues.push(`Missing or mismatched fixed map boundary: ${entry.id}/${entry.boundary}`);
            else if (Array.isArray(boundary.data.parts)) entry.boundaryParts = boundary.data.parts.length;
        }
        for (const rule of Object.values(entry.renameGroups || {}).flat()) {
            const source = byId.get(rule);
            if (source?.kind !== 'label' || source.data.action !== 'SwitchName') issues.push(`Missing or mismatched rename rule: ${entry.id}/${rule}`);
        }
        for (const id of Object.values(entry.maskGroups).flat()) {
            const record = byId.get(id);
            if (!record || record.kind !== 'resource' || record.data.category !== 'atlas-image' || record.data.scene_id !== entry.sceneId)
                issues.push(`Missing or mismatched mask group source: ${entry.id}/${id}`);
        }
        for (const [key, sources] of [['places', entry.places], ['labels', entry.labels], ['areas', entry.areas]] as const) for (const id of sources) {
            const record = byId.get(id);
            if (!record || map_directory_list(record.kind) !== key || record.data.scene_id !== entry.sceneId) {
                issues.push(`Missing or mismatched map directory source: ${entry.id}/${key}/${id}`);
                continue;
            }
            if (key === 'areas') for (const parent of record.relations.filter(link => link.role === 'parent_area')) {
                if (!entry.areas.has(parent.id)) issues.push(`Selected area requires its parent in the directory: ${id}/${parent.id}`);
            }
        }
    }
    return { selection, issues };
}
export function select_map_directory(records: MapRecord[], value: unknown): MapSelection {
    const { selection, issues } = inspect_map_directory(records, value);
    if (issues.length) throw new Error(issues.join('\n'));
    return selection;
}
export function selected_map_scenes(scenes: MapScene[], selection: MapSelection): MapScene[] {
    return [...selection.values()].map(entry => {
        const scene = scenes.find(scene => scene.id === entry.id);
        if (!scene || !scene.overlays.some(overlay => overlay.kind === 'base' && overlay.evidence === 'native')) throw new Error(`Selected scene has no converted base: ${entry.id}`);
        if (entry.boundary) {
            const regions = scene.regions.filter(region => region.kind === 'playable-boundary' && !region.condition);
            const active = regions[0];
            const valid = active?.id === `${entry.boundary}-rim` && active.mesh
                    && scene.overlays.some(overlay => overlay.id === `${entry.boundary}-mask` && !overlay.condition);
            const parts = scene.overlays.filter(overlay => overlay.id.startsWith(`${entry.boundary}-part-`));
            const partsValid = entry.boundaryParts && !regions.length && parts.length === entry.boundaryParts
                && parts.every((part,index) => part.id === `${entry.boundary}-part-${index}` && !part.condition && part.kind === 'boundary');
            if (!partsValid && (regions.length !== 1 || !valid)) throw new Error(`Fixed map boundary was not exported: ${entry.id}`);
        }
        for (const [sources, values] of [[entry.places, scene.markers.filter(marker => marker.kind !== 'label')],
            [entry.labels, scene.markers.filter(marker => marker.kind === 'label')], [entry.areas, scene.areas || []]] as const) {
            const actual = new Set(values.map(value => value.id));
            if (sources.size !== actual.size || [...sources].some(id => !actual.has(id))) throw new Error(`Map directory entries were not exported: ${entry.id}`);
        }
        return scene;
    });
}
