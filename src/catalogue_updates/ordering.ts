import type { CatalogueOrder, EntryProposal } from './types';
import { compare_source_positions as compareOrder } from '../utils/archive_order';
export { compareOrder };

export function orderAdditions(entries: readonly EntryProposal[], order: CatalogueOrder): EntryProposal[] {
    const paths = new Map<string, EntryProposal[]>();
    for (const entry of entries) {
        const key = JSON.stringify(entry.path), group = paths.get(key) ?? [];
        group.push(entry); paths.set(key, group);
    }
    return [...paths.values()].flatMap(group => group.slice().sort((a, b) => compareOrder(order(a.path, a.value), order(b.path, b.value))));
}
