import { get_key_map, map_ids, get_source_dialog, get_talk_dialogs, talk_begin_way } from '~/utils/dialogue';
import type { SourceDialog } from '~/utils/dialogue';
import { create_page, export_category } from '~/utils/page';
import { catalogue_periods, newest_period_first } from '~/utils/catalogue_periods';
import { coordinate_location } from '~/utils/map_page_locations';

import { TaskData } from "~/utils/data";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { get_source_conditions, get_task_conditions, get_step_event_conditions } from "~/utils/task_condition";
import { get_published_task_subtitles, release_subtitle_locale } from "~/utils/task_subtitles";
import { opaque_id } from "~/utils/opaque_id";
import { get_task_item_operation } from "~/utils/task_item";
import task_index from "~/data/tasks";
import { task_reference_ids, validate_task_sources } from '~/utils/source_alias';
import { message, type ContentExport, type ExportDocument, type TaskWire } from '@inteyvat-wiki/wiki-contracts/export';
import type { TaskItemOperation, TaskStep, TaskTalk, TaskTriggerPoint, TaskFinishConditionToken, TaskType } from '@inteyvat-wiki/wiki-contracts/task';
import type { TaskItemOperation as SourceTaskItemOperation } from '@inteyvat-wiki/genshin-db';
import type { SourceTaskCondition, SourceTaskConditions, TaskStepReference } from '~/types/task';

type TaskEntry = {
    id: string,
    type: TaskType,
    source: string,
};

// ---- 原始数据（genshin-db）中间结构 ----

type SourceTaskStep = {
    operations: TaskWire<TaskItemOperation>[],
    id: number,
    hidden: boolean,
    description: string,
    talks: number[],
    finish_conditions: SourceTaskCondition[],
    fail_conditions: SourceTaskCondition[],
};

type SourceTaskTalk = {
    id: number,
    priority: number,
    begin_way: TaskWire<TaskTalk>['begin_way'],
    next_talks: number[],
    trigger_ids: string[],
    perform_cfg?: string,
    conditions: SourceTaskConditions,
    objects: string[],
    trigger_points: TaskTriggerPoint[],
    dialogs: SourceDialog[],
};

type SourceTask = {
    operations: TaskWire<TaskItemOperation>[],
    quest_id: number,
    hidden: boolean,
    name: string | null,
    description: string | null,
    unlock_description: string | null,
    chapter: string | null,
    previous_tasks: number[],
    suggested_tasks: number[],
    steps: SourceTaskStep[],
    talks: SourceTaskTalk[],
};

const entries_by_type = Object.entries(task_index).map(([type, tasks]) =>
    Object.entries(tasks).map(([id, source]) => ({ id, type: type as TaskType, source })));
const entries = entries_by_type.flat();
validate_task_sources(entries);
const task_types = new Map(entries.map(({ id, type }) => [id, type]));
const source_names = [...new Set(entries.map(entry => entry.source))];
const task_cache = new Map<Lang, Map<string, SourceTask>>();
const quest_item_tasks_cache = new Map<Lang, Map<number, Set<string>>>();
let task_id_map: Map<number, string> | undefined;

export function get_task_period(id: string): string | undefined {
    const type = task_types.get(id);
    return type === undefined ? undefined : catalogue_periods('tasks', type).get(id);
}

function get_item_operations(operations: SourceTaskItemOperation[] = [], lang: Lang): TaskWire<TaskItemOperation>[] {
    return operations.map(operation => get_task_item_operation({
        type: 'item',
        action: operation.action,
        items: operation.items.map(({ id, count }) => ({ id, count })),
        ...(operation.choices?.length ? { choices: operation.choices.map(({ id }) => ({ id })) } : {}),
        ...(operation.count === undefined ? {} : { count: operation.count }),
        ...(operation.givingId === undefined ? {} : { giving_id: operation.givingId }),
        ...(operation.remove === undefined ? {} : { remove: operation.remove }),
    }, lang));
}

// 任务/步骤的 showType 决定是否对外展示；无法判断的返回 undefined（表示丢弃该任务）
function get_hidden(show_type: unknown): boolean | undefined {
    if (show_type === 'QUEST_SHOW') return false;
    if (show_type === 'QUEST_HIDDEN') return true;
    return undefined;
}


// 步骤直接关联的对话：取自 finishConditions 里的 QUEST_CONTENT_COMPLETE_TALK 条件
function get_step_talks(step: any): number[] {
    return [...new Set<number>((step.finishConditions || [])
        .filter((condition: any) => condition.type === 'QUEST_CONTENT_COMPLETE_TALK')
        .map((condition: any) => condition.talkId)
        .filter((id: unknown): id is number => typeof id === 'number'))];
}

function get_source_talk(talk: any): SourceTaskTalk {
    // 触发点位：仅保留场景 id 与三维坐标均合法的条目
    const trigger_ids: string[] = (talk.trigger?.objectIds || []).map((id: number) => opaque_id('trigger', ['npc', id]));
    const trigger_points: TaskTriggerPoint[] = (talk.trigger?.points || []).flatMap((point: any) => {
        if (typeof point.sceneId !== 'number' || !Array.isArray(point.position) || point.position.length !== 3) {
            return [];
        }
        if (!point.position.every(Number.isFinite)) return [];
        const position: [number, number, number] = [point.position[0], point.position[1], point.position[2]];
        trigger_ids.push(opaque_id('trigger', ['point', point.sceneId, typeof point.pointId === 'number' ? point.pointId : position]));

        return [{
            scene_id: point.sceneId,
            ...coordinate_location(point.sceneId, position[0], position[2]),
            position,
        }];
    });

    return {
        id: talk.id,
        priority: talk.priority ?? 0,
        begin_way: talk_begin_way(talk.beginWay, talk.id),
        next_talks: talk.nextTalks || [],
        trigger_ids,
        ...(talk.performCfg ? { perform_cfg: talk.performCfg } : {}),
        conditions: get_source_conditions(talk.beginConditions),
        objects: talk.trigger?.objectNames || [],
        trigger_points,
        dialogs: talk.dialogs.map(get_source_dialog),
    };
}

function ordered_steps(data: ReturnType<typeof TaskData.get_task>) {
    // Stable sort: equal order retains the source array order.
    return [...data.steps].sort((a, b) => a.order - b.order);
}

function reference_step(step: ReturnType<typeof TaskData.get_task>['steps'][number]): ReferenceStep {
    return { id: step.id, description: step.description, hidden: get_hidden(step.listShowType) === true };
}

function get_source_task(source: string, lang: Lang): SourceTask | undefined {
    const data = TaskData.get_task(source, lang);
    const hidden = get_hidden(data.showType);
    if (hidden === undefined) return undefined;

    if (typeof data.name === 'string' && data.name.includes('$UNRELEASED')) {
        console.warn(`[task] $UNRELEASED title: ${source} (${data.id}) ${data.name}`);
    }

    const steps = ordered_steps(data).map(step => ({
        ...reference_step(step),
        operations: get_item_operations(step.itemOperations, lang),
        talks: get_step_talks(step),
        finish_conditions: get_source_conditions({ conditions: step.finishConditions }).conditions,
        fail_conditions: get_source_conditions({ conditions: step.failConditions }).conditions,
    }));

    return {
        operations: get_item_operations(data.itemOperations, lang),
        quest_id: data.id,
        hidden,
        name: hidden ? null : data.name,
        description: hidden ? null : data.description,
        unlock_description: hidden ? null : data.unlockDescription,
        chapter: data.chapter || null,
        previous_tasks: data.prevMainQuestList || [],
        suggested_tasks: data.suggestTrackMainQuestList || [],
        steps,
        talks: data.talks.map(get_source_talk),
    };
}

function get_source_tasks(lang: Lang): Map<string, SourceTask> {
    const cached = task_cache.get(lang);
    if (cached) return cached;

    const tasks = new Map<string, SourceTask>();
    for (const source of source_names) {
        const task = get_source_task(source, lang);
        if (task) tasks.set(source, task);
    }
    task_cache.set(lang, tasks);
    return tasks;
}

// 原始 quest_id -> 任务文件名，供前置/后续任务与章节引用
export function get_task_id_map(): Map<number, string> {
    if (task_id_map) return task_id_map;

    const tasks = get_source_tasks('zh_hans');
    task_id_map = task_reference_ids(entries.filter(entry => tasks.has(entry.source)));
    return task_id_map;
}

export function get_task_ids(): string[] {
    const source_tasks = get_source_tasks('zh_hans');
    return entries
        .filter(entry => source_tasks.has(entry.source))
        .map(entry => entry.id);
}

// step 条件的引用信息：任务名 + 步骤描述，生成条件的 title/subtitle
type ReferenceStep = Pick<SourceTaskStep, 'id' | 'hidden' | 'description'>;
type ReferenceTask = Pick<SourceTask, 'hidden' | 'name'> & { steps: ReferenceStep[] };
function get_step_reference(task_id: string, task: ReferenceTask, step: ReferenceStep, key: number, omitHiddenText = false): TaskStepReference {
    return {
        task: task_id,
        step: key,
        title: (!task.hidden && task.name) || (omitHiddenText ? '' : task_id || message('task_condition.task')),
        subtitle: (step.hidden && omitHiddenText ? '' : step.description) || (omitHiddenText ? '' : String(key)),
    };
}

function get_step_references(read: (source: string) => ReferenceTask | undefined, omitHiddenText = false): Map<number, TaskStepReference> {
    const references = new Map<number, TaskStepReference>();
    for (const entry of entries) {
        const task = read(entry.source);
        if (!task) continue;
        task.steps.forEach((step, index) => {
            references.set(step.id, get_step_reference(entry.id, task, step, index + 1, omitHiddenText));
        });
    }
    return references;
}

function get_step_end_conditions(
    step: SourceTaskStep,
    event: 'finish' | 'fail',
    talk_keys: Map<number, number>,
    references: Map<number, TaskStepReference>,
    own_references: Map<number, TaskStepReference>,
    lang: Lang,
): TaskWire<TaskFinishConditionToken>[] {
    return step[`${event}_conditions`].flatMap((condition, index): TaskWire<TaskFinishConditionToken>[] => {
        const talk = condition.talk_id === undefined ? undefined : talk_keys.get(condition.talk_id);
        const tokens: TaskWire<TaskFinishConditionToken>[] = talk === undefined
            ? get_step_event_conditions(condition, event, step.id, references, own_references, lang)
            : [{ type: 'talk', talk }];
        return [...tokens, ...(index > 0 ? ['or' as const] : [])];
    });
}

function get_steps(
    steps: SourceTaskStep[],
    talk_keys: Map<number, number>,
    references: Map<number, TaskStepReference>,
    own_references: Map<number, TaskStepReference>,
    lang: Lang,
): Record<string, TaskWire<TaskStep>> {
    return Object.fromEntries(steps.map((step, index) => [String(index + 1), {
        hidden: step.hidden,
        ...(step.operations.length ? { operations: step.operations } : {}),
        description: step.description,
        talks: map_ids(step.talks, talk_keys) as number[],
        finish_conditions: get_step_end_conditions(step, 'finish', talk_keys, references, own_references, lang),
        fail_conditions: get_step_end_conditions(step, 'fail', talk_keys, references, own_references, lang),
    }]));
}

function get_talks(
    talks: SourceTaskTalk[],
    references: Map<number, TaskStepReference>,
    own_references: Map<number, TaskStepReference>,
    lang: Lang,
): Record<string, TaskWire<TaskTalk>> {
    const talk_keys = get_key_map(talks);
    return Object.fromEntries(talks.map((talk, index) => {
        const dialog_data = get_talk_dialogs(talk, references, own_references, lang);
        return [String(index + 1), {
            priority: talk.priority,
            begin_way: talk.begin_way,
            next_talks: map_ids(talk.next_talks, talk_keys) as number[],
            trigger_ids: talk.trigger_ids,
            conditions: get_task_conditions(talk.conditions, references, own_references, lang, talk.id),
            objects: talk.objects,
            trigger_points: talk.trigger_points,
            dialogs: dialog_data.dialogs,
            ...(dialog_data.operations ? { operations: dialog_data.operations } : {}),
            ...(dialog_data.initial_dialogs ? { initial_dialogs: dialog_data.initial_dialogs } : {}),
        }];
    }));
}

function get_task(
    entry: TaskEntry,
    source: SourceTask,
    references: Map<number, TaskStepReference>,
    lang: Lang,
): ExportDocument<'task'> {
    const talk_keys = get_key_map(source.talks);
    // 本任务自己的 step 引用：条件中引用的步骤优先解析为内部步骤
    const own_references = new Map<number, TaskStepReference>();
    source.steps.forEach((step, index) => {
        own_references.set(step.id, get_step_reference(entry.id, source, step, index + 1));
    });

    return {
        name: source.name,
        ...(source.operations.length ? { operations: source.operations } : {}),
        description: source.description,
        unlock_description: source.unlock_description,
        chapter: source.chapter,
        previous_tasks: map_ids(source.previous_tasks, get_task_id_map()) as string[],
        suggested_tasks: map_ids(source.suggested_tasks, get_task_id_map()) as string[],
        steps: get_steps(source.steps, talk_keys, references, own_references, lang),
        talks: get_talks(source.talks, references, own_references, lang),
        ...get_published_task_subtitles(source.quest_id, get_key_map(source.steps), lang),
    };
}

export function get_task_export(lang: Lang): ContentExport<'task'> {
    const source_tasks = get_source_tasks(lang);
    const references = get_step_references(source => source_tasks.get(source));
    const available_entries = entries.filter(entry => source_tasks.has(entry.source));

    const files = available_entries.map(entry => ({
        id: entry.id,
        data: get_task(entry, source_tasks.get(entry.source)!, references, lang),
    }));
    const related_tasks = new Map<number, Set<string>>();
    for (const { id, data: task } of files) {
        if (!task.name) continue;
        const operations = [
            ...(task.operations || []),
            ...Object.values(task.steps).flatMap(step => step.operations || []),
            ...Object.values(task.talks).flatMap(talk => [
                ...(talk.operations || []),
                ...Object.values(talk.dialogs).flatMap(dialog => dialog.operations || []),
            ]),
        ];
        for (const operation of operations) {
            if (operation.type !== 'item') continue;
            for (const item of [...operation.items, ...(operation.choices || [])]) {
                let names = related_tasks.get(item.id);
                if (!names) related_tasks.set(item.id, names = new Set());
                names.add(id);
            }
        }
    }
    quest_item_tasks_cache.set(lang, related_tasks);

    return {
        files,
        list: entries_by_type.flatMap(group => newest_period_first(
            group.filter(entry => source_tasks.has(entry.source)), entry => get_task_period(entry.id),
        )).map(entry => {
            const task = source_tasks.get(entry.source)!;
            return create_page({
                id: entry.id,
                name: task.name || '',
                hidden: !task.name,
                description: task.description,
                chapter: task.chapter,
                type: entry.type,
            });
        }),
    };
}

export function get_quest_item_tasks(id: number, lang: Lang): string[] {
    if (!quest_item_tasks_cache.has(lang)) get_task_export(lang);
    return [...(quest_item_tasks_cache.get(lang)!.get(id) || [])];
}

export function gen_task(lang: Lang, path: string) {
    const { files, list } = get_task_export(lang);
    export_category<'task'>(path, list, files);
}

/** Once the locale's dependent categories are written, discard large localized task data. */
export function release_task_locale(lang: Lang) {
    task_cache.delete(lang);
    quest_item_tasks_cache.delete(lang);
    release_subtitle_locale(lang);
}

export function get_task_step_references(lang: Lang, options: { omitHiddenText?: boolean } = {}): Map<number, TaskStepReference> {
    const cached = task_cache.get(lang);
    // Cold reference-only queries do not need to convert dialogues or item operations.
    return get_step_references(source => {
        if (cached) return cached.get(source);
        const data = TaskData.get_task(source, lang);
        const hidden = get_hidden(data.showType);
        if (hidden === undefined) return;
        return { hidden, name: data.name, steps: ordered_steps(data).map(reference_step) };
    }, options.omitHiddenText);
}
