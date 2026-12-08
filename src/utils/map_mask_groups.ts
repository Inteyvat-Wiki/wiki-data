import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import type { MapCoordinate } from '@inteyvat-wiki/wiki-contracts/map';
import { message, type ExportMapScene as MapScene } from '@inteyvat-wiki/wiki-contracts/export';

function center(points: MapCoordinate[]): MapCoordinate {
    return { x: points.reduce((sum, p) => sum+p.x, 0)/points.length, y: points.reduce((sum, p) => sum+p.y, 0)/points.length };
}

/** Curated spatial membership does not combine the predicates of the group's members. */
export function add_map_mask_groups(scene: MapScene, directory: Record<string, string[]>, _lang: LocaleCode,
    renameGroups: Record<string, string[]> = {}, targetsByRule: ReadonlyMap<string, string[]> = new Map()) {
    const conditions = scene.maskConditions || [], expected = new Set(conditions.flatMap(group => group.overlayIds));
    const overlays = new Map(scene.overlays.map(overlay => [overlay.id, overlay])), assigned = new Set<string>();
    const labels = new Map(scene.markers.filter(m => m.kind === 'label' && m.labelVariants?.length).map(m => [m.id, m]));
    const areas = new Map((scene.areas || []).filter(a => a.labelVariants?.length).map(a => [a.id, a]));
    const names = new Set([...labels.keys(), ...areas.keys()]), named = new Set<string>();
    const groups = [...new Set([...Object.keys(directory), ...Object.keys(renameGroups)])];
    scene.maskGroups = groups.map((id, index) => {
        const members = Object.hasOwn(directory, id) ? directory[id]! : [], renameIds: string[] = [];
        for (const rule of Object.hasOwn(renameGroups, id) ? renameGroups[id]! : []) {
            const targets = targetsByRule.get(rule);
            if (!targets?.length) throw new Error(`Rename rule has no exported target: ${scene.id}/${rule}`);
            for (const target of targets) {
                if (!names.has(target) || named.has(target)) throw new Error(`Missing or duplicate grouped rename: ${scene.id}/${target}`);
                named.add(target); renameIds.push(target);
            }
        }
        if (!members.length && !renameIds.length) throw new Error(`Empty mask group: ${scene.id}/${id}`);
        const centers = members.map(member => {
            if (!expected.has(member) || assigned.has(member)) throw new Error(`Missing, non-mask or duplicate mask group member: ${scene.id}/${member}`);
            assigned.add(member);
            const overlay = overlays.get(member);
            if (!overlay) throw new Error(`Mask group image was not exported: ${scene.id}/${member}`);
            return center(overlay.corners || overlay.bounds);
        });
        // Keep existing mask pins fixed. A name-only group uses its labels, or the bounds of its areas.
        if (!centers.length) for (const target of renameIds) {
            const label = labels.get(target);
            if (label) centers.push(label.position);
        }
        if (!centers.length) for (const target of renameIds) {
            let x0=Infinity, x1=-Infinity, y0=Infinity, y1=-Infinity;
            for (const polygon of areas.get(target)?.polygons || []) for (const p of polygon.points) {
                x0=Math.min(x0,p.x); x1=Math.max(x1,p.x); y0=Math.min(y0,p.y); y1=Math.max(y1,p.y);
            }
            if (Number.isFinite(x0)) centers.push({ x:(x0+x1)/2, y:(y0+y1)/2 });
        }
        const position = center(centers);
        if (!Number.isFinite(position.x) || !Number.isFinite(position.y)) throw new Error(`Invalid mask group center: ${scene.id}/${id}`);
        return { id, label:message('map.mask.group', {index:index+1}), position, overlayIds:[...members],
            conditionIds:conditions.filter(group => group.overlayIds.some(member => members.includes(member))).map(group => group.id),
            ...(renameIds.length ? {renameIds} : {}) };
    });
    const missing = [...expected].filter(id => !assigned.has(id));
    if (missing.length) throw new Error(`Masks require explicit directory grouping: ${scene.id}/${missing.join(', ')}`);
    const missingNames = [...names].filter(id => !named.has(id));
    if (missingNames.length) throw new Error(`Renames require explicit directory grouping: ${scene.id}/${missingNames.join(', ')}`);
}
