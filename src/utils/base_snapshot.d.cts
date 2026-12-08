import type db from '@inteyvat-wiki/genshin-db';
import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
export const wikiSourceFolders: string[];
import type {PipelineConfig} from '../../config/pipeline.cjs';
export function openBaseSnapshot(config: PipelineConfig, folders: string[], options?: {
    snapshotOnly?: boolean; cacheRoot?: string; locales?: readonly LocaleCode[];
}): Promise<ReturnType<typeof db.openSnapshot>>;
