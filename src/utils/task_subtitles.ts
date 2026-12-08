import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import genshindb from './genshin';
import { sourceLanguage } from './language.cjs';
import { pipeline_config } from './config';
import { assembleSubtitles, publishSubtitles } from '../assembly/subtitles';
import { createPlacementReader } from '../assembly/subtitles/task_lua';
import { SubtitleTables } from '../assembly/subtitles/tables';

export const task_subtitle_placements = createPlacementReader(pipeline_config.resources.luaRoot);
const tables = new SubtitleTables((id, lang) => {
    const language = sourceLanguage(lang);
    return genshindb.tasksubtitles(String(id), {resultLanguage: language, queryLanguages: [language],
        matchIds: true, matchNames: false, matchAltNames: false, matchAliases: false, matchCategories: false});
});

export function get_task_subtitles(quest: number, steps: ReadonlyMap<number, number>, lang: LocaleCode) {
    return assembleSubtitles(task_subtitle_placements, tables, quest, steps, lang);
}

export function get_published_task_subtitles(quest: number, steps: ReadonlyMap<number, number>, lang: LocaleCode) {
    return publishSubtitles(get_task_subtitles(quest, steps, lang));
}

export function release_subtitle_locale(lang: LocaleCode) { tables.releaseLocale(lang); }
