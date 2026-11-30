import type { SourceRecord } from '../types';
import { object, positiveId } from './narrative_helpers';

export interface Relation { category: string; role: string; id: string; }
export function relations(value: unknown): Relation[] | undefined {
    if (!Array.isArray(value)) return undefined;
    const result: Relation[] = [];
    for (const item of value) {
        const link = object(item);
        if (!link || typeof link.category !== 'string' || typeof link.role !== 'string' || typeof link.id !== 'string') return undefined;
        result.push({ category: link.category, role: link.role, id: link.id });
    }
    return result;
}

export const unassigned_place_region = 'places:unassigned';
export const place_region = (area: string) => `places:${area}`;

/** Regions are editorial positions only, never an input to map display. */
export function map_place_regions(records: readonly SourceRecord[]) {
    type Area = {id: string; scene: number; first: number; level: 'LEVEL_1' | 'LEVEL_2'; links: Relation[]};
    const byId = new Map<string, Area | null>(), roots = new Map<string, Area | null>();
    const setUnique = <K>(map: Map<K, Area | null>, key: K, area: Area) => map.set(key, map.has(key) ? null : area);
    for (const record of records) {
        if (record.kind !== 'world_area' || typeof record.id !== 'string' || !/^world-area-\d+$/.test(record.id)) continue;
        const data = object(record.data), scene = positiveId(data?.scene_id), first = positiveId(data?.area_1_id);
        const level = data?.level, links = relations(record.relations);
        if (scene === undefined || first === undefined || (level !== 'LEVEL_1' && level !== 'LEVEL_2') || !links) continue;
        const area: Area = {id: record.id, scene, first, level, links};
        setUnique(byId, area.id, area);
        if (area.level === 'LEVEL_1') setUnique(roots, `${scene}/${first}`, area);
    }
    return (record: SourceRecord): string | undefined => {
        const data = object(record.data), scene = positiveId(data?.scene_id), first = positiveId(data?.area_id);
        const links = relations(record.relations)?.filter(link => link.role === 'world_area');
        if (scene === undefined || !links || links.length > 1) return undefined;
        if (!links.length) return first === undefined ? undefined : roots.get(`${scene}/${first}`)?.id;
        const link = links[0]!;
        const area = link.category === 'maps' ? byId.get(link.id) : undefined;
        if (!area || area.scene !== scene || (first !== undefined && first !== area.first)) return undefined;
        if (area.level === 'LEVEL_1') return area.id;
        const parents = area.links.filter(link => link.role === 'parent_area');
        if (parents.length !== 1 || parents[0]?.category !== 'maps') return undefined;
        const parent = byId.get(parents[0].id);
        return parent?.level === 'LEVEL_1' && parent.scene === scene && parent.first === area.first ? parent.id : undefined;
    };
}
