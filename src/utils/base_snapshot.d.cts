import type db from '@inteyvat-wiki/genshin-db';
export const wikiSourceFolders: string[];
import type {PipelineConfig} from '../../config/pipeline.cjs';
export function openBaseSnapshot(config: PipelineConfig, folders: string[], options?: {
    snapshotOnly?: boolean; cacheRoot?: string; englishOnly?: boolean;
}): Promise<ReturnType<typeof db.openSnapshot>>;
