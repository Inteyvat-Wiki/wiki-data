import type { Dungeon, Geography, MapRecord, NpcBirthPoint } from '@inteyvat-wiki/genshin-db';
import { inline_map_link_text, inline_map_place_link_text } from '@inteyvat-wiki/wiki-contracts/inline_link';
import maps from '~/data/maps';
import { map_directory_entries } from './map_directory';
import { ConvertRaw } from './convert_raw';

const scenes = map_directory_entries(maps);
type Link = { map_link?: string };

export function coordinate_location(sceneId: number, x: number, z: number): Link {
    const scene = scenes.get(sceneId);
    const link = scene && inline_map_link_text(scene.id, x, z);
    return link ? { map_link: link } : {};
}

export function npc_birth_location(point: NpcBirthPoint): Link {
    if (!point.position || point.platform) return {};
    return coordinate_location(point.sceneId, point.position[0], point.position[2]);
}

type GeographyIdentity = Pick<Geography, 'id' | 'areaId'> | Pick<Dungeon, 'id' | 'entryId' | 'sceneId'>;
export function geography_location(source: GeographyIdentity, lookup: (id: string) => MapRecord | undefined): Link {
    const dungeon = !('areaId' in source);
    if (dungeon && (source.sceneId === undefined || source.entryId === undefined))
        throw new Error('Missing dungeon entrance identity; prepare an updated dungeon snapshot');
    const key = dungeon ? `point-${source.sceneId}-${source.id}` : `viewpoint-${source.id}`;
    const record = lookup(key);
    if (!record) return {};
    const data = record.data;
    if (record.id !== key || (dungeon
        ? record.kind !== 'point' || data.scene_id !== source.sceneId || data.point_id !== source.id || data.dungeon_entry_id !== source.entryId
        : record.kind !== 'viewpoint' || data.viewpoint_id !== source.id))
        throw new Error(`Mismatched map location for ${key}`);
    if (typeof data.scene_id !== 'number') return {};
    const scene = scenes.get(data.scene_id);
    if (!scene) return {};
    if (scene.places.has(record.id)) {
        const link = inline_map_place_link_text(record.id);
        if (!link) throw new Error(`Invalid directory place ID: ${record.id}`);
        return { map_link: link };
    }
    const { position } = ConvertRaw.get_map_record(record);
    return position ? coordinate_location(data.scene_id, position.x, position.z) : {};
}
