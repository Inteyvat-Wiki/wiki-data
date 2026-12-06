import type { Npc, Task } from '@inteyvat-wiki/genshin-db';
import type { TaskStepReference } from '../../src/types/task';
import { get_task_step_references } from '../../src/task';
import { get_source_conditions, get_step_event_conditions, get_task_conditions, source_task_condition } from '../../src/utils/task_condition';
import { get_dialogue_interaction } from '../../src/utils/dialogue';
import { archive_dialogue_conditions, convert_archive_talk } from '../../src/utils/archive';
import { ConvertRaw } from '../../src/utils/convert_raw';
import { ArchiveData } from '../../src/utils/data';

// Run the same expression, interaction and archive converters as publication,
// without generating pages, resolving item artwork, or writing formal data.
export function check_task_conversion(tasks: Task[], npcs: Npc[]): number {
    const lang = 'en', refs = get_task_step_references(lang), empty = new Map<number, TaskStepReference>();
    const counts = { events: 0, startGroups: 0, interactionUses: 0, interactionGroups: 0, serenitea: 0, tcg: 0 };
    const untyped = new Map<string, string>();
    const errors = new Map<string, { count: number; first: string }>();
    function check(where: string, run: () => unknown) {
        try { run(); } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            const row = errors.get(message) || { count: 0, first: where };
            row.count++; errors.set(message, row);
        }
    }
    function interaction(where: string, cfg: string | undefined, dialogs: { id: number }[],
        global: Map<number, TaskStepReference>, own: Map<number, TaskStepReference>) {
        if (!cfg) return;
        counts.interactionUses++;
        check(where + ' / ' + cfg, () => get_dialogue_interaction(cfg, dialogs.map(d => d.id), group => {
            counts.interactionGroups++;
            for (const c of group.conditions) if (c.untyped_jump)
                untyped.set(JSON.stringify(c.untyped_jump), where + ' / ' + cfg + ' ' + JSON.stringify(c.params));
            try { return get_task_conditions(group, global, own, lang); }
            catch (error) { throw new Error(`${error instanceof Error ? error.message : error}; input=${JSON.stringify(group)}`); }
        }));
    }
    function start(where: string, data: Npc['talks'][number]['beginConditions'], own: Map<number, TaskStepReference>, talk: number) {
        counts.startGroups++;
        check(where + ' begin ' + JSON.stringify(data), () => get_task_conditions(get_source_conditions(data), refs, own, lang, talk));
    }
    for (const task of tasks) {
        const own = new Map([...task.steps].sort((a,b) => a.order-b.order).map((s,i) =>
            [s.id, { task: task.alias, step: i+1, title: task.name, subtitle: s.description }] as const));
        for (const s of task.steps) for (const [field, event] of [['finishConditions','finish'],['failConditions','fail']] as const)
            for (const c of s[field]) {
                counts.events++;
                check(`task ${task.alias} step ${s.id} ${event} ${JSON.stringify(c)}`, () =>
                    get_step_event_conditions(source_task_condition(c), event, s.id, refs, own, lang));
            }
        for (const talk of task.talks) {
            const where = `task ${task.alias} talk ${talk.id}`;
            start(where, talk.beginConditions, own, talk.id);
            const cfg = 'performCfg' in talk ? talk.performCfg : undefined;
            if (cfg !== undefined && typeof cfg !== 'string') check(where, () => { throw Error('Invalid performCfg: ' + JSON.stringify(cfg)); });
            else interaction(where, cfg, talk.dialogs, refs, own);
        }
    }
    for (const npc of npcs) for (const talk of npc.talks) {
        const where = `npc ${npc.id} talk ${talk.id}`;
        start(where, talk.beginConditions, empty, talk.id);
        interaction(where, talk.performCfg, talk.dialogs, refs, empty);
    }
    for (const category of ['serenitea','tcg'] as const) for (const item of ArchiveData.get_records(category, lang))
        for (const talk of Object.values(item.talks)) {
            counts[category]++;
            const where = `${category} ${item.id} talk ${talk.source_id}`, src = talk.source_dialogue;
            if (!src) check(where, () => ConvertRaw.convert_dialogue_keys(convert_archive_talk(talk, lang)));
            else {
                check(where + ' ' + JSON.stringify(src.conditions), () => archive_dialogue_conditions(src, lang, talk.source_id));
                interaction(where, src.perform_cfg, src.dialogs, empty, empty);
            }
        }
    if (Object.values(counts).some(count => count === 0))
        throw new Error('No coverage for a required conversion path: ' + JSON.stringify(counts));
    console.log('Actual condition conversion:', counts);
    for (const [key, source] of untyped) console.warn('Interaction predicate has no source type (manual condition):', key, source);
    for (const [message, row] of errors) console.error(`${row.first}: ${message} (${row.count} failure(s))`);
    return [...errors.values()].reduce((n,row) => n + row.count, 0);
}
