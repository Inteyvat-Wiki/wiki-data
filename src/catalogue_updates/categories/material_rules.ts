import type { Material } from '@inteyvat-wiki/wiki-contracts/material';
import type { AdapterContext, BilingualRecord, SourceRecord } from '../types';

type MaterialCategory = Exclude<Material['type'], 'food'>;
type Classification = {category: MaterialCategory} | {reason: string};
interface MaterialUses { ascension: ReadonlySet<number>; talents: ReadonlySet<number>; }

function object(value: unknown): Record<string, unknown> | undefined {
    return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
}

// Compare IDs/counts/stages, not translated ingredient names. Malformed or
// inconsistent consumers cannot supply evidence for another material's category.
function costs(record: SourceRecord, stages: RegExp): [string, [number, number][]][] | undefined {
    const raw = object(record.costs);
    if (!raw) return undefined;
    const result: [string, [number, number][]][] = [];
    for (const [stage, value] of Object.entries(raw)) {
        if (!stages.test(stage)) continue;
        if (!Array.isArray(value)) return undefined;
        const items: [number, number][] = [];
        for (const rawItem of value) {
            const item = object(rawItem);
            if (!item || typeof item.id !== 'number' || !Number.isSafeInteger(item.id) || item.id <= 0
                || typeof item.count !== 'number' || !Number.isFinite(item.count) || item.count < 0) return undefined;
            if (item.count > 0) items.push([item.id, item.count]);
        }
        result.push([stage, items.sort((a, b) => a[0] - b[0] || a[1] - b[1])]);
    }
    return result.sort(([a], [b]) => a.localeCompare(b));
}

export function materialUses(context: AdapterContext): MaterialUses {
    const collect = (folder: 'characters' | 'talents', stages: RegExp): Set<number> => {
        const ids = new Set<number>();
        for (const record of context.records(folder)) {
            const english = costs(record.english, stages), chinese = costs(record.chinese, stages);
            if (!english || !chinese || JSON.stringify(english) !== JSON.stringify(chinese)) continue;
            for (const [, items] of english) for (const [id] of items) ids.add(id);
        }
        return ids;
    };
    return {ascension: collect('characters', /^ascend\d+$/), talents: collect('talents', /^lvl\d+$/)};
}

const cultivationTypes = {
    'Character and Weapon Enhancement Material': 'develop',
    'Character Ascension Material': 'character_ascension',
    'Character Talent Material': 'talent_develop',
    'Weapon Ascension Material': 'weapon_ascension',
} as const satisfies Readonly<Record<string, MaterialCategory>>;

const preciousTypes = new Set(['Wishing Item', 'Limited Wishing Item', 'Very Special Item', 'City States Sigil',
    'Sigil', 'Consumable', 'Adventure Item', 'Feature Activation Material', 'Common Voucher', 'Superior Voucher']);

export function classifyMaterial(record: BilingualRecord, uses: MaterialUses): Classification {
    const {english, chinese} = record;
    const category = english.category, type = english.typeText;
    if (typeof category !== 'string' || !category || category !== chinese.category)
        return {reason: '缺少一致的源物品类别 category'};

    if (category === 'WOOD') return {category: 'wood'};
    if (category === 'FISH_BAIT' || category === 'FISH_ROD') return {category: 'fish'};
    if (category === 'WIDGET') return {category: 'gadget'};
    if (category === 'CHEST' || category === 'CHEST_BATCH_USE'
        || category === 'CONSUME_BATCH_USE' && type === 'Reliquary') return {category: 'chest'};
    if (category === 'ELEM_CRYSTAL') return {category: 'precious'};
    if (category === 'NOTICE_ADD_HP' && type === 'Food') return {category: 'material'};

    if (category === 'AVATAR_MATERIAL') {
        if (typeof type === 'string' && Object.hasOwn(cultivationTypes, type))
            return {category: cultivationTypes[type as keyof typeof cultivationTypes]};
        if (type === 'Character Level-Up Material') {
            const id = english.id;
            if (typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0 || id !== chinese.id)
                return {reason: '培养材料缺少一致的数字源 ID，无法关联用途'};
            const ascension = uses.ascension.has(id), talents = uses.talents.has(id);
            if (ascension !== talents) return {category: ascension ? 'character_develop' : 'character_talent'};
            return {reason: ascension ? '同时用于角色突破与天赋升级，需确认首领/强敌材料归类'
                : '尚无一致的角色突破或天赋消耗关联，需确认首领/强敌材料归类'};
        }
    }

    if (category === 'EXCHANGE') {
        if (type === 'Forging Ore') return {category: 'forge'};
        if (type === 'Cooking Ingredient' || typeof type === 'string' && /^Local Specialty \([^)]+\)$/.test(type))
            return {category: 'material'};
        if (type === 'Material') {
            // Generic "Material" is shared by billets, gathering ingredients,
            // cloth and dyes. Only verified inventory sort groups are accepted.
            // The two old dragon teeth stay in the manual catalogue; rank 200
            // is not a forging rule and no new teeth are inferred by their names.
            const rank = english.sortRank;
            if (rank !== chinese.sortRank) return {reason: '中英文素材排序组 sortRank 不一致'};
            if (rank === 300 && /\b(?:Sword|Bow|Claymore|Polearm|Catalyst) Billet$/.test(english.name)
                && /原胚$/.test(chinese.name)) return {category: 'forge'};
            if (rank === 320) return {category: 'material'};
            if (rank === 331) return {category: 'wood'};
            return {reason: '通用素材未命中已核实的原胚、采集素材或布匹染料规则'};
        }
    }

    if (category === 'CONSUME' || category === 'CONSUME_BATCH_USE') {
        if (type === 'Gadget') return {category: 'gadget'};
        if (typeof type === 'string' && preciousTypes.has(type)) return {category: 'precious'};
    }
    return {reason: `未映射的物品类型：${category} / ${typeof type === 'string' ? type : '<缺失>'}`};
}
