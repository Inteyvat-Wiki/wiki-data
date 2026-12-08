import type { TaskSubtitleRecord, TaskSubtitleDialogRow as Row } from '@inteyvat-wiki/genshin-db';
import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import type { TaskDialog } from '../../types/task';
import { has_conflicting_bubble_text } from './lua_bubble_rules';
import type { LuaCall } from './task_lua';

export type SubtitleLanguage = LocaleCode;
type Query = (id: number, lang: SubtitleLanguage) => TaskSubtitleRecord | undefined;
type Line = {dialog: TaskDialog; duration?: number};
const shard = (id: number) => 1 + Math.floor(id / 1000) % 64;

export class SubtitleTables {
    private reference = new Map<number, TaskSubtitleRecord>();
    private translated = new Map<SubtitleLanguage, Map<number, TaskSubtitleRecord['textMap']>>();
    private reported = new Set<string>();
    constructor(private query: Query) {}

    releaseLocale(lang: SubtitleLanguage) { this.translated.delete(lang); }

    warn(message: string) {
        if (!this.reported.has(message)) { this.reported.add(message); console.warn('task subtitles: ' + message); }
    }
    private read(id: number, lang: SubtitleLanguage) {
        const row = this.query(id, lang);
        if (row?.kind !== 'subtitle_tables' || row.id !== id)
            throw new Error('Missing tasksubtitles table shard ' + id + ' (' + lang + '); prepare a new table-input snapshot');
        return row;
    }
    private table(id: number) {
        const key = shard(id);
        if (!this.reference.has(key)) this.reference.set(key, this.read(key, 'zh_hans'));
        return this.reference.get(key)!;
    }
    private text(hash: number | undefined, lang: SubtitleLanguage) {
        if (!hash) return;
        if (lang === 'zh_hans') return this.table(hash).textMap[hash];
        const key = shard(hash);
        let textMaps = this.translated.get(lang);
        if (!textMaps) this.translated.set(lang, textMaps = new Map());
        if (!textMaps.has(key)) textMaps.set(key, this.read(key, lang).textMap);
        return textMaps.get(key)![hash];
    }
    private npc(id: number, lang: SubtitleLanguage) {
        return Number.isSafeInteger(id) && id > 0 ? this.text(this.table(id).npcNameHashes[id], lang) : undefined;
    }
    private line(row: Row, lang: SubtitleLanguage): TaskDialog | undefined {
        if (row.contentHashes.length !== 1) return;
        const content = this.text(row.contentHashes[0], lang)?.replace(/\\n/g, '\n');
        if (!content) return;
        const speaker = this.text(row.speakerTitleHash, lang) || this.npc(Number(row.role?.id), lang)
            || (row.role?.type === 'TALK_ROLE_PLAYER' ? '#{NICKNAME}' : undefined);
        return {content, role: row.role?.type === 'TALK_ROLE_BLACK_SCREEN' ? 'black_screen' : speaker ? 'npc' : 'text',
            ...(speaker ? {speaker} : {}), next_dialogs: []};
    }
    private rows(id: number) { return this.table(id).dialogs[id] || []; }
    private narrationRow(id: number) {
        const rows = this.rows(id).filter(row => row.listIndex !== undefined);
        // GlobalDialog overrides the first FreeGroup/Quest occurrence, as in the client table lookup.
        return rows.filter(row => /GlobalDialog.*\.json$/i.test(row.source)).at(-1)
            ?? rows.find(row => /^BinOutput\/Talk\/(FreeGroup|Quest)\//.test(row.source));
    }
    chain(call: LuaCall, lang: SubtitleLanguage): Line[] {
        const arg = call.args[call.method === 'NpcNarratorOnlyTaskByData' || call.method === 'WarningNarratorTask' ? 1 : 0];
        const lines: Line[] = [];
        if (call.method === 'ShowReminder' || call.method === 'SayReminder') {
            const seen = new Set<number>();
            for (let id = arg; Number.isSafeInteger(id) && !seen.has(id);) {
                seen.add(id);
                const row = this.table(id).reminders[id];
                if (!row) break;
                const content = this.text(row.contentHash, lang)?.replace(/\\n/g, '\n');
                if (!content) { this.warn(call.id + ': missing reminder text ' + id + ' (' + lang + ')'); return []; }
                const speaker = this.text(row.speakerHash, lang);
                lines.push({dialog: {content, role: speaker ? 'npc' : 'text', ...(speaker ? {speaker} : {}), next_dialogs: []}, duration: row.showTime});
                id = row.nextReminderId;
            }
            return lines;
        }
        const add = (id: number, row: Row | undefined, duration?: number) => {
            const dialog = row && this.line(row, lang);
            if (!dialog) { this.warn(call.id + ': unresolved dialog ' + id + ' (' + lang + ')'); return false; }
            lines.push({dialog, duration}); return true;
        };
        if (Number.isSafeInteger(arg?.narratorId)) {
            // Lua's numeric narrator ID selects the same-named FreeGroup or Quest.
            // Other resource variants can share its table ID but are not substitutes.
            const groups = this.table(arg.narratorId).groups[arg.narratorId] || [];
            const group = ['FreeGroup', 'Quest'].map(folder => groups.find(group => group.type === 'NARRATOR'
                && group.source === 'BinOutput/Talk/' + folder + '/' + arg.narratorId + '.json')).find(Boolean);
            if (!group) { this.warn('missing NARRATOR group ' + arg.narratorId); return []; }
            for (const [index, id] of group.dialogIds.entries()) {
                if (!add(id, this.rows(id).find(row => row.source === group.source && row.listIndex === index))) return [];
            }
        } else {
            const list = arg?.dialogList || arg;
            if (!list || typeof list !== 'object' || list.reference) { this.warn(call.id + ': unresolved ' + call.method + ' argument'); return []; }
            for (const [key, item] of Object.entries<any>(list)) {
                if (!/^\d+$/.test(key)) continue;
                const id = typeof item === 'number' ? item : item?.dialogID;
                if (!add(id, Number.isSafeInteger(id) ? this.narrationRow(id) : undefined, item?.duration)) return [];
            }
        }
        return lines;
    }
    bubble(id: number, npc: number, lang: SubtitleLanguage) {
        const candidates = this.rows(id);
        const convert = (language: SubtitleLanguage) => candidates.flatMap(row => {
            const dialog = this.line(row, language);
            return dialog ? [{row, dialog}] : [];
        });
        const reference = convert('zh_hans');
        const translated = lang === 'zh_hans' ? reference : convert(lang);
        if (has_conflicting_bubble_text(reference.map(item => item.dialog))
            || has_conflicting_bubble_text(translated.map(item => item.dialog))) {
            this.warn('conflicting dialog ' + id + ' (' + lang + ')'); return;
        }
        if (!translated.length) { this.warn('missing dialog ' + id + ' (' + lang + ')'); return; }
        const roles = new Map(translated.flatMap(({row}) => {
            if (!row.role?.type.startsWith('TALK_ROLE_')) return [];
            const role = {type: row.role.type, ...(row.role.id == null ? {} : {id: String(row.role.id)})};
            return [[JSON.stringify(role), role] as const];
        }));
        const speaker = this.npc(npc, lang);
        return {dialog: {content: translated[0].dialog.content, role: 'npc' as const,
            ...(speaker ? {speaker} : {}), next_dialogs: []},
            ...(roles.size === 1 ? {dialog_speaker: roles.values().next().value} : {}),
            text_sources: [...new Set(translated.map(item => item.row.source))].sort()};
    }
}
