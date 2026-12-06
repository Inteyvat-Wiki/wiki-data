export type SourceAliasKind = 'Quest' | 'QuestItem' | 'Book' | 'Document' | 'NPC';
export type SourceAlias = { kind: SourceAliasKind; id: number; file?: string };

/** Directory short form means the canonical file, not every file for that quest ID. */
export function quest_source(value: string): { id: number; alias: string } {
    const key = parse_source_alias(value);
    if (key?.kind !== 'Quest') throw new Error(`Invalid task alias: ${value}`);
    return { id: key.id, alias: `Quest ${key.id}, File ${key.file ?? key.id}` };
}

export function validate_task_sources(entries: readonly {id: string; source: string}[]): void {
    const sources = new Map<string, string>();
    for (const {id, source} of entries) {
        const key = quest_source(source).alias;
        if (sources.has(key)) throw new Error(`Duplicate task source ${key}: ${sources.get(key)} / ${id}`);
        sources.set(key, id);
    }
}

/** A numeric reference cannot distinguish two alternate files. Prefer the canonical
 * file, or the sole selected variant; never resolve a tie using directory order. */
export function task_reference_ids(entries: readonly {id: string; source: string}[]): Map<number, string> {
    const selected = new Map<number, { id?: string; canonical: boolean }>();
    for (const {id, source} of entries) {
        const key = parse_source_alias(source);
        if (key?.kind !== 'Quest') continue;
        const canonical = !key.file || key.file === String(key.id), old = selected.get(key.id);
        if (!old || canonical) selected.set(key.id, {id, canonical});
        else if (!old.canonical) selected.set(key.id, {canonical: false});
    }
    return new Map([...selected].flatMap(([key, value]) => value.id === undefined ? [] : [[key, value.id] as const]));
}

/** Translate only known naming conventions. Never resolve a directory ID by a localized title. */
export function catalogue_filename(folder: string, id: string): string {
    if (['characters', 'talents', 'constellations', 'stories', 'voiceovers'].includes(folder)) {
        const traveler = /^(aether|lumine)_([a-z]+)$/.exec(id);
        if (traveler) return folder === 'talents' || folder === 'constellations' ? 'traveler' + traveler[2] : traveler[1]!;
        if (id === 'yunjin') return 'yun_jin';
        if (id === 'lanyan') return 'lan_yan';
    }
    // Upstream writes the first homonym without a suffix, then -01, -02, ...
    return id.replace(/-(0|[1-9]\d*)$/, (_, n: string) => n === '0' ? '' : '-' + n.padStart(2, '0'));
}

/** Exact query aliases maintained in src/data. A quest file ID is a decimal
 * identity (possibly uint64), never a JS number or a replacement quest ID. */
export function parse_source_alias(value: unknown): SourceAlias | undefined {
    if (typeof value !== 'string') return;
    const match = /^(Quest|QuestItem|Book|Document|NPC) ([1-9]\d*)(?:, File ([1-9]\d*))?$/.exec(value);
    if (!match || match[3] && match[1] !== 'Quest') return;
    const id = Number(match[2]);
    if (!Number.isSafeInteger(id)) return;
    return { kind: match[1] as SourceAliasKind, id, ...(match[3] ? {file: match[3]} : {}) };
}
