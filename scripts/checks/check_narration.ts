import { check_task_subtitles, compare_subtitle_baseline } from './task_subtitle_checks';
check_task_subtitles('narration');
if (process.env.WIKI_SUBTITLE_BASELINE) compare_subtitle_baseline(process.env.WIKI_SUBTITLE_BASELINE);
