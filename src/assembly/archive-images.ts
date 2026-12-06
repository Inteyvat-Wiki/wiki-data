import type { ArchiveRecord, MiscRecord } from '@inteyvat-wiki/genshin-db';
import { pipeline_config } from '../utils/config';
import { readResourceCache } from './resources/image-plan';

type IconKind = 'miliastra' | 'profileFrames';
type Icon = { subAssetId: number; pack: { block: number; offset: number }; image: { Name: string; PathID: string } };
type IconLookup = (hash: string) => Icon;
const primary = (row: ArchiveRecord | MiscRecord) => row.images.find(image => image.kind === 'icon')?.name;

export function iconLookup(kind: IconKind, rows: readonly (ArchiveRecord | MiscRecord)[]): IconLookup {
    let plan: { resources: Record<string, Icon> } | undefined;
    return hash => {
        plan ??= readResourceCache(pipeline_config.resources.caches[kind], kind, rows);
        const hit = plan.resources[hash];
        if (!hit) throw new Error(`Unresolved ${kind} icon: ${hash}`);
        return hit;
    };
}

// Native identities stay in the resource plan; the export copy needs only the
// resolved Sprite name to locate the PNG.
function attachIcon(row: ArchiveRecord | MiscRecord, hash: string, lookup: IconLookup) {
    const { image: { Name: name } } = lookup(hash);
    if (!row.images.some(i => i.name === name)) row.images.push({ kind: 'resource_icon', name });
}

export function assembleFrame(row: MiscRecord, lookup: IconLookup) {
    if (row.type !== 'profile_frame') return;
    const hash = primary(row);
    if (!hash) throw new Error('Missing primary frame icon: ' + row.id);
    attachIcon(row, hash, lookup);
}

export function archiveImageAssembly(category: string, rows: readonly ArchiveRecord[], lookup = iconLookup('miliastra', rows)): (copy: ArchiveRecord) => void {
    if (category === 'tcg') {
        const players = new Map<string, Set<string>>();
        const opponent = (stage: ArchiveRecord) => {
            const p = stage.opponentPortrait;
            return p?.talkIcon?.circle || p?.talkIcon?.icon || p?.avatarIcon;
        };
        for (const stage of rows.filter(row => row.type === 'stage').sort((a, b) => a.order - b.order)) {
            if (stage.opponentPortrait === undefined) throw new Error('Rebuild tcg snapshot with opponentPortrait: ' + stage.id);
            const name = opponent(stage);
            if (!name) continue;
            for (const player of stage.relations.filter(r => r.category === 'tcg' && r.role === 'player')) {
                const candidates = players.get(player.id) ?? new Set<string>();
                candidates.add(name);
                players.set(player.id, candidates);
            }
        }
        return row => {
            if (row.type === 'stage') {
                const name = opponent(row);
                if (name) row.images.push({ name, kind: 'opponent' });
            }
            if (row.type !== 'player') return;
            const candidates = players.get(row.id);
            if (!candidates) return;
            if (candidates.size !== 1) { (row.diagnostics ??= []).push('ambiguous_stage_opponent_portrait'); return; }
            row.images.push({ name: [...candidates][0]!, kind: 'player' });
        };
    }
    if (category !== 'miliastra') return () => {};
    const sources = new Map(rows.map(row => [row.id, row]));
    const materials = new Map<string, Set<string>>();
    for (const row of rows) {
        const hash = primary(row);
        if (!hash) continue;
        for (const image of row.images.filter(i => i.kind === 'material_icon')) {
            const names = materials.get(hash) ?? new Set<string>();
            names.add(image.name); materials.set(hash, names);
        }
    }
    return row => {
        const add = (name: string, kind: string) => {
            if (!row.images.some(i => i.name === name)) row.images.push({ name, kind });
        };
        if (row.type === 'catalog') for (const r of row.relations.filter(r => r.category === 'miliastra' && r.role === 'costume')) {
            for (const image of sources.get(r.id)?.images ?? []) if (image.kind === 'material_icon') add(image.name, 'costume_icon');
        }
        const hash = primary(row);
        if (!hash) return;
        const names = materials.get(hash);
        if (names?.size === 1 && !row.images.some(i => i.kind === 'material_icon')) add([...names][0]!, 'hash_icon');
        attachIcon(row, hash, lookup);
    };
}
