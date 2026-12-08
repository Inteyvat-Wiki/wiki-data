import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import ts from 'typescript';
import { map_directory_entries } from '../utils/map_directory';
import type { MapLanguage } from '../utils/map_source';
import { CatalogueDocument } from './document';
import type { CatalogueIssue } from './types';

// Historical references and authored directory evidence are bilingual.
export const map_reference_languages = ['zh_hans', 'en'] as const;

type LocaleRecords = ReadonlyMap<MapLanguage, readonly MapRecord[]>;
type Kind = 'label' | 'mask';
interface Reference { kind: Kind; sceneId: number; path: string[]; from: string; }
interface Replacement extends Reference { to: string; }
const object = (value: unknown): Record<string, unknown> | undefined =>
    value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
const present = (value: unknown) => typeof value === 'string' && value.length > 0;
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const integers = (value: unknown): value is number[] => Array.isArray(value) && value.every(item => Number.isSafeInteger(item));

function identity(record: MapRecord, kind: Kind): string | undefined {
    const data = record.data;
    if (!Number.isSafeInteger(data.scene_id) || !present(data.root_name)) return;
    if (kind === 'label') {
        const group = object(data.native_label)?.group;
        const position = object(data.position);
        if (record.kind !== 'map_place' || !present(data.text_key) || !present(data.place_name_id)
            || !finite(position?.x) || !finite(position?.z) || (data.native_label !== undefined && !Number.isSafeInteger(group))) return;
        return JSON.stringify([data.scene_id, data.root_name, data.text_key, data.place_name_id, data.group_id, group]);
    }
    const geometry = object(data.display_geometry);
    if (record.kind !== 'resource' || data.category !== 'atlas-image' || !present(data.asset_name) || !integers(data.area_ids)
        || !present(data.image_file) || typeof data.image_sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(data.image_sha256)
        || geometry?.space !== 'world-xz' || !Array.isArray(geometry.corners) || geometry.corners.length !== 4
        || geometry.corners.some(point => !finite(object(point)?.x) || !finite(object(point)?.y))) return;
    return JSON.stringify([data.scene_id, data.root_name, data.asset_name, data.group_id, data.layer_id, data.floor_id,
        [...new Set(data.area_ids)].sort((a, b) => a - b)]);
}
function layout(record: MapRecord, kind: Kind): string | undefined {
    const data = record.data;
    if (kind === 'label') {
        const point = object(data.position);
        if (point) return JSON.stringify([point.x, point.z]);
    } else {
        const hierarchy = object(data.render_order)?.hierarchy;
        const corners = object(data.display_geometry)?.corners;
        if (integers(hierarchy) && Array.isArray(corners)) return JSON.stringify([hierarchy, corners.map(point => [object(point)?.x, object(point)?.y])]);
    }
    return undefined;
}

function index(records: readonly MapRecord[]) {
    const ids = new Map<string, MapRecord>();
    const signatures = new Map<string, MapRecord[]>();
    for (const record of records) {
        if (ids.has(record.id)) throw new Error(`Duplicate upstream map identity: ${record.id}`);
        ids.set(record.id, record);
        const kind = record.kind === 'map_place' ? 'label' : 'mask';
        const signature = identity(record, kind);
        if (!signature) continue;
        const key = kind + signature, items = signatures.get(key) || [];
        items.push(record);
        signatures.set(key, items);
    }
    return { ids, signatures };
}

/** Only migrate existing labels/atlas masks; never infer editorial grouping or replace boundaries. */
export function reconcileMapReferences(source: string, previous: LocaleRecords, current: LocaleRecords) {
    const document = new CatalogueDocument(source, 'maps.js');
    const old = map_reference_languages.map(lang => index(previous.get(lang) || []));
    const next = map_reference_languages.map(lang => index(current.get(lang) || []));
    const references: Reference[] = [];
    for (const scene of map_directory_entries(document.value).values()) {
        const path = ['scenes', scene.id];
        for (const from of scene.labels) references.push({ kind: 'label', sceneId: scene.sceneId, path: [...path, 'labels'], from });
        for (const [group, members] of Object.entries(scene.maskGroups))
            for (const from of members) references.push({ kind: 'mask', sceneId: scene.sceneId, path: [...path, 'maskGroups', group], from });
    }
    const review: CatalogueIssue[] = [], proposals: Replacement[] = [], reserved = new Set<string>();
    for (const ref of references) {
        const reviewIssue = (reason: string) => review.push({ source: ref.from, reason: `${ref.path.join('.')}: ${reason}` });
        const retained = next.map(row => row.ids.get(ref.from));
        const original = old.map(row => row.ids.get(ref.from));
        const signatures = original.map(record => record?.data.scene_id === ref.sceneId ? identity(record, ref.kind) : undefined);
        const signature = signatures[0];
        if (retained.some(Boolean)) {
            const keys = retained.map(record => record?.data.scene_id === ref.sceneId ? identity(record, ref.kind) : undefined);
            if (!keys[0] || !keys.every(key => key === keys[0]))
                reviewIssue('现有 ID 的双语源身份或布局缺失、不一致，不自动替换');
            else if (signature && signatures.every(key => key === signature) && keys[0] !== signature)
                reviewIssue('现有 ID 指向的原生身份发生变化，不自动替换');
            continue;
        }
        if (!signature || !signatures.every(value => value === signature)) {
            reviewIssue('旧快照没有一致的双语源身份，不自动替换'); continue;
        }
        const key = ref.kind + signature;
        const candidates = next.map((row, i) => {
            const matches = row.signatures.get(key) || [];
            if (matches.length < 2 && (old[i]?.signatures.get(key)?.length ?? 0) < 2) return matches;
            // A shared signature is not enough to pick one of several native placements.
            const expected = layout(original[i]!, ref.kind);
            return expected ? matches.filter(record => layout(record, ref.kind) === expected) : [];
        });
        // An unresolved replacement must not re-enter as a presumed new label.
        for (const matches of candidates) for (const record of matches) reserved.add(record.id);
        const to = candidates[0]?.[0]?.id;
        if (!to || !candidates.every(matches => matches.length === 1 && matches[0]?.id === to)) {
            const details = candidates.map((matches, i) => `${map_reference_languages[i]}: ${matches.map(record => record.id).join(', ') || '无'}`);
            reviewIssue(`新快照没有同一个唯一匹配（${details.join('；')}），不自动替换`); continue;
        }
        if (!/^[a-z][a-z0-9-]*$/.test(to) || document.literals.has(to)) {
            reviewIssue(`候选 ${to} 不是可用的新目录 ID（无效或已保留），不自动替换`); continue;
        }
        proposals.push({ ...ref, to });
    }
    const count = new Map<string, number>();
    for (const {to} of proposals) count.set(to, (count.get(to) || 0) + 1);
    const remaps = proposals.filter(ref => {
        if (count.get(ref.to) === 1) return true;
        review.push({ source: ref.from, reason: `多个旧引用指向同一候选 ${ref.to}，不自动替换` });
        return false;
    });
    const edits = remaps.map(({ path, from, to }) => {
        const array = document.container(path);
        const node = ts.isArrayLiteralExpression(array) ? array.elements.find(el => ts.isStringLiteral(el) && el.text === from) : undefined;
        if (!node) throw new Error(`Invalid map reference replacement: ${from} -> ${to}`);
        return { start: node.getStart(document.file) + 1, end: node.getEnd() - 1, to };
    });
    let after = source;
    for (const {start, end, to} of edits.sort((a, b) => b.start - a.start)) after = after.slice(0, start) + to + after.slice(end);
    return { after, remaps, review, reserved };
}
