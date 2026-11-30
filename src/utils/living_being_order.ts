import type { Animal, Enemy } from '@inteyvat-wiki/genshin-db';
import type { LivingBeing } from '@inteyvat-wiki/wiki-contracts/living_being';

export const living_being_types: Record<Animal['categoryType'] | Enemy['categoryType'], LivingBeing['type']> = {
    CODEX_SUBTYPE_ELEMENTAL: 'enemy_elemental',
    CODEX_SUBTYPE_HILICHURL: 'enemy_hilichurl',
    CODEX_SUBTYPE_ABYSS: 'enemy_abyss',
    CODEX_SUBTYPE_FATUI: 'enemy_fatui',
    CODEX_SUBTYPE_AUTOMATRON: 'enemy_automaton',
    CODEX_SUBTYPE_HUMAN: 'enemy_human',
    CODEX_SUBTYPE_BEAST: 'enemy_others',
    CODEX_SUBTYPE_BOSS: 'enemy_boss',
    SUBTYPE_AVIARY: 'animal_bird',
    SUBTYPE_ANIMAL: 'animal_beast',
    SUBTYPE_FISH: 'animal_fish',
    SUBTYPE_CRITTER: 'animal_others',
};

export function living_being_category(kind: string, key: unknown): LivingBeing['type'] | undefined {
    if (typeof key !== 'string' || !Object.hasOwn(living_being_types, key)) return;
    const type = living_being_types[key as keyof typeof living_being_types];
    return type.startsWith(kind + '_') ? type : undefined;
}

function ordinal(value: unknown): value is number {
    return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

/** AnimalCodex sortOrder spans subtypes; the numeric Codex ID only breaks ties. */
export function living_being_source_position({sortOrder, id}: {sortOrder?: unknown; id?: unknown}): readonly number[] | undefined {
    return ordinal(sortOrder) && ordinal(id) ? [sortOrder, id] : undefined;
}
