export function regionIntroBackgrounds(activity: number): ({ kind: 'bundled'; path: string } |
    { kind: 'client'; name: string })[];
export function readPreparedBackground(cacheFile: string | undefined, name: string): string | null;
export function prepare(options: { client: import('@inteyvat-wiki/genshin-db').SnapshotClient; snapshotId: string;
    directories?: string[]; output: string; studio?: string; map?: string; game?: string; dotnet?: string;
    resourceRoot?: string }): { file: string; imported: number; diagnostics: unknown[] };
