import type { AdapterContext, BilingualRecord, CatalogueOrder, DirectoryValue, EntryProposal } from '../types';
import { aliases, queryKey, queryNames } from './classic_helpers';
import { compareOrder } from '../ordering';
import { archive_source_positions, type OrderedArchive } from '../../utils/archive_order';
import { living_being_source_position } from '../../utils/living_being_order';
import { character_positions, companion_character_id } from '../../utils/character_order';
import character_list from '../../data/characters';

export function archiveCatalogueOrder(folder: OrderedArchive, context: AdapterContext): CatalogueOrder {
    const records = context.records(folder);
    const english = archive_source_positions(folder, records.map(record => record.english));
    const chinese = archive_source_positions(folder, records.map(record => record.chinese));
    if (folder === 'serenitea') {
        const find = index(context.records('characters'), row => queryNames(row.english).map(queryKey));
        const order = character_positions(character_list.map(alias => {
            const name = /^(aether|lumine)_/.exec(alias)?.[1] ?? alias;
            const row = find(queryKey(name));
            return row && typeof row.english.id === 'number' && row.english.id === row.chinese.id ? row.english.id : undefined;
        }));
        for (const row of records) {
            if (row.english.type !== 'companion' || row.chinese.type !== 'companion' || typeof row.english.id !== 'string') continue;
            const id = companion_character_id(row.english.relations);
            if (id === undefined || id !== companion_character_id(row.chinese.relations)) continue;
            const rank = order.get(id);
            if (rank !== undefined) {
                english.set(row.english.id, [rank]);
                chinese.set(row.english.id, [rank]);
            }
        }
    }
    return (path, value) => {
        if (path.length !== 1 || typeof value !== 'string' || !value.startsWith(`${path[0]}-`)) return undefined;
        const a = english.get(value), b = chinese.get(value);
        return a && b && a.length === b.length && a.every((part, index) => part === b[index]) ? a : undefined;
    };
}

const ordinal = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const strings = (value: DirectoryValue): string[] => typeof value === 'string' ? [value]
    : Array.isArray(value) ? value.flatMap(strings) : [];

function index(records: readonly BilingualRecord[], keys: (record: BilingualRecord) => string[]) {
    const result = new Map<string, BilingualRecord[]>();
    for (const record of records) for (const key of new Set(keys(record))) {
        const matches = result.get(key) ?? []; matches.push(record); result.set(key, matches);
    }
    return (key: string): BilingualRecord | undefined => {
        const matches = result.get(key);
        return matches?.length === 1 ? matches[0] : undefined;
    };
}

export function livingBeingCatalogueOrder(context: AdapterContext): CatalogueOrder {
    const names = (row: BilingualRecord) => queryNames(row.english).map(queryKey);
    const find = {enemy: index(context.records('enemies'), names), animal: index(context.records('animals'), names)};
    return (path, value) => {
        const kind = path[0];
        if (path.length !== 1 || (kind !== 'enemy' && kind !== 'animal') || typeof value !== 'string') return undefined;
        const record = find[kind](queryKey(value));
        if (!record) return undefined;
        const a = living_being_source_position(record.english), b = living_being_source_position(record.chinese);
        return a && b && compareOrder(a, b) === 0 ? a : undefined;
    };
}

export function materialCatalogueOrder(context: AdapterContext): CatalogueOrder {
    const find = {
        materials: index(context.records('materials'), row => queryNames(row.english).map(queryKey)),
        foods: index(context.records('foods'), row => queryNames(row.english).map(queryKey)),
    };
    return (path, value) => {
        if (path.length !== 1) return undefined;
        const food = path[0] === 'food', field = food ? 'sortRank' : 'sortOrder';
        let first: readonly number[] | undefined;
        const members = typeof value === 'object' && !Array.isArray(value) ? value.items : value;
        for (const name of members === undefined ? [] : strings(members)) {
            const record = find[food ? 'foods' : 'materials'](queryKey(name));
            if (!record) continue;
            const rank = record.english[field];
            if (!ordinal(rank) || rank !== record.chinese[field]) continue;
            const type = record.english.foodtype;
            if (food && (type !== record.chinese.foodtype || type !== 'NORMAL' && type !== 'SPECIALTY')) continue;
            const key = [rank, food && type === 'SPECIALTY' ? 1 : 0];
            if (!first || compareOrder(key, first) < 0) first = key;
        }
        return first;
    };
}

export function bookCatalogueOrder(context: AdapterContext, additions: readonly EntryProposal[]): CatalogueOrder {
    // Match BookData's exact aliases, never translated/fuzzy title guesses.
    const find = index(context.records('books'), row => aliases(row.english).filter(alias => aliases(row.chinese).includes(alias)));
    const position = (name: string) => {
        const record = find(name);
        if (!record) return undefined;
        const {sortOrder, codexId, setId} = record.english;
        if (!ordinal(sortOrder) || !ordinal(codexId) || !ordinal(setId)
            || sortOrder !== record.chinese.sortOrder || codexId !== record.chinese.codexId || setId !== record.chinese.setId) return undefined;
        return {setId, key: [sortOrder, codexId]};
    };
    const groups = new Map<number, readonly number[]>();
    // Only selected, active volumes determine a collection's display position.
    const selected = [...strings(context.directory), ...additions.filter(entry => !entry.disabledReason).flatMap(entry => strings(entry.value))];
    for (const name of selected) {
        const current = position(name);
        if (!current) continue;
        const first = groups.get(current.setId);
        if (!first || compareOrder(current.key, first) < 0) groups.set(current.setId, current.key);
    }
    return (path, value) => {
        if (path.length || typeof value !== 'string') return undefined;
        const current = position(value);
        return current ? [...(groups.get(current.setId) ?? current.key), ...current.key] : undefined;
    };
}
