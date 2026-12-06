/** Verified native image plan for archive publication. Other adapters consume plans internally. */
export function readResourceCache(file: string | undefined, kind: 'miliastra' | 'profileFrames', rows: readonly (import('@inteyvat-wiki/genshin-db').ArchiveRecord | import('@inteyvat-wiki/genshin-db').MiscRecord)[]): {
    resources: Record<string, { subAssetId: number; pack: { block: number; offset: number }; image: { Name: string; PathID: string } }>
};
