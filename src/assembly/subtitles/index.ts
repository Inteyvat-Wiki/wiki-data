import { createHash } from 'node:crypto';
import type { TaskBubble, TaskBubbleBase, TaskConditionToken, TaskNarration } from '../../types/task';
import { bubble_call_identity, bubble_delay_fields, bubble_parameter, get_bubble_rule } from './lua_bubble_rules';
import type { LuaCall, Placements } from './task_lua';
import type { SubtitleLanguage, SubtitleTables } from './tables';
import { opaque_id } from '../../utils/opaque_id';

type AssembledNarration = TaskNarration & { source: string };
type BubbleEvidence = {
    source: string;
    api: string;
    after_source?: string;
    callbacks?: LuaCall['callbacks'];
    dialog_speaker?: { id?: string; type: string };
    text_sources?: string[];
    parameters?: ReturnType<typeof bubble_parameter>[];
};
type AssembledBubble = BubbleEvidence & (
    (Extract<TaskBubble, { action: 'create' | 'trigger' }> & { npc_id: number; dialog_id: number }) |
    (Extract<TaskBubble, { action: 'clear_npc' }> & { npc_id: number; dialog_id?: never }) |
    (Extract<TaskBubble, { action: 'clear_task' }> & { npc_id?: never; dialog_id?: never })
);

function conditions(call: LuaCall, bubble: boolean) {
    const result: TaskConditionToken[] = [];
    for (const guard of new Map(call.guards.map(g => [bubble ? g.id + ':' + g.value : g.id, g])).values()) {
        result.push({type: 'boolean', id: guard.id, title: 'Lua', subtitle: guard.description, value: guard.value});
        if (result.length > 1) result.push('and');
    }
    return result;
}

export function assembleSubtitles(placements: Placements, tables: SubtitleTables, quest: number,
    steps: ReadonlyMap<number, number>, lang: SubtitleLanguage) {
    const narrations: Record<string, AssembledNarration> = {}, bubbles: Record<string, AssembledBubble> = {};
    // The published narration contract resolved one chain per Lua call site, even
    // when several steps passed different arguments there (quests 40089/40090).
    // Select its first placement before page filtering, independently of query order
    // and language. Changing this legacy behavior is a separate content migration.
    const chainSource = new Map<string, LuaCall>();
    for (const {step: raw, event, call} of placements('narration').get(quest) || []) {
        if (!chainSource.has(call.id)) chainSource.set(call.id, call);
        const step = steps.get(raw);
        if (step === undefined) continue;
        const chain = tables.chain(chainSource.get(call.id)!, lang);
        if (!chain.length) continue;
        const prefix = event + ':' + step + ':';
        narrations[prefix + call.id] = {
            type: 'narration', step, event, source: call.id, conditions: conditions(call, false),
            ...(call.delay ? {delay: call.delay} : {}), ...(call.after ? {after: prefix + call.after} : {}),
            dialogs: Object.fromEntries(chain.map(({dialog, duration}, i) => [i + 1, {
                content: dialog.content, role: dialog.role, ...(dialog.speaker ? {speaker: dialog.speaker} : {}),
                ...(duration ? {duration} : {}), next_dialogs: i + 1 < chain.length ? [{dialog: i + 2}] : []}])),
        };
    }
    const pending = new Map<string, Map<string, AssembledBubble>>();
    for (const {step: raw, event, call} of placements('speech_bubble').get(quest) || []) {
        const step = steps.get(raw);
        if (step === undefined) continue;
        const rule = get_bubble_rule(call.method);
        if (!rule) { tables.warn(call.id + ': unsupported bubble API ' + call.method); continue; }
        const [npc, id] = call.args;
        if (rule.npc && (!Number.isSafeInteger(npc) || npc <= 0)) { tables.warn(call.id + ': unresolved NPC'); continue; }
        const prefix = event + ':' + step + ':';
        const after = call.after && prefix + call.after;
        const common: TaskBubbleBase & BubbleEvidence = {type: 'speech_bubble', step, event, source: call.id, api: call.method,
            scope: rule.scope, conditions: conditions(call, true), ...bubble_delay_fields(call),
            ...(after && narrations[after] ? {after} : call.after ? {after_source: call.after} : {}),
            ...(call.callbacks?.length ? {callbacks: call.callbacks.map(callback => ({...callback}))} : {})};
        let bubble: AssembledBubble;
        if (rule.text) {
            if (!Number.isSafeInteger(id) || id <= 0) { tables.warn(call.id + ': unresolved dialog'); continue; }
            const text = tables.bubble(id, npc, lang);
            if (!text) continue;
            bubble = {...common, action: rule.action, npc_id: npc, dialog_id: id, ...text,
                ...(rule.action === 'create' ? {parameters: call.args.slice(2).map(bubble_parameter)} : {})};
        } else if (rule.action === 'clear_task') bubble = {...common, action: 'clear_task', scope: 'quest'};
        else bubble = {...common, action: 'clear_npc', npc_id: npc};
        const base = prefix + call.id;
        const variants = pending.get(base) ?? new Map<string, AssembledBubble>();
        variants.set(bubble_call_identity(call), bubble);
        pending.set(base, variants);
    }
    for (const [base, variants] of pending) {
        for (const [identity, bubble] of [...variants].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) {
            const key = variants.size === 1 ? base : base + ':path:' + createHash('sha256').update(identity).digest('hex').slice(0, 16);
            if (bubbles[key]) throw new Error('Bubble path identity collision: ' + key);
            bubbles[key] = bubble;
        }
    }
    return {narrations, bubbles};
}

/** Keep keys stable across translations without publishing Lua locations in keys or links. */
export function publishSubtitles({ narrations, bubbles }: ReturnType<typeof assembleSubtitles>) {
    const id = (key: string, kind: 'narration' | 'bubble') =>
        kind + '-' + createHash('sha256').update(key).digest('hex').slice(0, 20);
    const parent = (after?: string) => after ? { after: id(after, 'narration') } : {};
    const published_conditions = (conditions: TaskConditionToken[]) => conditions.map(condition =>
        typeof condition === 'string' ? condition : { ...condition, id: opaque_id('condition', ['lua', condition.id]),
            // This fallback was a prototype/instruction location, not a description of the predicate.
            subtitle: /^0(?:_\d+)*:\d+$/.test(condition.subtitle) ? '' : condition.subtitle });
    const published_narrations: Record<string, TaskNarration> = {};
    const published_bubbles: Record<string, TaskBubble> = {};
    for (const [key, { step, event, conditions, dialogs, delay, after }] of Object.entries(narrations)) {
        const target = id(key, 'narration');
        if (Object.hasOwn(published_narrations, target)) throw new Error(`Duplicate narration identity: ${key}`);
        published_narrations[target] = { type: 'narration', step, event, conditions: published_conditions(conditions), dialogs,
            ...(delay !== undefined ? {delay} : {}), ...parent(after) };
    }
    for (const [key, bubble] of Object.entries(bubbles)) {
        const target = id(key, 'bubble');
        if (Object.hasOwn(published_bubbles, target)) throw new Error(`Duplicate bubble identity: ${key}`);
        const { action, step, event, conditions, delay, delay_unknown, after } = bubble;
        const base = { type: 'speech_bubble' as const, step, event, conditions: published_conditions(conditions), ...parent(after),
            ...(delay !== undefined ? {delay} : {}), ...(delay_unknown ? {delay_unknown} : {}) };
        if (action === 'clear_task') published_bubbles[target] = { ...base, action, scope: 'quest' };
        else if (action === 'clear_npc') published_bubbles[target] = { ...base, action, scope: bubble.scope };
        else published_bubbles[target] = { ...base, action, scope: bubble.scope, dialog: bubble.dialog };
    }
    return { narrations: published_narrations, bubbles: published_bubbles };
}
