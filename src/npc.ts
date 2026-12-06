import type { Npc as SourceNpc } from '@inteyvat-wiki/genshin-db';
import npc_index from '~/data/npcs';
import { create_page, export_category } from '~/utils/page';
import { NpcData } from '~/utils/data';
import { npc_birth_location } from '~/utils/map_page_locations';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { get_key_map, get_source_dialog, get_talk_dialogs, map_ids, talk_begin_way } from '~/utils/dialogue';
import { get_source_conditions, get_task_conditions } from '~/utils/task_condition';
import { get_task_id_map, get_task_step_references } from '~/task';
import type { ContentExport, ExportDocument } from '@inteyvat-wiki/wiki-contracts/export';
import { opaque_id } from '~/utils/opaque_id';

const reference_cache = new Map<Lang, ReturnType<typeof get_task_step_references>>();

export function get_npc(source: SourceNpc, lang: Lang): ExportDocument<'npc'> {
    if (!reference_cache.has(lang)) reference_cache.set(lang, get_task_step_references(lang));
    const references = reference_cache.get(lang)!;
    const tasks = get_task_id_map();
    const keys = get_key_map(source.talks);
    const menu_options = new Set(source.talks.flatMap(talk => talk.nextTalks));
    return {
        name: source.name,
        title: source.title || null,
        birth_points: [...new Set(source.birthPoints.flatMap(point => {
            const { map_link } = npc_birth_location(point);
            return map_link ? [map_link] : [];
        }))].map(map_link => ({ map_link })),
        entry_talks: map_ids(source.entryTalks, keys) as number[],
        talks: Object.fromEntries(source.talks.map((talk, index) => {
            const dialogs = talk.dialogs.map(get_source_dialog);
            const initial = dialogs.find(dialog => dialog.id === talk.initDialog);
            const dialogue = get_talk_dialogs({
                dialogs,
                perform_cfg: talk.performCfg,
                initial_dialog: talk.initDialog,
                menu_option: menu_options.has(talk.id),
            }, references, new Map(), lang);
            return [String(index + 1), {
                ...dialogue,
                title: initial?.content || source.name,
                task: talk.questId ? tasks.get(talk.questId) || null : null,
                priority: talk.priority,
                begin_way: talk_begin_way(talk.beginWay, talk.id),
                next_talks: map_ids(talk.nextTalks, keys) as number[],
                trigger_ids: talk.trigger.objectIds.map(id => opaque_id('trigger', ['npc', id])),
                conditions: get_task_conditions(get_source_conditions(talk.beginConditions), references, new Map(), lang, talk.id),
                objects: [...talk.trigger.objectNames],
                trigger_points: [],
            }];
        })),
    };
}

export function get_npc_export(lang: Lang): ContentExport<'npc'> {
    const files = Object.entries(npc_index).map(([id, name]) => ({
        id, data: get_npc(NpcData.get_npc(name, lang), lang),
    }));
    return {
        files,
        list: files.map(({ id, data }) => create_page({
            id, name: data.name, talk_count: Object.keys(data.talks).length,
        })),
    };
}

export function gen_npc(lang: Lang, path: string) {
    const { files, list } = get_npc_export(lang);
    export_category<'npc'>(path, list, files);
}
