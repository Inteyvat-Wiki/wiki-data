import { create_page, export_category } from '~/utils/page';
import { catalogue_periods, earliest_period, newest_period_first } from '~/utils/catalogue_periods';

import { ChapterData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { chapter_group_name } from './chapter_group_name';
import { get_task_id_map, get_task_period } from "~/task";
import chapter_group_index from "~/data/chapters";
import type { ChapterGroupType } from '@inteyvat-wiki/wiki-contracts/chapter_group';
import type { ExportDocument, ExportPages } from '@inteyvat-wiki/wiki-contracts/export';

type ChapterGroupEntry = {
    id: string,
    type: ChapterGroupType,
    chapters: string[],
};

const index = chapter_group_index;
const entries_by_type: ChapterGroupEntry[][] = Object.entries(index).map(([type, groups]) =>
    Object.entries(groups).map(([id, chapters]) => ({
        id,
        type: type as ChapterGroupType,
        chapters,
    })));

function get_chapter_group(entry: ChapterGroupEntry, lang: Lang) {
    const chapters = entry.chapters.map(id => ChapterData.get_chapter(id, lang));
    const task_ids = get_task_id_map();

    const data: ExportDocument<'chapter_group'> = {
        id: entry.id,
        type: entry.type,
        name: chapter_group_name(entry, chapters, lang),
        chapters: chapters.map((chapter, chapter_index) => {
            const id = entry.chapters[chapter_index]!;
            return {
                id,
                name: chapter.name,
                icon: ConvertRaw.get_images_url(
                    chapter.images?.filename_icon,
                    `chapter_group/${entry.id}/${id}_icon`,
                ),
                // 章节内的任务按原始 taskId 映射为任务文件名，映射不到的丢弃
                tasks: chapter.taskIds.flatMap(task_id => {
                    const task = task_ids.get(task_id);
                    return task ? [task] : [];
                }),
            };
        }),
    };
    // Group a story by its beginning, preserving the maintained chapter and task order inside it.
    const version = catalogue_periods('chapters', entry.type).get(entry.id)
        ?? earliest_period(data.chapters.flatMap(chapter => chapter.tasks.map(get_task_period)))
        ?? earliest_period(chapters.map(chapter => 'introducedVersion' in chapter ? chapter.introducedVersion : undefined));
    return { id: entry.id, data, version };
}

function group_page(group: ExportDocument<'chapter_group'>) {
    return create_page({
        id: group.id,
        name: group.name,
        icon: group.chapters[0]?.icon ?? null,
        type: group.type,
        chapter_count: group.chapters.length,
        task_count: group.chapters.reduce((count, chapter) => count + chapter.tasks.length, 0),
    });
}

function chapter_groups_for_export(lang: Lang) {
    return entries_by_type.map(entries => entries.map(entry => get_chapter_group(entry, lang)));
}

function chapter_group_pages(groups: ReturnType<typeof chapter_groups_for_export>): ExportPages<'chapter_group'> {
    return groups.flatMap(group => newest_period_first(group, entry => entry.version).map(entry => group_page(entry.data)));
}

export function get_chapter_groups(lang: Lang): ExportPages<'chapter_group'> {
    return chapter_group_pages(chapter_groups_for_export(lang));
}

export function gen_chapter_group(lang: Lang, path: string) {
    const groups = chapter_groups_for_export(lang);
    export_category<'chapter_group'>(path, chapter_group_pages(groups), groups.flat());
}
