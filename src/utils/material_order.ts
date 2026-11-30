import type { PageEntry } from './page';

/** Sort visible groups as units; keep category order, member order and page IDs. */
export function sort_material_entries(
    entries: readonly PageEntry[],
    order: (type: string | undefined, id: string) => number | undefined,
    tieOrder: (type: string | undefined, id: string) => number = () => 0,
): PageEntry[] {
    interface Block { pages: PageEntry[]; position: number; order?: number; secondary: number; }
    const categories = new Map<string | undefined, Block[]>();
    let current: Block | undefined;
    let type: string | undefined;
    for (const [position, entry] of entries.entries()) {
        if (!entry.show) {
            if (!current || entry.type !== type) throw new Error(`Orphan material group member: ${entry.id}`);
            current.pages.push(entry);
            continue;
        }
        let first: {order: number; secondary: number} | undefined;
        for (const id of entry.items) {
            const rank = order(entry.type, id);
            if (typeof rank !== 'number' || !Number.isSafeInteger(rank) || rank < 0) continue;
            const secondary = tieOrder(entry.type, id);
            if (!first || rank < first.order || rank === first.order && secondary < first.secondary)
                first = {order: rank, secondary};
        }
        current = {pages: [entry], position, secondary: first?.secondary ?? 0,
            ...(first ? {order: first.order} : {})};
        type = entry.type;
        const blocks = categories.get(type) ?? [];
        blocks.push(current);
        categories.set(type, blocks);
    }
    return [...categories.values()].flatMap(blocks => blocks.slice().sort((a, b) => {
        if (a.order === b.order) return (a.order === undefined ? 0 : a.secondary - b.secondary) || a.position - b.position;
        if (a.order === undefined) return 1;
        if (b.order === undefined) return -1;
        return a.order - b.order;
    }).flatMap(block => block.pages));
}
