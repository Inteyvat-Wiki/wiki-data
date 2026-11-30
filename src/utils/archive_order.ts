export type OrderedArchive = 'serenitea' | 'tcg' | 'miliastra' | 'misc';
type SourceRecord = {id?: unknown; type?: unknown; sortOrder?: unknown; relations?: unknown};
type Position = readonly number[];

const ranked_types: Record<OrderedArchive, readonly string[]> = {
    serenitea: [],
    tcg: ['card', 'card_back', 'card_table'],
    miliastra: ['costume', 'suit'],
    misc: ['achievement', 'achievement_group', 'profile_picture', 'profile_frame'],
};

function ordinal(value: unknown): value is number {
    return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function source_id(type: unknown, id: unknown): number | undefined {
    if (typeof type !== 'string' || typeof id !== 'string' || !id.startsWith(`${type}-`)) return undefined;
    const value = id.slice(type.length + 1);
    return /^\d+$/.test(value) && ordinal(Number(value)) ? Number(value) : undefined;
}

function costume_suit(record: SourceRecord): string | undefined {
    if (!Array.isArray(record.relations)) return undefined;
    const matches = record.relations.filter((relation: unknown): relation is {id: string} => !!relation && typeof relation === 'object'
        && 'category' in relation && relation.category === 'miliastra' && 'role' in relation && relation.role === 'suit'
        && 'id' in relation && typeof relation.id === 'string');
    return matches.length === 1 ? matches[0]?.id : undefined;
}

export function archive_source_positions(category: OrderedArchive, records: readonly SourceRecord[]): Map<string, Position> {
    const result = new Map<string, Position>();
    for (const {type, id, sortOrder} of records) {
        const numeric_id = source_id(type, id);
        if (typeof type !== 'string' || typeof id !== 'string' || numeric_id === undefined) continue;
        if (category === 'serenitea' && type === 'furniture') result.set(id, [numeric_id]);
        else if (ranked_types[category].includes(type) && ordinal(sortOrder)) {
            result.set(id, category === 'miliastra' && type === 'costume' ? [0, sortOrder, numeric_id] : [sortOrder, numeric_id]);
        }
    }
    if (category === 'miliastra') for (const record of records) {
        if (record.type !== 'costume' || typeof record.id !== 'string' || result.has(record.id)) continue;
        const numeric_id = source_id(record.type, record.id), suit = costume_suit(record);
        const position = suit?.startsWith('suit-') ? result.get(suit) : undefined;
        // Suit and costume sortId are separate scales. Only unranked pieces use
        // their source suit's position, in a separate block after ranked pieces.
        if (numeric_id !== undefined && position) result.set(record.id, [1, ...position, numeric_id]);
    }
    return result;
}

export function compare_source_positions(a: Position | undefined, b: Position | undefined): number {
    if (!a || !b) return Number(!a) - Number(!b);
    for (let index = 0; index < Math.max(a.length, b.length); index++) {
        const difference = (a[index] ?? 0) - (b[index] ?? 0);
        if (difference) return difference;
    }
    return 0;
}

export function sort_archive_selection<T extends {record: {type: string; id: string}}>(entries: readonly T[], positions: ReadonlyMap<string, Position>): T[] {
    const categories = new Map<string, T[]>();
    for (const entry of entries) {
        const type = entry.record.type, group = categories.get(type) ?? [];
        group.push(entry);
        categories.set(type, group);
    }
    return [...categories.values()].flatMap(group => group.sort((a, b) =>
        compare_source_positions(positions.get(a.record.id), positions.get(b.record.id))));
}
