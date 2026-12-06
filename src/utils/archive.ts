import { archiveImageAssembly } from '../assembly/archive-images';
import path from 'node:path';
import type { ArchiveRecord, ArchiveSourceTalk } from '@inteyvat-wiki/genshin-db';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { create_page } from '~/utils/page';
import { get_source_dialog, get_talk_dialogs } from '~/utils/dialogue';
import { get_task_conditions } from '~/utils/task_condition';
import type { ArchiveCategory, ArchivePage, ArchiveItem, ArchiveRelation, ArchiveTalk } from '@inteyvat-wiki/wiki-contracts/archive';
import { isTaskConditionExpression } from '@inteyvat-wiki/wiki-contracts/task';
import type { TaskWire, WithWireTalks } from '@inteyvat-wiki/wiki-contracts/export';
import { archive_directories, directory_id, select_directory_records } from '~/utils/archive_directory';
import { ConvertRaw } from '~/utils/convert_raw';
import { image_basename } from '~/utils/images';
import { ArchiveData } from '~/utils/data';
import { PageReferences, source_page_ids } from '~/utils/page_reference';
import { apply_page_groups, hall_page_groups } from '~/utils/page_groups';
import { convert_archive_images, publish_entry_image, type ResolvedEntryImage } from '~/utils/archive_images';
import { archive_source_positions, sort_archive_selection } from '~/utils/archive_order';
import { character_display_positions, companion_character_id } from '~/utils/character_order';
import { opaque_id } from './opaque_id';

const project = path.resolve(__dirname, '../..');
let output = path.join(project, 'data');
let references = new PageReferences(output);
const assets = new Map<string, { category: string; id: string; name: string; available: boolean }>();

export function set_archive_output(directory: string) { output = path.resolve(directory); references = new PageReferences(output); assets.clear(); }
export function archive_asset_manifest() { return [...assets.values()]; }

export function archive_image(reference: string | undefined, category: ArchiveCategory | 'misc', id: string, kind = 'image'): ResolvedEntryImage | null {
    if (!reference) return null;
    const basename = image_basename(String(reference));
    const relative = `${category}/${id}/${basename}.png`;
    // Record missing candidates for the local asset report, not the site.
    const url = ConvertRaw.get_images_url(reference, relative, { output, nullable: true });
    assets.set(`${category}:${id}:${reference}`, { category, id, name: String(reference), available: !!url });
    return { name: String(reference), url, kind };
}

export function archive_external_relation(category: string,
    sourceId: number, lang: Lang, role: string): ArchiveRelation | null {
    const page = references.resolve(category, sourceId, lang);
    return page ? { ...page, role } : null;
}


function archive_narrative_condition(token: unknown): unknown {
    if (typeof token === 'string') return token;
    if (!token || typeof token !== 'object' || Array.isArray(token)) return;
    const { id, title, subtitle, type, task, step, state, value, comparison } = token as Record<string, unknown>;
    switch (type) {
        case 'step': return { id, title, subtitle, type, task, step, ...(state !== undefined ? { state } : {}) };
        case 'number': return { id, title, subtitle, type, value, comparison };
        case 'boolean': return { id, title, subtitle, type, value };
    }
}

export function convert_archive_talk(source: ArchiveSourceTalk, lang: Lang): TaskWire<ArchiveTalk> {
    const { source_dialogue } = source;
    const talk: Omit<TaskWire<ArchiveTalk>, 'dialogs' | 'conditions'> = {
        title: source.title, priority: source.priority, begin_way: source.begin_way,
        next_talks: [...source.next_talks], trigger_ids: source.trigger_ids.map(id => opaque_id('trigger', ['archive', id])),
        trigger_points: source.trigger_points.map(({ scene_id, position: [x, y, z] }) => ({ scene_id, position: [x, y, z] })),
        objects: [...source.objects],
    };
    if (!source_dialogue) {
        const conditions = Array.isArray(source.conditions) ? source.conditions.map(archive_narrative_condition) : undefined;
        if (!source.dialogs || !isTaskConditionExpression(conditions)) {
            throw new Error(`Invalid narrative archive talk: ${source.source_id}`);
        }
        const dialogs = Object.fromEntries(Object.entries(source.dialogs).map(([key, line]) => {
            if (line.role !== 'npc') throw new Error(`Invalid narrative archive talk role: ${source.source_id}/${key}`);
            const { role, content, speaker, next_dialogs } = line;
            return [key, { role, content, ...(speaker !== undefined ? { speaker } : {}),
                next_dialogs: next_dialogs.map(({ dialog }) => ({ dialog })) }];
        }));
        return { ...talk, dialogs, conditions,
            ...(source.initial_dialogs !== undefined ? { initial_dialogs: source.initial_dialogs.map(({ dialog }) => ({ dialog })) } : {}) };
    }
    const dialogue = get_talk_dialogs({
        dialogs: source_dialogue.dialogs.map(get_source_dialog),
        initial_dialog: source_dialogue.initial_dialog,
        perform_cfg: source_dialogue.perform_cfg,
        menu_option: source_dialogue.menu_option,
    }, new Map(), new Map(), lang);
    return { ...talk, ...dialogue, conditions: archive_dialogue_conditions(source_dialogue, lang, source.source_id) };
}

export function archive_dialogue_conditions(source_dialogue: NonNullable<ArchiveSourceTalk['source_dialogue']>,
    lang: Lang, talkId: number): TaskWire<ArchiveTalk>['conditions'] {
    const labels = new Map<string, { title: string; subtitle: string }>();
    for (const { condition, title, subtitle } of source_dialogue.labels) {
        for (const token of get_task_conditions({ logic: 'LOGIC_AND', conditions: [condition] }, new Map(), new Map(), lang, talkId)) {
            if (typeof token !== 'string') labels.set(token.id, { title, subtitle });
        }
    }
    return get_task_conditions(source_dialogue.conditions, new Map(), new Map(), lang, talkId)
        .map(token => typeof token === 'string' || !labels.has(token.id) ? token : { ...token, ...labels.get(token.id) });
}

export function get_archive_excluded_ids(category: ArchiveCategory,
    records: readonly Pick<ArchiveRecord, 'id' | 'type' | 'relations' | 'furniture_type'>[],
    selectedIds?: ReadonlySet<string>): Set<string> {
    if (category !== 'serenitea') return new Set();
    // HomeWorldNPC's explicit furniture relation identifies character furnishings.
    // Never use translated names, ID ranges or a second read of the raw game tables.
    const character_furniture = new Set(records.filter(record => record.type === 'companion')
        .flatMap(record => record.relations.filter(relation => relation.category === category && relation.role === 'component')
            .map(relation => relation.id)));
    return new Set(records.filter(record => (!selectedIds || selectedIds.has(record.id)) && (record.type === 'host'
        || record.type === 'furniture' && (character_furniture.has(record.id)
            || ['character', 'virtual', 'suite_placeholder'].includes(ConvertRaw.get_furniture_role(record.furniture_type ?? ''))))).map(record => record.id));
}

export function get_archive_export<C extends ArchiveCategory>(category: C, lang: Lang): {
    files: { id: string; data: WithWireTalks<ArchiveItem<C>> }[];
    list: ArchivePage<C>[];
} {
    const records = ArchiveData.get_records(category, lang);
    const assembleImages = archiveImageAssembly(category, records);
    const positions = archive_source_positions(category, records);
    const selection = select_directory_records(records, archive_directories[category]);
    const excluded = get_archive_excluded_ids(category, records, new Set(selection.map(entry => entry.source_id)));
    if (category === 'serenitea' && selection.some(entry => entry.type === 'companion')) {
        const order = character_display_positions(source_page_ids('character').keys());
        for (const {record} of selection) if (record.type === 'companion') {
            const id = companion_character_id(record.relations);
            const rank = id === undefined ? undefined : order.get(id);
            if (rank !== undefined) positions.set(record.id, [rank]);
        }
    }
    const selected = sort_archive_selection(selection, positions);
    for (const entry of selected) if (excluded.has(entry.source_id)) throw new Error(`Excluded source remains in export directory: ${entry.id}`);
    const selected_ids = new Map(selected.map(entry => [entry.source_id, entry.id]));
    const files = selected.map(({ id, record }) => {
        // genshin-db caches query results. Never attach Wiki URLs or mutate its source records.
        const copy = structuredClone(record);
        assembleImages(copy);
        const { id: source_id, order, sortOrder, show, introducedVersion, updatedVersion, ...data } = copy;
        const type = ConvertRaw.get_archive_type(category, data.type);
        const card_type = data.card_type && { id: ConvertRaw.get_card_type(data.card_type.id), name: data.card_type.name };
        const tags = data.tags?.map(tag => ({ ...tag, id: ConvertRaw.get_card_tag(tag.id) }));
        if (category === 'serenitea' && data.type === 'furniture' && !Array.isArray(data.classifications)) {
            throw new Error(`Missing source classifications: ${id}. Regenerate serenitea in GenshinData-scripts and rebuild genshin-db indices.`);
        }
        if (category === 'miliastra' && data.type === 'costume' && !Array.isArray(data.classifications)) {
            throw new Error(`Missing source classifications: ${id}. Regenerate miliastra in GenshinData-scripts and rebuild genshin-db indices.`);
        }
        if (category === 'tcg' && data.type === 'card' && (!data.card_type?.name || !Array.isArray(data.tags))) {
            throw new Error(`Missing source card metadata: ${id}. Regenerate tcg in GenshinData-scripts and rebuild genshin-db indices.`);
        }
        const relations = data.relations.flatMap(relation => {
            const category_key = ConvertRaw.get_archive_relation_category(relation.category);
            const role = ConvertRaw.get_archive_relation_role(relation.role);
            // Realm component lists stay upstream, not on Wiki detail pages.
            if (category === 'serenitea' && data.type === 'realm' && relation.role === 'component') return [];
            // Stage deck composition stays in genshin-db, not in Wiki reference pages.
            if (category === 'tcg' && data.type === 'stage' && relation.category === 'tcg'
                && ['player_card', 'opponent_card'].includes(relation.role)) return [];
            if (Object.hasOwn(archive_directories, relation.category)) {
                const target = relation.category === category ? selected_ids.get(relation.id) : directory_id(relation.category, relation.id);
                if (target) return [{ category:category_key, id:target, name:relation.name, role,
                    ...(relation.count !== undefined ? {count:relation.count} : {}) }];
                return [];
            }
            if (relation.source_id === undefined) return [{ category: category_key, id: relation.id, name: relation.name, role,
                ...(relation.count !== undefined ? { count: relation.count } : {}) }];
            const resolved = archive_external_relation(relation.category, relation.source_id, lang, role);
            return resolved ? [resolved] : [];
        });
        return { id, data: {
            name: data.name, type, description: data.description,
            sections: data.sections.map(section => ({ ...(section.title !== undefined ? { title: section.title } : {}),
                ...(section.kind !== undefined ? { kind: ConvertRaw.get_archive_section_kind(section.kind) } : {}), text: section.text })),
            ...(data.classifications ? { classifications: data.classifications.map(value => ({
                id: value.id, group_id: value.group_id, group_name: value.group_name, name: value.name,
                ...(value.order !== undefined ? { order: value.order } : {}),
            })) } : {}),
            ...(card_type ? { card_type } : {}),
            ...(tags ? { tags: tags.map(tag => ({ id: tag.id, name: tag.name,
                ...(tag.order !== undefined ? { order: tag.order } : {}), ...(tag.hidden !== undefined ? { hidden: tag.hidden } : {}),
            })) } : {}),
            entry_talks: data.entry_talks,
            relations,
            images: convert_archive_images(category, data.type, data.images, (name, kind) => archive_image(name, category, id, kind))
                .flatMap(image => publish_entry_image(image) ?? []),
            talks: Object.fromEntries(Object.entries(data.talks).map(([key, talk]) => [key, ConvertRaw.convert_dialogue_keys(convert_archive_talk(talk, lang))])),
        } };
    });
    const show = new Map(selected.map(({id, record}) => [id, record.show]));
    const result = { files, list: files.map(({ id, data }) => ({
        ...create_page({ id, name: data.name, icon: data.images.find(image => image.url && (category !== 'tcg' || data.type !== 'stage' || image.kind === 'opponent'))?.url || null }),
        type: data.type, description: data.description, show: show.get(id) !== false,
        ...(data.classifications ? { classifications: structuredClone(data.classifications) } : {}),
        ...(data.card_type ? { card_type: structuredClone(data.card_type), tags: structuredClone(data.tags) } : {}),
    })) };
    return category === 'miliastra' ? apply_page_groups(result, hall_page_groups(result, records, selected_ids)) : result;
}
