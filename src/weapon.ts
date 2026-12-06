import { create_page, export_category } from '~/utils/page';

import { MaterialData, WeaponData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { ExportDocument, ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import weapon_list from "~/data/weapons";

const weapon_max_ascension = {
    1: 4,
    2: 4,
    3: 6,
    4: 6,
    5: 6,
}
const weapon_ascension_list: { min: number; max: number; step: number }[] = [
    { min: 1, max: 20, step: 1 },
    { min: 20, max: 40, step: 1 },
    { min: 40, max: 50, step: 1 },
    { min: 50, max: 60, step: 1 },
    { min: 60, max: 70, step: 1 },
    { min: 70, max: 80, step: 1 },
    { min: 80, max: 90, step: 1 },
];

export function get_weapon(name: string, lang: Lang): ExportDocument<'weapon'> {
    const weapon_data = WeaponData.get_weapon(name, lang);
    const max = weapon_max_ascension[weapon_data.rarity];
    if (!Number.isInteger(weapon_data.rarity) || max === undefined)
        throw new Error(`Unsupported weapon rarity: ${weapon_data.rarity} (${name})`);

    function get_weapon_stats() {
        const base: Record<number, string>[] = [];
        const sub_stat: Record<number, string>[] = [];
        // Low-rarity weapons legitimately have no secondary stat.
        const percent = weapon_data.mainStatType !== undefined && ConvertRaw.stat_unit(weapon_data.mainStatType) === 'percent';

        for (let ascension = 0; ascension <= max; ascension++) {
            const { min, max, step } = weapon_ascension_list[ascension];
            base[ascension] = {};
            sub_stat[ascension] = {};
            for (let level = min; level <= max; level += step) {
                const stat = weapon_data.stats(level, ascension);
                base[ascension][level] = stat.attack!.toString();
                sub_stat[ascension][level] = (stat.specialized!
                    * (percent ? 100 : 1)).toString() + (percent ? '%' : '')
            }
        }
        return {
            base: base,
            substats_name: weapon_data.mainStatText ?? null,
            substats: sub_stat,
        };
    }

    function get_weapon_effect() {
        if (!weapon_data.effectName) {
            return null;
        }

        const values: string[][] = [];

        for (const key of ['r1', 'r2', 'r3', 'r4', 'r5'] as const) {
            const refinement = weapon_data[key];
            if (refinement) values.push(refinement.values);
        }

        return {
            name: weapon_data.effectName,
            description: weapon_data.effectTemplateRaw ?? '',
            values: values,
        };
    }

    function get_weapon_refine_material() {
        const material_id = weapon_data.refinementMaterialId;
        if (material_id === undefined) {
            return null;
        }

        const material_data = MaterialData.get_material_by_id(material_id, lang);

        return {
            name: material_data.name,
            icon: ConvertRaw.get_images_url(material_data.images.filename_icon, `weapon/${name}/refine_material_icon`),
            description: material_data.description,
        };
    }

    const res: ExportDocument<'weapon'> = {
        name: weapon_data.name,
        icon: ConvertRaw.get_images_url(weapon_data.images.filename_icon, `weapon/${name}/${name}_icon`),
        awaken_icon: ConvertRaw.get_images_url(weapon_data.images.filename_awakenIcon, `weapon/${name}/${name}_awaken_icon`),
        type: ConvertRaw.get_weapon_type(weapon_data.weaponType),
        star: weapon_data.rarity,
        stats: get_weapon_stats(),
        effect: get_weapon_effect(),
        description: weapon_data.descriptionRaw,
        story: weapon_data.story,
        refine_material: get_weapon_refine_material(),
    }
    return res;
}

export function get_weapon_list(lang: Lang): ExportPages<'weapon'> {
    const res: ExportPages<'weapon'> = [];

    for (const name of [...weapon_list].reverse()) {
        const weapon_data = WeaponData.get_weapon(name, lang);
        if (weapon_data) {
            res.push(create_page({
                id: name,
                name: weapon_data.name,
                icon: ConvertRaw.get_images_url(weapon_data.images.filename_icon, `weapon/${name}/${name}_icon`),
                type: ConvertRaw.get_weapon_type(weapon_data.weaponType),
                star: weapon_data.rarity,
            }));
        }
    }

    return res;
}

export function gen_weapon(lang: Lang, path: string) {
    export_category<'weapon'>(path, get_weapon_list(lang), weapon_list.map((id: string) => ({
        id, data: get_weapon(id, lang),
    })));
}
