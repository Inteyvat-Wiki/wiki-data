import type { TaskStepCondition, TaskStepReference } from '../types/task';
import type { ExportMapScene, MapExport } from './map_export_view';
import { map_condition_text } from './map_display_text';
import { message } from './export_message';

export function map_step_condition(id: number, state: 'finished' | 'failed', references: ReadonlyMap<number, TaskStepReference>): MapExport<TaskStepCondition> {
    if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid map quest step');
    const ref = references.get(id);
    return { id: `map-task-step-${id}`, type: 'step', task: ref?.task || null, step: ref?.step ?? id, state,
        title: map_condition_text(ref?.title || message('map.condition.quest_step', { id })), subtitle: map_condition_text(ref?.subtitle || '') };
}

/** Floors and place names driven by the same Wiki task step share one control. */
export function completed_step_choice(scene: ExportMapScene, condition: MapExport<TaskStepCondition>): string {
    if (!condition.task || condition.state !== 'finished') throw new Error('Expected a bound completed map step');
    const key = `task-${condition.task}-step-${condition.step}`;
    if (!scene.states.some(choice => choice.id === key)) scene.states.push({ id: key, label: condition.title, evidence: 'source',
        options: [{ id: 'fulfilled', label: message('map.state.completed') }, { id: 'unfulfilled', label: message('map.state.not_completed') }], taskCondition: condition });
    return key;
}
