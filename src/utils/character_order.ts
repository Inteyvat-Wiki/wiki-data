export function character_positions(ids: Iterable<number | undefined>): Map<number, number> {
    const positions = new Map<number, number>();
    for (const id of ids) {
        if (id !== undefined && !positions.has(id)) positions.set(id, positions.size);
    }
    return positions;
}

/** The character list is maintained oldest-first and exported newest-first. */
export function character_display_positions(ids: Iterable<number>): Map<number, number> {
    return character_positions([...ids].reverse());
}

export function companion_character_id(relations: unknown): number | undefined {
    if (!Array.isArray(relations)) return undefined;
    const ids = new Set<number>();
    for (const relation of relations as unknown[]) {
        if (typeof relation !== 'object' || !relation || !('category' in relation) || relation.category !== 'character'
            || !('role' in relation) || relation.role !== 'character' || !('source_id' in relation)) continue;
        const id = relation.source_id;
        if (typeof id === 'number' && Number.isSafeInteger(id) && id > 0) ids.add(id);
    }
    return ids.size === 1 ? ids.values().next().value : undefined;
}
