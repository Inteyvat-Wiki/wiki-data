import { create_page, export_category, named_entries } from '~/utils/page';
import { catalogue_periods, newest_period_first } from '~/utils/catalogue_periods';

import { QuestItemData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { message, type WithInfoMessages } from "~/utils/export_message";
import { QuestItem, QuestItemPages } from "@inteyvat-wiki/wiki-contracts/quest_item";
import quest_item_list from "~/data/quest_items";
import { get_quest_item_tasks } from "~/task";

export function get_quest_item(id: string, name: string, lang: Lang): WithInfoMessages<QuestItem> | null {
    const quest_item_data = QuestItemData.get_quest_item(name, lang);

    if (!quest_item_data) {
        return null;
    }

    const raw_content = quest_item_data.content as string[] | string | undefined;
    const content = (Array.isArray(raw_content) ? raw_content : raw_content ? [raw_content] : [])
        .filter((text: string) => text !== '')
        .map((text: string, index: number) => ConvertRaw.process_inline_images(
            text,
            `quest_item/${id}/${id}_content_${index}`
        ));

    const related_tasks = get_quest_item_tasks(quest_item_data.id, lang);
    const res: WithInfoMessages<QuestItem> = {
        name: quest_item_data.name,
        icon: ConvertRaw.get_images_url(quest_item_data.images.filename_icon, `quest_item/${id}/${id}_icon`),
        star: quest_item_data.rarity || null,
        type: null,
        info: [
            {
                title: message('quest_item.description'),
                description: quest_item_data.description,
                type: 'description' as const,
            },
            ...(related_tasks.length > 0 ? [{
                title: message('quest_item.related_tasks'),
                description: related_tasks.map(id => `[[iw:task/${id}]]`).join('\n'),
                type: 'description' as const,
            }] : []),
            ...(content.length > 0 ? [{
                title: null,
                description: content,
                type: 'text-list' as const,
            }] : []),
        ],
    };

    return res;
}

const source_index: Record<string, string | Record<string, string>> = quest_item_list;
const source_names: Record<string, string> = Object.fromEntries(Object.entries(source_index).flatMap(([id, value]) =>
    typeof value === 'string' ? [[id, value]] : Object.entries(value)));

export function get_quest_item_list(lang: Lang): QuestItemPages {
    const periods = catalogue_periods('quest_items');
    const page_entries = named_entries(Object.fromEntries(newest_period_first(Object.entries(source_index), ([id]) => periods.get(id))));
    return page_entries.map(entry => {
        const id = entry.items.at(-1)!;
        const data = QuestItemData.get_quest_item(source_names[id], lang);
        if (!data) throw new Error(`Quest item not found: ${id}`);
        return create_page({
            id: entry.id,
            name: data.name,
            icon: ConvertRaw.get_images_url(data.images.filename_icon, `quest_item/${id}/${id}_icon`),
            star: data.rarity || null,
        }, entry);
    });
}

export function gen_quest_item(lang: Lang, path: string) {
    export_category(path, get_quest_item_list(lang), Object.entries(source_names).map(([id, name]) => {
        const data = get_quest_item(id, name, lang);
        if (!data) throw new Error(`Quest item not found: ${id}`);
        return { id, data };
    }));
}
