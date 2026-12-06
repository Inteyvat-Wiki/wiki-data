import type { TaskStepCondition, TaskStepReference } from '../types/task';
import { message, type ExportMapScene, type MapExport } from '@inteyvat-wiki/wiki-contracts/export';
import { map_condition_text, visible_map_text } from './map_display_text';

const step_title = (id: number, ref?: TaskStepReference) => visible_map_text(ref?.title || '') || message('map.condition.quest_step', { id });

export function map_step_condition(id: number, state: 'finished' | 'failed', references: ReadonlyMap<number, TaskStepReference>): MapExport<TaskStepCondition> {
    if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid map quest step');
    const ref = references.get(id);
    return { id: `map-task-step-${id}`, type: 'step', task: ref?.task || null, step: ref?.step ?? id, state,
        title: map_condition_text(step_title(id, ref)), subtitle: map_condition_text(visible_map_text(ref?.subtitle || '')) };
}

/** Floors and place names driven by the same Wiki task step share one control. */
export function completed_step_choice(scene: ExportMapScene, id: number, references: ReadonlyMap<number, TaskStepReference>) {
    const ref = references.get(id);
    if (!ref?.task) return;
    const condition = map_step_condition(id, 'finished', references);
    const key = `task-${condition.task}-step-${condition.step}`;
    if (!scene.states.some(choice => choice.id === key)) scene.states.push({ id: key, label: step_title(id, ref), evidence: 'source',
        options: [{ id: 'fulfilled', label: message('map.state.completed') }, { id: 'unfulfilled', label: message('map.state.not_completed') }], taskCondition: condition });
    return { key, condition };
}
