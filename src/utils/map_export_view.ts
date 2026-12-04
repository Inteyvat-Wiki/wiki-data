import { isExportMessage, type ExportMessage } from '@inteyvat-wiki/wiki-contracts/export_message';
import { isMapScene, isMapSceneIndex, type MapScene, type MapSceneIndex } from '@inteyvat-wiki/wiki-contracts/map';

// Wire documents may defer display text. IDs, predicate operands, geometry and
// the resolved Wiki contract stay unchanged.
const textFields = ['label', 'groupLabel', 'reason', 'effect', 'title', 'subtitle'] as const;
export type MapText = string | ExportMessage;
export type MapExport<T> = T extends object ? {
    [K in keyof T]: K extends typeof textFields[number] ? T[K] | ExportMessage :
        K extends 'issues' ? MapText[] : MapExport<T[K]>
} : T;
export type ExportMapScene = MapExport<MapScene>;
export type ExportMapSceneIndex = MapExport<MapSceneIndex>;

const displaySlots = new Set<string>(textFields);
const branches = new Set(['scenes', 'overlays', 'markers', 'regions', 'layers', 'areas', 'states', 'maskConditions',
    'maskGroups', 'options', 'taskCondition', 'rules', 'when', 'condition', 'labelVariants', 'args']);

// Give the existing guard a nonempty text view of valid refs *only* at
// display slots. In particular, never project an object in a route, state key,
// selector value or resource path. Geometry is shared, not cloned or coerced.
function validationView(value: unknown, depth = 0): unknown {
    // Even a 24-deep legal predicate uses fewer than 64 object/array frames.
    // Leave malformed deeper input to the contract's own depth/shape checks.
    if (depth > 64) return value;
    if (Array.isArray(value)) return value.map(item => validationView(item, depth + 1));
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(Object.entries(value).map(([key, field]) => {
        if (key === 'issues' && Array.isArray(field)) return [key, field.map(v => isExportMessage(v) ? '…' : v)];
        if (displaySlots.has(key) && isExportMessage(field)) return [key, '…'];
        return [key, branches.has(key) ? validationView(field, depth + 1) : field];
    }));
}
export function isExportMapScene(value: unknown): value is ExportMapScene {
    return isMapScene(validationView(value));
}
export function isExportMapSceneIndex(value: unknown): value is ExportMapSceneIndex {
    return isMapSceneIndex(validationView(value));
}
