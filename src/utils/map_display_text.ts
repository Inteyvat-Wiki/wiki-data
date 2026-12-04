import { isDeepStrictEqual } from 'node:util';
import { escape_map_text } from './map_catalogue';
import type { MapText } from './map_export_view';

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
