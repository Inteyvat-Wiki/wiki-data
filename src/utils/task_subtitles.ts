import type { LanguageCode } from '@inteyvat-wiki/wiki-contracts/language';
import genshindb from './genshin';
import { pipeline_config } from './config';
import { assembleSubtitles, publishSubtitles } from '../assembly/subtitles';
import { createPlacementReader } from '../assembly/subtitles/task_lua';
import { SubtitleTables } from '../assembly/subtitles/tables';

export const task_subtitle_placements = createPlacementReader(pipeline_config.resources.luaRoot);
const tables = new SubtitleTables((id, lang) => {
    const language = lang === 'en' ? genshindb.Language.English : genshindb.Language.ChineseSimplified;
    return genshindb.tasksubtitles(String(id), {resultLanguage: language, queryLanguages: [language],
        matchIds: true, matchNames: false, matchAltNames: false, matchAliases: false, matchCategories: false});
});

export function get_task_subtitles(quest: number, steps: ReadonlyMap<number, number>, lang: LanguageCode) {
    if (lang !== 'en' && lang !== 'zh_hans') throw new Error('Task subtitle language not configured: ' + lang);
    return assembleSubtitles(task_subtitle_placements, tables, quest, steps, lang);
}

export function get_published_task_subtitles(quest: number, steps: ReadonlyMap<number, number>, lang: LanguageCode) {
    return publishSubtitles(get_task_subtitles(quest, steps, lang));
}
