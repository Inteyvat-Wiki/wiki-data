import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { MapMaskConditions } from '@inteyvat-wiki/wiki-contracts/map';
import type { TaskStepCondition, TaskStepReference } from '../types/task';
import { message, type MapExport, type ExportMapScene as MapScene } from '@inteyvat-wiki/wiki-contracts/export';
import { completed_step_choice, map_step_condition } from './map_step_choice';
import { map_id } from './map_catalogue';
import { map_layer_write } from './map_state_replay';

/** Convert exact upstream layer relations and normalized writes, never asset-name guesses. */
export function add_map_layer_conditions(scene: MapScene, records: MapRecord[], sources: ReadonlyMap<string, MapRecord>,
    _lang: LocaleCode, references: ReadonlyMap<number, TaskStepReference>) {
    const byId = new Map(records.map(record => [record.id, record]));
    const names = new Map<string, MapExport<TaskStepCondition>>();
    for (const floor of scene.layers) {
        const source = byId.get(floor.id), change = source?.data.name_condition as { type?: string; parameters?: number[] } | undefined;
        if (!source?.data.alternate_name || source.data.alternate_name === source.name
            || change?.type !== 'MAP_FLOOR_NAME_CHANGE_QUEST' || change.parameters?.length !== 1) continue;
        const choice = completed_step_choice(scene, change.parameters[0]!, references);
        if (!choice) continue; // Keep the original name until an exported task step is known.
        const { key, condition } = choice;
        floor.labelVariants = [{ label: String(source.data.alternate_name), condition: [{ type: 'selected', key, values: ['fulfilled'] }] }];
        names.set(floor.id, condition);
    }
    const writes = new Map<string, MapRecord[]>();
    for (const event of records) {
        if (event.kind !== 'quest_event' || event.data.action !== 'QUEST_EXEC_SET_MAP_LAYER_UNLOCK_STATE') continue;
        // Validate upstream interpretation even if this event has no exported image.
        map_layer_write(event);
        for (const relation of event.relations.filter(r => r.role === 'target' && r.category === 'maps')) {
            const list = writes.get(relation.id) || []; list.push(event); writes.set(relation.id, list);
        }
    }
    const groups = new Map<string, MapExport<MapMaskConditions>>();
    for (const overlay of scene.overlays) {
        if (overlay.kind !== 'layer' || !overlay.layerId) continue;
        const source = sources.get(overlay.id), layers = source?.relations.filter(r => r.role === 'layer' && r.category === 'maps') || [];
        if (layers.length !== 1 || scene.maskConditions?.some(group => group.overlayIds.includes(overlay.id))) continue;
        const layerId = layers[0]!.id, events = writes.get(layerId) || [], name = names.get(overlay.layerId);
        if (!events.length && !name) continue;
        if (byId.get(layerId)?.kind !== 'layer') throw new Error(`Missing source layer ${layerId}`);
        const id = `mask-${layerId}`;
        let group = groups.get(id);
        if (!group) {
            const floor = scene.layers.find(floor => floor.id === overlay.layerId)!;
            group = { id, label: floor.label, overlayIds: [], previewKey: `preview-${id}`, rules: [],
                issues: events.length ? [message('map.issues.unknown_layer_initial')] : [],
                ...(events.length ? { replay: { initialVisible: null, visibleOption: 'visible', evidence: 'inferred' as const } } : {}) };
            for (const event of events) {
                const phase = event.data.phase;
                if (phase !== 'finish' && phase !== 'fail') throw new Error(`Unsupported layer write phase: ${phase}`);
                const condition = map_step_condition(Number(event.data.quest_id), phase === 'finish' ? 'finished' : 'failed', references);
                const write = map_layer_write(event);
                if (!write || !condition.task) delete group.replay;
                group.rules.push({ id: event.id, kind: 'event', label: phase === 'finish' ? message('map.event.step_completes') : message('map.event.step_fails'),
                    when: [condition], effect: write ? write.visible ? message('map.effect.unlock_layer') : message('map.effect.lock_layer') : '',
                    recordId: map_id(event.id), ...(write && condition.task ? { write: { visible: write.visible, order: write.order } } : {}) });
            }
            if (name) group.rules.push({ id: `name-${floor.id}`, kind: 'requirement', label: message('map.layer.floor_name'), when: [name], effect: '' });
            if (events.length && !group.replay) {
                for (const rule of group.rules) delete rule.write;
                group.issues.push(message('map.issues.unbound_layer_write'));
            }
            groups.set(id, group);
            scene.states.push({ id: group.previewKey, label: group.label, evidence: 'preview', options: [
                { id: 'hidden', label: message('map.state.hidden') }, { id: 'visible', label: message('map.state.visible') }] });
        }
        group.overlayIds.push(overlay.id);
        if (group.replay) overlay.condition = [{ type: 'selected', key: group.previewKey, values: ['visible'] }];
    }
    if (groups.size) scene.maskConditions = [...scene.maskConditions || [], ...groups.values()];
}
