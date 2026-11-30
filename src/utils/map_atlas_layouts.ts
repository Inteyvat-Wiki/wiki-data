import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { MapSelection } from './map_directory';

export const map_atlas_key = (record: MapRecord) => `${record.data.scene_id}/${record.data.asset_name}/${record.data.floor_id || 'cover'}`;

/** A repeated resource name is drawable only when its native layouts agree. */
export function map_atlas_layouts(records: MapRecord[], selection?: MapSelection) {
    const images = records.filter(record => record.kind === 'resource' && record.data.category === 'atlas-image'
        && (!selection || selection.has(record.data.scene_id as number)));
    const identities = new Map<string, string>(), conflicts = new Set<string>();
    for (const record of images) {
        const key = map_atlas_key(record);
        const identity = JSON.stringify([record.data.display_geometry, record.data.component_color, record.data.material]);
        if (identities.has(key) && identities.get(key) !== identity) conflicts.add(key);
        identities.set(key, identity);
    }
    return { images, conflicts };
}

export function map_mask_controllers(source?: MapRecord) {
    return source?.relations.filter(link => link.category === 'maps' && link.role === 'variant_controller') ?? [];
}
