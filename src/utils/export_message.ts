import type { ExportMessage } from '@inteyvat-wiki/wiki-contracts/export_message';

export { message, type ExportMessage, type ExportText } from '@inteyvat-wiki/wiki-contracts/export_message';

// The display contract still contains strings. Only authored info headings on
// the wire may be references; descriptions, IDs and gameplay tags stay unchanged.
type WithTitle<T> = { [K in keyof T]: K extends 'title' ? T[K] | ExportMessage : T[K] };
export type WithInfoMessages<T extends { info: { title: string | null }[] }> =
    Omit<T, 'info'> & { info: WithTitle<T['info'][number]>[] };
