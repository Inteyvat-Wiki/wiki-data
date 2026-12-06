import { isDeepStrictEqual } from 'node:util';
import { escape_map_text } from './map_catalogue';
import type { MapText } from '@inteyvat-wiki/wiki-contracts/export';

export function visible_map_text(value: string): string;
export function visible_map_text(value: MapText): MapText;
export function visible_map_text(value: MapText): MapText {
    // Explicit source markers are not player-facing text, even in TextMap.
    return typeof value === 'string' && /\$HIDDEN|^\s*[（(\[]test[）)\]]/i.test(value) ? '' : value;
}

/** Task-condition captions use escaped HTML; scene/group labels are plain text. */
export function map_condition_text(text: MapText): MapText {
    if (typeof text === 'string') return escape_map_text(text);
    if (!text.params) return text;
    return { ...text, params: Object.fromEntries(Object.entries(text.params).map(([key, value]) =>
        [key, typeof value === 'string' ? escape_map_text(value) : value])) };
}

/** Keep the first occurrence, including when two independently created refs agree. */
export function unique_map_text(items: MapText[]): MapText[] {
    const result: MapText[] = [];
    for (const item of items) if (!result.some(previous => isDeepStrictEqual(previous, item))) result.push(item);
    return result;
}
