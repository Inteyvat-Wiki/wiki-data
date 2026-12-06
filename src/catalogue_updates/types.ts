export type DirectoryValue = string | number | DirectoryValue[] | { [key: string]: DirectoryValue };
export type SourceFolder = 'characters' | 'talents' | 'weapons' | 'artifacts' | 'materials' | 'foods'
    | 'enemies' | 'animals' | 'geographies' | 'dungeons' | 'books' | 'documents' | 'chapters'
    | 'tasks' | 'questitems' | 'npcs' | 'serenitea' | 'tcg' | 'miliastra' | 'misc'
    | 'outfits' | 'weaponskins' | 'windgliders' | 'maps' | 'regionintros';

// Unknown fields stay at the upstream boundary; each category explicitly selects what it needs.
export interface SourceRecord {
    [key: string]: unknown;
    name: string;
    id?: string | number;
    alias?: string | string[];
    /** Source introduction only. Text revisions never make a catalogue record new. */
    version?: string;
}
export interface BilingualRecord { english: SourceRecord; chinese: SourceRecord; identity: string; }
export interface CatalogueIssue { source: string; reason: string; version?: string; }
export interface EntryProposal {
    /** Property path of the existing destination array/object, relative to const data. */
    path: string[];
    /** Optional existing source-category comment region within that container. */
    region?: string;
    /** Where to append when the preferred region does not exist or is unknown. */
    fallbackRegion?: string;
    /** Required for object properties, absent for array elements. */
    key?: string;
    value: DirectoryValue;
    comment: string;
    version?: string;
    identity: string;
    /** When the exported page ID differs from the value written into the directory. */
    pageId?: string;
    /** Existing keys/source values/aliases that suppress re-addition, including commented entries. */
    matches: (string | number)[];
    /** Known test/unused records remain commented out rather than silently enabled. */
    disabledReason?: string;
}
export interface AdapterContext {
    directory: DirectoryValue;
    records(folder: SourceFolder): readonly BilingualRecord[];
    /** Searches maintained literal keys/values, including disabled entries. */
    contains(value: string | number): boolean;
    /** Optional scoped source lookup for categories whose numeric IDs overlap. */
    containsIn?(path: readonly string[], value: string | number): boolean;
}
export interface AdapterResult { entries: EntryProposal[]; issues: CatalogueIssue[]; }
/** Lexicographic source/display position; undefined means unordered and goes last. */
export type CatalogueOrder = (path: readonly string[], value: DirectoryValue) => readonly number[] | undefined;
export interface CatalogueAdapter {
    category: string;
    file: string;
    folders: SourceFolder[];
    collect(context: AdapterContext): AdapterResult;
    /** Appended entries start a marked period; existing catalogue blocks keep their order. */
    markVersionSections?: boolean;
    /** Opt in only when the maintained catalogue does not determine display order. */
    ordering?(context: AdapterContext, additions: readonly EntryProposal[]): CatalogueOrder;
}
