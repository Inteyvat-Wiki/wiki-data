import type { LanguageCode } from '@inteyvat-wiki/wiki-contracts/language';
import type { ChapterGroupType } from '@inteyvat-wiki/wiki-contracts/chapter_group';
import { message, type ExportText } from '@inteyvat-wiki/wiki-contracts/export';
import { chapter_group_name_patterns } from './chapter_group_name_patterns';

// Authored display names, not upstream chapter names. Only emit a reference
// when the Wiki has that exact language's override (no UI fallback here).
const names_in_all_languages = new Set([
    'muskets_and_roses',
    'homeward_he_who_caught_the_wind',
    'questioning_melusine_and_answering_machine',
    'lost_holy_city_and_the_millennium_seeker',
    'witchs_homework',
]);

type ChapterNames = { name: string; numberName?: string };

export function chapter_group_name(
    { id, type }: { id: string; type: ChapterGroupType },
    chapters: readonly ChapterNames[],
    lang: LanguageCode,
): ExportText {
    const fallback = chapters[0]?.name ?? id;
    if (type === 'archon_quests') return fallback;
    if (names_in_all_languages.has(id)
        || (id === 'her_palace_collapses_into_the_blizzard' && (lang === 'en' || lang === 'zh_hans'))) {
        return message(`ingame.chapter_name.${id}`);
    }

    // Scan every numberName before trying any name, preserving source order.
    for (const field of ['numberName', 'name'] as const) {
        for (const chapter of chapters) {
            const text = chapter[field];
            if (!text) continue;
            for (const pattern of chapter_group_name_patterns[lang]) {
                const match = pattern.exec(text)?.[1];
                const title = match?.replace(/^[\s:：\-–—·・.。]+|[\s:：\-–—·・.。]+$/g, '');
                if (title) return title;
            }
        }
    }
    return fallback;
}
