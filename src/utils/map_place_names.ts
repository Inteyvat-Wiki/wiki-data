import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { ExportMapScene } from './map_export_view';
import type { TaskStepReference } from '../types/task';
import { completed_step_choice, map_step_condition } from './map_step_choice';
import { map_text_lines } from './map_text';

/** Follow each target's own rule; equal translations never establish a quest relation. */
function nameRule(target: MapRecord, records: ReadonlyMap<string, MapRecord>) {
    const links = target.relations.filter(r => r.role === 'name_rule' && r.category === 'maps');
    if (links.length !== 1 || !target.name.trim()) return;
    const rule = records.get(links[0]!.id);
    if (rule?.kind !== 'label' || rule.data.action !== 'SwitchName') return;
    if (target.kind === 'map_place') {
        if ((rule.data.target_type !== undefined && rule.data.target_type !== 'Map')
            || !target.data.place_name_id || rule.data.place_name_id !== target.data.place_name_id) return;
    } else if (target.kind === 'world_area') {
        const back = rule.relations.filter(r => r.role === 'target_world_area' && r.category === 'maps');
        if (rule.data.target_type !== 'SubArea' || target.data.level !== 'LEVEL_2'
            || rule.data.sub_area_id !== target.data.area_2_id || rule.data.world_area_id !== target.data.area_id
            || back.length !== 1 || back[0]!.id !== target.id) return;
    } else return;

    const condition = rule.data.condition as { type?: unknown; parameters?: unknown } | undefined;
    const params = condition?.parameters;
    const quests = rule.relations.filter(r => r.role === 'condition_quest' && r.category === 'quest_step');
    // Only this single-step rule shape has been audited. In particular, "2"
    // is an opaque PlaceName operand, not a finished/ongoing TaskStepCondition.
    if (condition?.type !== 'Quest' || !Array.isArray(params) || params.length !== 2
        || params[1] !== '2' || typeof params[0] !== 'string' || !/^[1-9]\d*$/.test(params[0])
        || quests.length !== 1 || quests[0]!.id !== params[0]) return;

    const texts = rule.texts.filter(t => t.role === 'replacement_name');
    const text = texts[0];
    if (texts.length !== 1 || !text?.hash || !rule.source.hashes.includes(text.hash) || !text.text.trim()) return;
    const replacement = map_text_lines(text.text);
    const original = map_text_lines(target.name);
    if (replacement !== original) return { id:rule.id, replacement, stepId: Number(params[0]) };
}

export function add_map_place_name_conditions(scene: ExportMapScene, records: ReadonlyMap<string, MapRecord>, references: ReadonlyMap<number, TaskStepReference>) {
    const targetsByRule = new Map<string, string[]>();
    for (const target of [...scene.markers.filter(m => m.kind === 'label'), ...(scene.areas || [])]) {
        const source = records.get(target.id), rule = source && nameRule(source, records);
        if (!rule || !references.has(rule.stepId)) continue;
        const step = map_step_condition(rule.stepId, 'finished', references);
        const key = completed_step_choice(scene, step);
        // Only the transition on completion is inferred; both names and the step identity are sourced.
        target.labelVariants = [{ label:rule.replacement, completionEvidence:'inferred', condition:{ op:'selected', key, values:['fulfilled'] } }];
        const ids = targetsByRule.get(rule.id) || [];
        ids.push(target.id); targetsByRule.set(rule.id, ids);
    }
    return targetsByRule;
}
