export type * from '@inteyvat-wiki/wiki-contracts/chapter_group';
import type { ChapterGroup, ChapterGroupPage } from '@inteyvat-wiki/wiki-contracts/chapter_group';
import type { ExportText } from '~/utils/export_message';

// Only the authored group heading can be a message; child chapter names are game text.
export type ExportChapterGroup = Omit<ChapterGroup, 'name'> & { name: ExportText };
export type ExportChapterGroupPage = Omit<ChapterGroupPage, 'name'> & { name: ExportText };

// Generator-only index into genshin-db, not a Wiki document.
export type { ChapterDirectory as ChapterGroupIndex } from '../data/data';
