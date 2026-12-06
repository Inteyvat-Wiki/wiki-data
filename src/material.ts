import { create_page, export_category, typed_entries } from '~/utils/page';

import { MaterialData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { message, type ExportDocument, type ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import { isMaterialType } from '@inteyvat-wiki/wiki-contracts/common';
import material_list from "~/data/materials";
import { sort_material_entries } from '~/utils/material_order';

let full_description_types: string[] | undefined;
function get_full_description_types(): string[] {
    if (full_description_types) return full_description_types;
    let res: string[] = [];

    for (const [type, entries] of Object.entries(material_list)) {
        if (type == 'food') continue;
        for (const nameraw of entries) {
            if (typeof nameraw == "string") {
                const material_data = MaterialData.get_material(nameraw, 'zh_hans');
                if (material_data && material_data.fullDescription && !res.includes(type)) {
                    res.push(type);
                }
            } else {
                for (const name of nameraw.items) {
                    const material_data = MaterialData.get_material(name, 'zh_hans');
                    if (material_data && material_data.fullDescription && !res.includes(type)) {
                        res.push(type);
                    }
                }
            }
        }
    }

    return full_description_types = res;
}

export function get_material(name: string, lang: Lang, type: string): ExportDocument<'material'> | null {
    if (!isMaterialType(type)) throw new Error(`Unknown material catalogue type: ${type} (${name})`);
    if (type == 'food') {
        const food_data = MaterialData.get_food(name, lang);

        if (!food_data) {
            console.error(`Food not found: ${name}`);
            return null;
        }

        const res: ExportDocument<'material'> = {
            name: food_data.name,
            icon: ConvertRaw.get_images_url(food_data.images.filename_icon, `material/${name}/${name}_icon`),
            star: food_data.rarity,
            type,
            info: [],
        };

        if (ConvertRaw.food_kind(food_data.foodtype) === 'normal') {
            for (let key of ['suspicious', 'normal', 'delicious'] as const) {
                if (!food_data || !food_data[key]) continue;
                res.info.push(
                    {
                        title: message(`material.type`),
                        description: food_data.filterText,
                        type: 'description' as const,
                    },
                    {
                        title: message(`material.description`),
                        description: food_data[key].description,
                        type: 'description' as const,
                    },
                    {
                        title: null,
                        description: food_data[key].effect,
                        type: 'normal' as const,
                    },
                );
            }
        } else {
            res.info.push(
                {
                    title: message(`material.type`),
                    description: food_data.filterText,
                    type: 'description' as const,
                },
                {
                    title: message(`material.base_food`),
                    description: food_data.baseDishName!,
                    type: 'description' as const,
                },
                {
                    title: message(`material.belong_character`),
                    description: food_data.characterName!,
                    type: 'description' as const,
                },
                {
                    title: message(`material.description`),
                    description: food_data.description,
                    type: 'description' as const,
                },
                {
                    title: null,
                    description: food_data.effect,
                    type: 'normal' as const,
                },
            );
        }

        return res;
    } else {
        const material_data = MaterialData.get_material(name, lang);

        if (!material_data) {
            console.error(`Material not found: ${name}`);
            return null;
        }

        const res: ExportDocument<'material'> = {
            name: material_data.name,
            icon: ConvertRaw.get_images_url(material_data.images.filename_icon, `material/${name}/${name}_icon`),
            star: material_data.rarity || null,
            type,
            info: [
                ...(material_data.typeText ? [{
                    title: message(`material.type`),
                    description: material_data.typeText,
                    type: 'description' as const,
                }] : []),
                {
                    title: message('material.description'),
                    description: material_data.description,
                    type: 'description' as const,
                },
                ...(get_full_description_types().includes(type) ? [{
                    title: null,
                    description: !material_data.fullDescription ? material_data.description : material_data.fullDescription,
                    type: 'text' as const,
                }] : []),
            ],
        };

        return res;
    }
}

const page_entries = typed_entries(material_list);
const object_entries = page_entries.filter(entry => entry.items.length === 1 && entry.id === entry.items[0]);

export function get_material_list(lang: Lang): ExportPages<'material'> {
    const orders = new Map<string, number | undefined>();
    const foods = new Map<string, ReturnType<typeof MaterialData.get_food>>();
    const food = (id: string) => {
        if (!foods.has(id)) foods.set(id, MaterialData.get_food(id, lang));
        return foods.get(id)!;
    };
    const entries = sort_material_entries(page_entries, (type, id) => {
        // Ordinary dishes have no MaterialCodex order. Use the shared inventory
        // rank for all foods, not the specialty-only archive order or mixed IDs.
        if (type === 'food') return food(id).sortRank;
        if (!orders.has(id)) orders.set(id, MaterialData.get_material(id, lang).sortOrder);
        return orders.get(id);
    }, (type, id) => type === 'food' && ConvertRaw.food_kind(food(id).foodtype) === 'specialty' ? 1 : 0);
    return entries.map(entry => {
        const id = entry.items.at(-1)!;
        const data = get_material(id, lang, entry.type!);
        if (!data) throw new Error(`Material not found: ${id}`);
        return create_page({
            id: entry.id, name: data.name, icon: data.icon, star: data.star, type: data.type,
        }, entry);
    });
}

export function gen_material(lang: Lang, path: string) {
    export_category<'material'>(path, get_material_list(lang), object_entries.map(entry => {
        const data = get_material(entry.id, lang, entry.type!);
        if (!data) throw new Error(`Material not found: ${entry.id}`);
        return { id: entry.id, data };
    }));
}
