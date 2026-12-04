import { type TaskSubtitleRecord } from '@inteyvat-wiki/genshin-db';
import genshindb from './genshin';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { TaskBubble, TaskNarration } from '../types/task';
import { ConvertRaw } from './convert_raw';

type SourceNarration = TaskSubtitleRecord['narrations'][string];
type SourceBubble = TaskSubtitleRecord['bubbles'][string];

function fields(value: object, allowed: readonly string[], context: string) {
    for (const key of Object.keys(value)) if (!allowed.includes(key)) {
        throw new Error(`Unmapped task subtitle ${context} field: ${key}`);
    }
}

function conditions(values: SourceNarration['conditions']): TaskNarration['conditions'] {
    return values.map(value => {
        if (value === 'and') return 'and';
        if (typeof value !== 'object' || value.type !== 'boolean') throw new Error('Unmapped task subtitle condition');
        fields(value, ['type', 'id', 'title', 'subtitle', 'value'], 'condition');
        return {type: 'boolean', id: value.id, title: value.title, subtitle: value.subtitle, value: value.value};
    });
}

function dialog(value: SourceNarration['dialogs'][string]): TaskNarration['dialogs'][string] {
    fields(value, ['content', 'role', 'speaker', 'next_dialogs', 'duration'], 'dialog');
    return {
        content: value.content, role: ConvertRaw.get_subtitle_role(value.role),
        ...(value.speaker === undefined ? {} : {speaker: value.speaker}),
        ...(value.duration === undefined ? {} : {duration: value.duration}),
        next_dialogs: value.next_dialogs.map(next => {
            fields(next, ['dialog'], 'next dialog');
            return {dialog: next.dialog};
        }),
    };
}

function narration(value: SourceNarration, step: number, key: (value: string) => string): TaskNarration {
    fields(value, ['type', 'step', 'event', 'source', 'conditions', 'delay', 'after', 'dialogs'], 'narration');
    if (value.type !== 'narration') throw new Error('Unmapped task subtitle narration type');
    return {
        type: 'narration', step, event: ConvertRaw.get_subtitle_event(value.event), source: value.source,
        conditions: conditions(value.conditions),
        ...(value.delay === undefined ? {} : {delay: value.delay}),
        ...(value.after === undefined ? {} : {after: key(value.after)}),
        dialogs: Object.fromEntries(Object.entries(value.dialogs).map(([id, value]) => [id, dialog(value)])),
    };
}

function bubble(value: SourceBubble, step: number, key: (value: string) => string): TaskBubble {
    const common = ['type', 'step', 'event', 'source', 'api', 'scope', 'conditions', 'delay', 'delay_unknown',
        'after', 'after_source', 'callbacks', 'action'];
    const action = ConvertRaw.get_subtitle_action(value.action);
    fields(value, [...common, ...(action === 'create' || action === 'trigger'
        ? ['npc_id', 'dialog_id', 'dialog', 'dialog_speaker', 'text_sources', 'parameters']
        : action === 'clear_npc' ? ['npc_id'] : [])], 'bubble');
    if (value.type !== 'speech_bubble') throw new Error('Unmapped task subtitle bubble type');
    const result = {
        type: 'speech_bubble' as const, step, event: ConvertRaw.get_subtitle_event(value.event), source: value.source,
        api: value.api, scope: ConvertRaw.get_subtitle_scope(value.scope), conditions: conditions(value.conditions),
        ...(value.delay === undefined ? {} : {delay: value.delay}),
        ...(value.delay_unknown === undefined ? {} : {delay_unknown: value.delay_unknown}),
        ...(value.after === undefined ? {} : {after: key(value.after)}),
        ...(value.after_source === undefined ? {} : {after_source: value.after_source}),
        ...(value.callbacks === undefined ? {} : {callbacks: value.callbacks.map(callback => {
            fields(callback, ['source', 'method', 'argument', 'kind'], 'callback');
            return {source: callback.source, method: callback.method, argument: callback.argument,
                ...(callback.kind === undefined ? {} : {kind: ConvertRaw.get_subtitle_callback_kind(callback.kind)})};
        })}),
    };
    if (value.action === 'clear_task') {
        if (result.scope !== 'quest') throw new Error('Task subtitle clear_task requires quest scope');
        return {...result, action: 'clear_task', scope: 'quest'};
    }
    if (value.action === 'clear_npc') return {...result, action: 'clear_npc', npc_id: value.npc_id};
    return {
        ...result, action: value.action, npc_id: value.npc_id, dialog_id: value.dialog_id, dialog: dialog(value.dialog),
        ...(value.dialog_speaker === undefined ? {} : {dialog_speaker: (() => {
            fields(value.dialog_speaker, ['id', 'type'], 'speaker');
            return {type: value.dialog_speaker.type, ...(value.dialog_speaker.id === undefined ? {} : {id: value.dialog_speaker.id})};
        })()}),
        text_sources: [...value.text_sources],
        ...(value.parameters === undefined ? {} : {parameters: value.parameters.map(parameter => {
            if (parameter === null || typeof parameter !== 'object') return parameter;
            if ('reference' in parameter) { fields(parameter, ['reference'], 'parameter'); return {reference: parameter.reference}; }
            fields(parameter, ['unknown'], 'parameter');
            if (parameter.unknown !== true) throw new Error('Unmapped task subtitle parameter');
            return {unknown: true as const};
        })}),
    };
}

const cache = new Map<Lang, Map<number, TaskSubtitleRecord>>();
function records(lang: Lang) {
    if (!cache.has(lang)) {
        const language = lang === 'zh_hans' ? genshindb.Language.ChineseSimplified
            : lang === 'en' ? genshindb.Language.English : undefined;
        if (!language) throw new Error(`Task subtitle language not configured: ${lang}`);
        const values = genshindb.tasksubtitles('names', { resultLanguage: language, queryLanguages: [language],
            matchCategories: true, verboseCategories: true, matchNames: false, matchAltNames: false }) as TaskSubtitleRecord[] | undefined;
        if (!Array.isArray(values) || !values.length) {
            throw new Error('Missing genshin-db task subtitles. Run GenshinData-scripts export:subtitles and genshin-db makeIndex first.');
        }
        cache.set(lang, new Map(values.map(value => [value.id, value])));
    }
    return cache.get(lang)!;
}

export function get_task_subtitles(quest: number, steps: Map<number, number>, lang: Lang): {
    narrations: Record<string, TaskNarration>; bubbles: Record<string, TaskBubble>;
} {
    const source = records(lang).get(quest);
    if (!source) return { narrations: {}, bubbles: {} };
    const key = (value: string) => value.replace(/^([^:]+):(\d+):/, (prefix, event: string, step: string) => {
        const index = steps.get(Number(step));
        return index === undefined ? prefix : `${event}:${index}:`;
    });
    function remap<T extends { step: number }, R>(values: Record<string, T>, convert: (value: T, step: number, key: (value: string) => string) => R): Record<string, R> {
        return Object.fromEntries(Object.entries(values).flatMap(([id, value]) => {
            const step = steps.get(value.step);
            if (!step) return [];
            return [[key(id), convert(value, step, key)]];
        }));
    }
    return { narrations: remap(source.narrations, narration), bubbles: remap(source.bubbles, bubble) };
}
