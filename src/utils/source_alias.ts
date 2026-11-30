export type SourceAliasKind = 'Quest' | 'QuestItem' | 'Book' | 'Document' | 'NPC';
export type SourceAlias = { kind: SourceAliasKind; id: number; file?: string };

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
