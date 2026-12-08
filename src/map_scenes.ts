import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { LocaleCode as Locale } from '@inteyvat-wiki/wiki-contracts/language';
import type { MapCoordinate, MapOverlay, MapDisplayCondition } from '@inteyvat-wiki/wiki-contracts/map';
import { build_map_scene_index } from './utils/map_scene_index';
import { get_map_records } from './utils/map_source';
import { images } from './utils/images';
import { checked_map_image, convert_native_boundary, convert_sprite_boundary } from './utils/map_boundary';
import { render_outside_fog } from './utils/map_fog';
import { map_icon_exporter, map_layer_marker_icons } from './utils/map_icons';
import { ConvertRaw } from './utils/convert_raw';
import { message, isExportMapScene, type ExportMapScene as MapScene, type ExportMapSceneIndex as MapSceneIndex, type MapExport } from '@inteyvat-wiki/wiki-contracts/export';
import { unique_map_text } from './utils/map_display_text';
import { map_area } from './utils/map_areas';
import { map_text_lines } from './utils/map_text';
import { add_map_place_name_conditions } from './utils/map_place_names';
import { add_map_mask_conditions } from './utils/map_mask_conditions';
import { add_map_mask_groups } from './utils/map_mask_groups';
import { add_map_layer_conditions } from './utils/map_layer_conditions';
import { get_task_step_references } from './task';
import type { TaskStepReference } from './types/task';
import mapDirectory from '~/data/maps';
import { map_directory_entries, select_map_directory, selected_map_scenes, type MapSelection } from './utils/map_directory';
import { map_atlas_key, map_atlas_layouts } from './utils/map_atlas_layouts';

type Bounds = [MapCoordinate, MapCoordinate];
const directory = map_directory_entries(mapDirectory);
function sourceObject(value: unknown): Record<string, any> { if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected map source object'); return value as Record<string, any>; }
function projection(value: unknown): MapCoordinate | undefined {
    if (!value || typeof value !== 'object') return undefined;
    const point = value as Record<string, unknown>;
    return typeof point.x === 'number' && Number.isFinite(point.x) && typeof point.z === 'number' && Number.isFinite(point.z) ? { x: point.x, y: point.z } : undefined;
}
function extend(current: Bounds | undefined, points: MapCoordinate[]): Bounds | undefined {
    const all = [...(current || []), ...points]; if (!all.length) return undefined;
    return [{ x: Math.min(...all.map(p => p.x)), y: Math.min(...all.map(p => p.y)) }, { x: Math.max(...all.map(p => p.x)), y: Math.max(...all.map(p => p.y)) }];
}
export function map_edge_style(opacity: number, strength: number) {
    if (!Number.isFinite(strength) || strength < 0) throw new Error('Invalid verified soft-edge strength');
    // For k <= 1 neither axis reaches the clamp: the product is k² times two triangles.
    return { opacity: opacity * Math.min(1, strength * strength), edgeFade: { horizontal: strength <= 1 ? 0.5 : 1 / (2 * strength), vertical: strength <= 1 ? 0.5 : 1 / (2 * strength) } };
}
export function build_map_scenes(records: MapRecord[], lang: Locale,
    copyImage: (source: string, target: string) => string | null = (source, target) => images.fromPath(source, target),
    stepReferences: ReadonlyMap<number, TaskStepReference> = new Map(), selection?: MapSelection): MapScene[] {
    const byId = new Map(records.map(record => [record.id, record]));
    const unnamed = (kind: 'scene' | 'floor' | 'layer_extent' | 'layer_group', id: string | number) => message(`map.unnamed.${kind}`, { id });
    const floorLabel = (floor: MapRecord) => floor.name || unnamed('floor',
        typeof floor.data.floor_id === 'number' || typeof floor.data.floor_id === 'string' ? floor.data.floor_id : floor.id);
    const exportIcon = map_icon_exporter(records, copyImage);
    const layerMarkerIcons = map_layer_marker_icons(records, exportIcon);
    const sceneNames = new Map<number, Set<string>>();
    for (const record of records.filter(record => record.kind === 'map_tag')) for (const id of (record.data.scene_ids as number[] || [])) {
        if (!record.name) continue; const names = sceneNames.get(id) || new Set<string>(); names.add(record.name); sceneNames.set(id, names);
    }
    const scenes = new Map<number, MapScene>(), extents = new Map<number, Bounds>();
    const overlaySources = new Map<string, MapRecord>();
    const scene = (id: number): MapScene => {
        if (!Number.isSafeInteger(id)) throw new Error('Invalid source scene identifier');
        if (!scenes.has(id)) {
            const entry = (selection || directory).get(id);
            const names = sceneNames.get(id), uniqueName = names?.size === 1 ? [...names][0] : undefined;
            scenes.set(id, { schema: 1, id: entry?.id || `scene-${id}`, label: uniqueName || entry?.title?.[lang] || unnamed('scene', id),
                bounds: [{ x: -512, y: -512 }, { x: 512, y: 512 }], overlays: [], markers: [], regions: [], areas: [], layers: [], states: [], issues: [] });
        }
        return scenes.get(id)!;
    };
    const addExtent = (id: number, points: MapCoordinate[]) => { const result = extend(extents.get(id), points); if (result) extents.set(id, result); };
    // Base-tile positions and PNG identities are supplied by the upstream client
    // parser. Legacy composed images, hand-drawn masks and placements are not inputs.
    const backdropExtents = new Map<number, Bounds>();
    for (const record of records.filter(record => record.kind === 'resource' && record.data.category === 'base-tile')) {
        const data = sourceObject(record.data), display = data.display_geometry;
        if (selection && !selection.has(data.scene_id)) continue;
        if (!Number.isSafeInteger(data.scene_id) || !display || display.space !== 'world-xz'
            || !Array.isArray(display.corners) || display.corners.length !== 4
            || display.corners.some((point: any) => !Number.isFinite(point.x) || !Number.isFinite(point.y))) throw new Error(`Invalid native base-tile geometry: ${record.id}`);
        checked_map_image({ file: data.image_file, sha256: data.image_sha256 });
        const map = scene(data.scene_id), image = copyImage(data.image_file, `map/scenes/${map.id}/${record.id}`);
        if (!image) throw new Error(`Native base tile could not be copied: ${record.id}`);
        const corners = [3,2,1,0].map(index => ({ x: display.corners[index].x, y: display.corners[index].y })) as [MapCoordinate,MapCoordinate,MapCoordinate,MapCoordinate];
        const bounds = extend(undefined, corners)!;
        map.overlays.push({ id: record.id, image, label: '', kind: 'base', corners, bounds, zIndex: 0, opacity: 1, evidence: 'native' });
        backdropExtents.set(data.scene_id, extend(backdropExtents.get(data.scene_id), bounds)!);
        addExtent(data.scene_id, bounds);
    }
    const { images: atlasRecords, conflicts: atlasConflicts } = map_atlas_layouts(records, selection);
    const hierarchy = (record: MapRecord): number[] | undefined => {
        const order = record.data.render_order as {scope?:unknown;hierarchy?:unknown} | undefined;
        if (!order) return undefined;
        if (typeof order.scope !== 'string' || !Array.isArray(order.hierarchy) || !order.hierarchy.every(value => Number.isSafeInteger(value) && value >= 0)) throw new Error(`Invalid image hierarchy: ${record.id}`);
        return order.hierarchy as number[];
    };
    const orderRanks = new Map<string, number>();
    const scopes = new Map<string, MapRecord[]>();
    for (const record of atlasRecords) if (hierarchy(record)) {
        const scope = String((record.data.render_order as any).scope), items = scopes.get(scope) || []; items.push(record); scopes.set(scope,items);
    }
    for (const items of scopes.values()) {
        items.sort((a,b)=>{const x=hierarchy(a)!,y=hierarchy(b)!;for(let i=0;i<Math.min(x.length,y.length);i++) if(x[i]!==y[i]) return x[i]!-y[i]!;return x.length-y.length;});
        items.forEach((item,index)=>orderRanks.set(item.id,index));
    }
    const renderedAtlas = new Set<string>();
    for (const record of atlasRecords) {
        const data = sourceObject(record.data), display = data.display_geometry;
        if (typeof data.scene_id !== 'number') continue;
        if (!display || display.space !== 'world-xz') { scene(data.scene_id).issues.push(message('map.issues.image_projection')); continue; }
        if (!data.image_file) { scene(data.scene_id).issues.push(message('map.issues.no_verified_image')); continue; }
        if (!Array.isArray(display.corners) || display.corners.length !== 4 || display.corners.some((point: any) => !Number.isFinite(point.x) || !Number.isFinite(point.y))) throw new Error(`Invalid native image corners: ${record.id}`);
        const map = scene(data.scene_id), assetKey = map_atlas_key(record);
        if (atlasConflicts.has(assetKey)) { map.issues.push(message('map.issues.layout_conflict')); continue; }
        if (renderedAtlas.has(assetKey)) continue;
        if (typeof data.image_sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(data.image_sha256)) throw new Error(`Missing native image identity: ${record.id}`);
        if (createHash('sha256').update(fs.readFileSync(String(data.image_file))).digest('hex') !== data.image_sha256) throw new Error(`Native map image changed after snapshot preparation: ${record.id}`);
        const url = copyImage(String(data.image_file), `map/scenes/${map.id}/${record.id}`);
        if (!url) { map.issues.push(message('map.issues.missing_image')); continue; }
        const corners = [3,2,1,0].map(index => ({ x: Number(display.corners[index].x), y: Number(display.corners[index].y) })) as [MapCoordinate,MapCoordinate,MapCoordinate,MapCoordinate];
        const bounds = extend(undefined, corners)!;
        const layerId = data.floor_id ? `floor-${data.floor_id}` : undefined;
        const condition: MapExport<MapDisplayCondition> = [{type:'unknown',reason:message('map.condition.unconfirmed_visibility')}];
        const alpha = Array.isArray(data.component_color) ? Number(data.component_color[3]) : 1;
        if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) throw new Error('Invalid native component opacity');
        if (Array.isArray(data.component_color) && data.component_color.slice(0,3).some(value=>value!==1)) map.issues.push(message('map.issues.image_tint'));
        const material = data.material, edge = material?.softEdge;
        const edgeStyle = material?.shaderStatus === 'verified-shader-bytes' && edge?.enabled ? map_edge_style(alpha, edge.strength) : undefined;
        if (edge?.enabled && !edgeStyle) map.issues.push(message('map.issues.edge_shader'));
        if (material?.smoothMaskEnabled) map.issues.push(message('map.issues.global_clipping'));
        const order=orderRanks.get(record.id);
        // Different prefab roots have no verified global order. Only their native
        // child order is applied within fixed Wiki presentation bands.
        const anchor=layerId?10000:1000;
        const output: MapExport<MapOverlay> = { id: record.id, image: url, label: '', bounds, corners, kind: layerId ? 'layer' : 'cover',
            zIndex: anchor+(order ?? 0), evidence:'native', conditionEvidence:'unresolved', opacity:edgeStyle?.opacity ?? alpha,
            ...(layerId?{layerId}:{}), ...(condition?{condition}:{}), ...(edgeStyle?{edgeFade:edgeStyle.edgeFade}:{}) };
        map.overlays.push(output);
        overlaySources.set(`${map.id}/${output.id}`,record);
        renderedAtlas.add(assetKey);
        if (layerId && !map.layers.some(layer => layer.id === layerId)) {
            const floor = byId.get(layerId);
            if (floor) map.layers.push({ id:layerId,label:floorLabel(floor),groupId:`layer-group-${floor.data.group_id}`,order:typeof floor.data.number === 'number'?floor.data.number:0 });
        }
        addExtent(data.scene_id, bounds);
        if (backdropExtents.has(data.scene_id)) backdropExtents.set(data.scene_id, extend(backdropExtents.get(data.scene_id), bounds)!);
    }
    for (const record of records) {
        const data = sourceObject(record.data);
        if (selection && typeof data.scene_id === 'number') {
            const entry = selection.get(data.scene_id);
            if (!entry) continue;
            if (record.kind === 'world_area' && !entry.areas.has(record.id)) continue;
            if (['point', 'viewpoint', 'npc_instance', 'cross_scene_entry'].includes(record.kind) && !entry.places.has(record.id)) continue;
            if (record.kind === 'map_place' && !entry.labels.has(record.id)) continue;
        }
        if (record.kind === 'resource' && data.category === 'outside-fog') {
            const map = scene(data.scene_id);
            map.overlays.push(...render_outside_fog(data, map.id));
            map.issues.push(message('map.issues.outer_fog'));
        } else if (record.kind === 'resource' && data.category === 'native-boundary') {
            if ((selection || directory).get(data.scene_id)?.boundary !== record.id) continue;
            const map = scene(data.scene_id);
            if (data.parts !== undefined) map.overlays.push(...convert_sprite_boundary(record, map.id, copyImage));
            else {
                const boundary = convert_native_boundary(record, map.id, copyImage);
                map.overlays.push(boundary.overlay); map.regions.push(boundary.region);
            }
        } else if (record.kind === 'floor') {
            if (typeof data.scene_id !== 'number') continue;
            const map=scene(data.scene_id);
            if (!map.layers.some(layer=>layer.id===record.id)) map.layers.push({id:record.id,label:floorLabel(record),groupId:`layer-group-${data.group_id}`,order:typeof data.number==='number'?data.number:0});
        } else if (record.kind === 'layer_region') {
            if (typeof data.scene_id !== 'number' || !Array.isArray(data.footprints)) continue;
            const map = scene(data.scene_id), sourceLayer = byId.get(`layer-${data.layer_id}`), floor = sourceLayer && byId.get(`floor-${sourceLayer.data.floor_id}`);
            if (record.diagnostics.some(code=>code.startsWith('layer_region_shape_projection_unresolved:'))) map.issues.push(message('map.issues.layer_shape'));
            const layerId = floor?.id;
            if (floor && !map.layers.some(layer => layer.id === floor.id)) map.layers.push({ id:floor.id,label:floorLabel(floor),groupId:`layer-group-${floor.data.group_id}`,order:typeof floor.data.number === 'number'?floor.data.number:0 });
            for (const [index, footprint] of data.footprints.entries()) {
                const rings: MapCoordinate[][] = [], circles: Array<{center:MapCoordinate;radius:number}> = [];
                if (footprint.kind === 'polygon') {
                    const ring = (footprint.points || []).map(projection);
                    if (ring.length < 3 || ring.some((point: unknown) => !point)) throw new Error(`Invalid native layer outline: ${record.id}`);
                    rings.push(ring as MapCoordinate[]);
                } else if (footprint.kind === 'circle') {
                    const center = projection(footprint.center);
                    if (!center || !Number.isFinite(footprint.radius) || footprint.radius <= 0) throw new Error(`Invalid native layer circle: ${record.id}`);
                    circles.push({center,radius:footprint.radius});
                } else throw new Error(`Unmapped layer footprint: ${footprint.kind}`);
                const height = footprint.height;
                if (!height || !Number.isFinite(height.minimum) || !Number.isFinite(height.maximum)) throw new Error(`Invalid layer height range: ${record.id}`);
                map.regions.push({id:`${record.id}-${index}`,label:floor?.name || unnamed('layer_extent', data.layer_id),
                    description: '',
                    kind:'layer-extent',evidence:'native',rings,...(circles.length?{circles}:{}),...(layerId?{layerId}:{})});
                addExtent(data.scene_id,[...rings.flat(),...circles.flatMap(circle=>[{x:circle.center.x-circle.radius,y:circle.center.y-circle.radius},{x:circle.center.x+circle.radius,y:circle.center.y+circle.radius}])]);
            }
        } else if (record.kind === 'world_area') {
            const area = map_area(record, byId);
            scene(data.scene_id as number).areas!.push(area);
            addExtent(data.scene_id as number, area.polygons.flatMap(polygon => polygon.points));
        } else if (record.kind === 'cross_scene_entry') {
            const entry = ConvertRaw.get_map_cross_scene_entry(record);
            const destination = (selection || directory).get(entry.destinationScene)?.id;
            if (!entry.art || !destination) throw new Error(`Missing art or destination for ${record.id}`);
            const exportArt = (source: typeof entry.art.icon, role: 'icon' | 'picture') => {
                checked_map_image(source);
                const url = copyImage(source.file, `map/cross-scene-entries/${record.id}-${role}-${source.sha256.slice(0, 12)}`);
                if (!url) throw new Error(`Unable to export ${role} for ${record.id}`);
                return url;
            };
            const id = ConvertRaw.get_map_id(record.id);
            const position = { x: entry.position.x, y: entry.position.z };
            scene(entry.sourceScene).markers.push({ id, recordId: id, kind: 'cross-scene-entry', position, destination,
                label: map_text_lines(record.name), description: map_text_lines(record.description),
                icon: exportArt(entry.art.icon, 'icon'), image: exportArt(entry.art.picture, 'picture') });
            addExtent(entry.sourceScene, [position]);
        } else if (record.kind === 'point' || record.kind === ('viewpoint' as any) || record.kind === ('npc_instance' as any) || record.kind === ('map_place' as any)) {
            const position = projection(data.position); if (!position || typeof data.scene_id !== 'number') continue;
            const map = scene(data.scene_id), isViewpoint = record.kind === ('viewpoint' as any), isNpc = record.kind === ('npc_instance' as any), isPlace = record.kind === ('map_place' as any);
            // Retain the scene and full research records, even if every marker is excluded.
            // Filter before bounds/layer/state accumulation as well as marker creation.
            if (record.kind === 'point' && ConvertRaw.get_map_point_metadata(data).display?.exclude) continue;
            const visibility = ConvertRaw.get_map_point_visibility(data.visibility);
            let condition: MapExport<MapDisplayCondition> | undefined;
            // A text rename does not control the marker's visibility.
            if (isPlace) condition = undefined;
            else if (visibility === 'never' || visibility === 'hidden' || data.invisible === true) condition = [{ type: 'constant', value: false }];
            // Wiki shows selected places independently of player unlock progress.
            // Preserve source visibility in the catalogue, without exporting an unlock control.
            else if (visibility === 'always' || visibility === 'when_unlocked') condition = [{ type: 'constant', value: true }];
            else condition = [{ type: 'unknown', reason: message('map.condition.unspecified_visibility') }];
            const layerId = data.floor_id ? `floor-${data.floor_id}` : undefined;
            const pointKind = ConvertRaw.get_map_point_marker_kind(data.point_class);
            const iconRecord = byId.get(record.relations.find(relation => relation.role === 'map_icon' && relation.category === 'maps')?.id || '');
            const minZoom = ConvertRaw.get_map_icon_min_zoom(iconRecord?.data.layer);
            const marker: MapScene['markers'][number] = { id: record.id, recordId: record.id, label: map_text_lines(record.name),
                description: map_text_lines(record.description),
                position, kind: isViewpoint ? 'viewpoint' : isNpc ? 'npc' : isPlace ? 'label' : pointKind || 'point',
                ...(minZoom !== undefined ? { minZoom } : {}),
                ...(isPlace && record.name ? { labelMinZoom: -2 } : {}), ...(layerId ? { layerId } : {}), ...(condition ? { condition } : {}) };
            const icon = exportIcon(record);
            if (icon) marker.icon = icon;
            map.markers.push(marker);
            if (layerId && !map.layers.some(layer => layer.id === layerId)) {
                const floor = byId.get(layerId);
                if (floor) map.layers.push({ id: layerId, label: floorLabel(floor), groupId: `layer-group-${floor.data.group_id}`, order: typeof floor.data.number === 'number' ? floor.data.number : 0 });
            }
            addExtent(data.scene_id, [position]);
        }
    }
    for (const [id, map] of scenes) {
        const renameTargets = add_map_place_name_conditions(map, byId, stepReferences);
        add_map_mask_conditions(map,records,new Map(map.overlays.flatMap(overlay=>{
            const source=overlaySources.get(`${map.id}/${overlay.id}`);return source?[[overlay.id,source] as const]:[];
        })),lang,stepReferences);
        for (const layer of map.layers) {
            const group = byId.get(layer.groupId);
            layer.groupLabel = group?.name || unnamed('layer_group', group?.data.group_id as number ?? layer.groupId);
        }
        add_map_layer_conditions(map, records, new Map(map.overlays.flatMap(overlay => {
            const source = overlaySources.get(`${map.id}/${overlay.id}`); return source ? [[overlay.id, source] as const] : [];
        })), lang, stepReferences);
        const selected = selection?.get(id);
        if (selected) add_map_mask_groups(map, selected.maskGroups, lang, selected.renameGroups, renameTargets);
        const bounds = backdropExtents.get(id) || extents.get(id); if (bounds) {
            const padding = 64;
            map.bounds = [{ x: bounds[0].x - padding, y: bounds[0].y - padding }, { x: bounds[1].x + padding, y: bounds[1].y + padding }];
        }
        if (!map.overlays.some(overlay => overlay.kind === 'base')) map.issues.push(message('map.issues.no_background'));
        map.issues = unique_map_text(map.issues);
        if (layerMarkerIcons && map.markers.some(marker => marker.layerId)) map.layerMarkerIcons = layerMarkerIcons;
        const key = map.id; if (!isExportMapScene(map)) throw new Error(`Invalid converted map scene: ${key}`);
    }
    return [...scenes.values()];
}

export function get_map_scenes(lang: Locale, records = get_map_records(lang)): MapScene[] {
    if (!records.some(record => record.kind === 'resource' && record.data.category === 'base-tile')) {
        throw new Error('Native map base tiles are missing. Prepare the client base-map resource cache before exporting scenes; manual map data is not supported.');
    }
    // The evidence catalogue stays complete. Only scenes with successfully
    // converted native base tiles enter the display index and scene documents;
    // points, area polygons, covers and floor images alone do not qualify.
    const selection = select_map_directory(records, mapDirectory);
    const scenes = selected_map_scenes(build_map_scenes(records, lang, undefined, get_task_step_references(lang, { omitHiddenText:true }), selection), selection);
    for (const scene of scenes) if (scene.markers.some(marker => marker.layerId) && !scene.layerMarkerIcons)
        throw new Error(`Native layer marker icons are missing for ${scene.id}. Prepare the updated map icon resource cache.`);
    return scenes;
}
export function gen_map_scenes(lang: Locale, directory: string, records?: MapRecord[]): MapSceneIndex {
    const scenes = get_map_scenes(lang, records);
    const index = build_map_scene_index(scenes);
    fs.mkdirSync(path.join(directory, 'scenes'), { recursive: true });
    for (const scene of scenes) fs.writeFileSync(path.join(directory, 'scenes', `${scene.id}.json`), JSON.stringify(scene), 'utf8');
    fs.writeFileSync(path.join(directory, 'scenes.json'), JSON.stringify(index), 'utf8');
    return index;
}
