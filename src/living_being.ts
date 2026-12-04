import { create_page, export_category, typed_entries } from '~/utils/page';
import type { Animal, Enemy } from '@inteyvat-wiki/genshin-db';

import { LivingBeingData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { message, type WithInfoMessages } from "~/utils/export_message";
import { LivingBeing, LivingBeingPages } from "@inteyvat-wiki/wiki-contracts/living_being";
import living_being_list from "~/data/living_beings";
import { compare_source_positions } from "~/utils/archive_order";
import { living_being_category, living_being_source_position } from "~/utils/living_being_order";

function get_living_being_source(name: string, lang: Lang, kind: string): Animal | Enemy {
    if (kind === 'enemy') return LivingBeingData.get_enemy(name, lang);
    if (kind === 'animal') return LivingBeingData.get_animal(name, lang);
    throw new Error(`Unknown living-being kind: ${kind}`);
}

export function get_living_being(name: string, lang: Lang, kind: string): WithInfoMessages<LivingBeing> {
    return convert_living_being(name, lang, kind, get_living_being_source(name, lang, kind));
}

function convert_living_being(name: string, lang: Lang, kind: string, living_being_data: Animal | Enemy): WithInfoMessages<LivingBeing> {
    const type = living_being_category(kind, living_being_data.categoryType);
    if (!type) {
        throw new Error(`Missing or unsupported source category for living being ${name}: ${living_being_data.categoryType}`);
    }

    const res: WithInfoMessages<LivingBeing> = {
        name: living_being_data.name,
        icon: ConvertRaw.get_images_url(living_being_data.images.filename_icon, `living_being/${name}/${name}_icon`),
        star: null,
        type,
        info: [
            {
                title: message('living-being.type'),
                description: living_being_data.categoryText,
                type: 'description' as const,
            },
            ...(
                'investigation' in living_being_data && living_being_data.investigation
                    ? [{
                        title: message('living-being.description'),
                        description: living_being_data.investigation.description,
                        type: 'description' as const,
                    }]
                    : []
            ),
            {
                title: null,
                description: living_being_data.description,
                type: 'text' as const,
            },
        ],
    };

    return res;
}

const page_entries = typed_entries(living_being_list);
const object_entries = page_entries.filter(entry => entry.items.length === 1 && entry.id === entry.items[0]);

export function get_living_being_list(lang: Lang): LivingBeingPages {
    const selected = page_entries.map(entry => {
        const id = entry.items.at(-1)!;
        const source = get_living_being_source(id, lang, entry.type!);
        return {entry, id, source, position: living_being_source_position(source)};
    });
    // Older snapshots may not carry enemy sortOrder. Keep unranked entries
    // at the end of their own list, in the maintained directory order.
    selected.sort((a, b) => Number(a.entry.type === 'animal') - Number(b.entry.type === 'animal')
        || compare_source_positions(a.position, b.position));
    return selected.map(({entry, id, source}) => {
        const data = convert_living_being(id, lang, entry.type!, source);
        return create_page({
            id: entry.id, name: data.name, icon: data.icon, star: data.star, type: data.type,
        }, entry);
    });
}

export function gen_living_being(lang: Lang, path: string) {
    export_category(path, get_living_being_list(lang), object_entries.map(entry => {
        const data = get_living_being(entry.id, lang, entry.type!);
        return { id: entry.id, data };
    }));
}
