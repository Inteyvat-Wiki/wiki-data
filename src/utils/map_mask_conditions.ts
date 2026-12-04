import type { MapRecord } from '@inteyvat-wiki/genshin-db';
import type { MapMaskConditions, MapMaskRule, MapOverlay } from '@inteyvat-wiki/wiki-contracts/map';
import type { TaskCondition, TaskStepReference } from '../types/task';
import type { MapExport, ExportMapScene as MapScene, MapText } from './map_export_view';
import { message } from './export_message';
import { map_condition_text, unique_map_text } from './map_display_text';
import { map_id } from './map_catalogue';
import { map_initial_state, map_state_write, map_level_state, map_level_write } from './map_state_replay';
import { map_mask_controllers } from './map_atlas_layouts';

type Locale = 'zh_hans' | 'en';
// A record's generic name can be a developer comment or an asset filename.
// Only an explicitly named TextMap entry is eligible as original display text.
function original_name(record?: MapRecord): string {
    const names = [...new Set(record?.texts.filter(entry => entry.role === 'name' && entry.hash
        && record.source.hashes.includes(entry.hash) && entry.text).map(entry => entry.text) || [])];
    return names.length === 1 ? display_text(names[0]!) : '';
}
function display_text(value: string): string;
function display_text(value: MapText): MapText;
function display_text(value: MapText): MapText {
    if (typeof value !== 'string') return value;
    // Explicit internal-text markers are not player-facing names, even in TextMap.
    return /\$HIDDEN|^\s*[（(\[]test[）)\]]/i.test(value) ? '' : value;
}
/** Pure conversion of already-associated upstream records. Manual plot descriptions are not inputs. */
export function add_map_mask_conditions(scene: MapScene, records: MapRecord[], sources: ReadonlyMap<string, MapRecord>, _lang: Locale,
    references: ReadonlyMap<number, TaskStepReference> = new Map()) {
    const byId = new Map(records.map(record => [record.id, record]));
    const integer = (value: unknown, context: string): number => {
        if (typeof value !== 'number' && (typeof value !== 'string' || !/^-?\d+$/.test(value))) throw new Error(`Invalid ${context}`);
        const number = Number(value); if (!Number.isSafeInteger(number)) throw new Error(`Invalid ${context}`); return number;
    };
    // Combine only native names or source IDs. Message refs are never list items or parameters.
    const areaNameOrId = (area: MapRecord) => original_name(area) || integer(area.data.area_id, 'mask area id');
    const tagNameOrId = (tag: MapRecord) => original_name(tag) || integer(tag.data.tag_id, 'mask level state id');
    const stepCondition = (id: number, state: 'finished' | 'failed'): MapExport<TaskCondition> => {
        const ref = references.get(id);
        return { id: `map-task-step-${id}`, type: 'step', task: ref?.task || null, step: ref?.step ?? id, state,
            title: map_condition_text(display_text(ref?.title || '') || message('map.condition.quest_step', { id })), subtitle: map_condition_text(display_text(ref?.subtitle || '')) };
    };
    const groups = new Map<string, { group: MapExport<MapMaskConditions>; entries: Array<{ overlay: MapExport<MapOverlay>; source?: MapRecord }>; controller?: string }>();
    for (const overlay of scene.overlays) {
        const source = sources.get(overlay.id), controllers = map_mask_controllers(source);
        if (overlay.kind !== 'cover' && !controllers.length) continue;
        const controller = controllers.length === 1 ? controllers[0]!.id : undefined;
        const id = controller ? `mask-${controller}` : `mask-${overlay.id}`;
        let entry = groups.get(id);
        if (!entry) {
            const areaNames = [...new Set(source?.relations.filter(relation => relation.role === 'map_area').map(relation => {
                const area = byId.get(relation.id); if (!area || area.kind !== 'map_area') throw new Error(`Missing mask area ${relation.id}`);
                return areaNameOrId(area);
            }) || [])];
            const label = !areaNames.length ? original_name(source) || message('map.mask.placeholder', { index: groups.size + 1 })
                : areaNames.every(name => typeof name === 'string') ? areaNames.join(' / ')
                : areaNames.length === 1 && typeof areaNames[0] === 'number' ? message('map.mask.area_placeholder', { id: areaNames[0] })
                : message('map.mask.areas', { areas: areaNames.join(' / ') });
            entry = { group: { id, label, overlayIds: [], previewKey: `preview-${id}`, rules: [], issues: [] }, entries: [], controller };
            groups.set(id,entry);
        }
        entry.group.overlayIds.push(overlay.id); entry.entries.push({overlay,source});
    }
    for (const {group,entries,controller} of groups.values()) {
        const areaIds = new Set<string>(), tagIds = new Set<string>(), variants = new Map<number,string[]>();
        const add = (rule: MapExport<MapMaskRule>) => { if (!group.rules.some(existing => existing.id === rule.id)) group.rules.push(rule); };
        for (const {overlay,source} of entries) {
            if (!source) continue;
            for (const relation of source.relations) {
                if (relation.role === 'map_area') areaIds.add(relation.id);
                if (relation.role === 'level_tag' || relation.role === 'level_tag_context') tagIds.add(relation.id);
            }
            const nativeVariants = source.data.area_variants as Array<{area_id:number;index:number}> | undefined;
            if (controller && nativeVariants?.length === 1) {
                const variant = nativeVariants[0]!, index = integer(variant.index, 'mask variant index');
                if (index < 0 || !Number.isSafeInteger(variant.area_id)) throw new Error('Invalid mask area variant');
                if (source.relations.some(relation => relation.role === 'map_area')
                    && !source.relations.some(relation => relation.role === 'map_area' && relation.id === `map-area-${variant.area_id}`)) throw new Error('Mask variant disagrees with its area relation');
                const images = variants.get(index) || []; images.push(overlay.id); variants.set(index,images);
            }
        }
        const completeVariants = variants.size > 0 && entries.every(({overlay}) => [...variants.values()].some(ids => ids.includes(overlay.id)));
        const area = areaIds.size === 1 ? byId.get([...areaIds][0]!) : undefined;
        const initial = area && map_initial_state(area);
        // Only the ordinary, single-image controller has a corroborated gate.
        // A sole nonzero index does not prove the controller's default choice.
        const consistentArea = area && entries.every(({source}) => (source?.data.area_variants as Array<{area_id:number}> | undefined)?.[0]?.area_id === area.data.area_id);
        const ordinary = initial?.direct && consistentArea && completeVariants && variants.size === 1 && variants.has(0)
            && !tagIds.size && !(Number(area?.data.scene_point_id) > 0);
        if (ordinary) group.replay = { initialVisible: initial.initialVisible, visibleOption: 'index-0', evidence: 'inferred' };
        const level = area && map_level_state(area);
        const levelReplay = level && consistentArea && completeVariants && variants.size === 1 && variants.has(0);
        if (levelReplay) group.replay = {initialVisible:level.initialVisible,visibleOption:'index-0',evidence:'inferred'};
        const preview = (index: number): Pick<MapMaskRule, 'previewOption'> => completeVariants && variants.has(index) ? {previewOption:`index-${index}`} : {};
        // A selector is a verified child-group association, not proof that its parent is enabled.
        for (const [index,ids] of variants) if (!group.replay) add({ id:`${group.id}-index-${index}`, kind:'selector',
            label:message('map.mask.image_selector'), when:[{id:`${group.id}-index`,type:'number',comparison:'equal',value:index,
                title:map_condition_text(group.label),subtitle:message('map.mask.image_index')}],
            effect:message('map.effect.select_images', { index, count: ids.length }), ...preview(index) });
        for (const areaId of areaIds) {
            const area = byId.get(areaId); if (!area || area.kind !== 'map_area') throw new Error(`Missing mask area ${areaId}`);
            if (area.data.state !== undefined) {
                const labels: Record<string,MapText> = {MistOpen:message('map.state.open'),MistClose:message('map.state.closed')};
                const label = labels[String(area.data.state)]; if (!label) throw new Error(`Unmapped mask area state: ${area.data.state}`);
                add({id:`${group.id}-${areaId}-configured`,kind:'requirement',label:message('map.mask.configured_state'),when:[],effect:label,recordId:area.id});
            }
        }
        for (const tagId of tagIds) {
            const tag = byId.get(tagId); if (!tag || tag.kind !== 'level_tag') throw new Error(`Missing mask level tag ${tagId}`);
            if (levelReplay) continue;
            const links = (tag.data.map_areas as Array<{area_id:number;index?:number}> || []).filter(area => areaIds.has(`map-area-${area.area_id}`));
            for (const link of links) {
                const tagName = tagNameOrId(tag);
                if (link.index === undefined) {
                    group.issues.push(typeof tagName === 'string'
                        ? message('map.issues.no_image_index', { name: tagName })
                        : message('map.issues.no_level_image_index', { id: tagName }));
                    continue;
                }
                const index=integer(link.index,'level-tag mask index');
                add({id:`${group.id}-${tagId}-${link.area_id}-${index}`,kind:'selector',label:message('map.mask.level_mapping'),
                    when:[{id:`map-level-state-${tag.data.tag_id}`,type:'boolean',value:true,title:map_condition_text(typeof tagName === 'string' ? tagName : message('map.mask.level_placeholder', { id: tagName })),subtitle:message('map.mask.level_active')}],
                    effect:message('map.effect.map_area_index', { area: link.area_id, index }),recordId:tag.id,...preview(index)});
            }
        }
        // Every transition in the same upstream state group affects this image,
        // including transitions that turn it off in favour of a sibling image.
        const targets = new Set([...areaIds,...tagIds,...(levelReplay ? level.members.map(id => `level-tag-${id}`) : [])]);
        for (const event of records) {
            if (event.kind !== 'quest_event' || !event.relations.some(relation => relation.role === 'target' && relation.category === 'maps' && targets.has(relation.id))) continue;
            const data = event.data, phase = data.phase;
            if (phase !== 'finish' && phase !== 'fail') throw new Error(`Unmapped mask event phase: ${phase}`);
            const step = integer(data.quest_id,'mask quest step');
            let effect: MapText;
            if (data.action === 'QUEST_EXEC_CHANGE_MAP_AREA_STATE') {
                const state = integer(data.state,'mask state action');
                const areas=event.relations.filter(relation=>relation.role==='target'&&areaIds.has(relation.id));
                const names = areas.map(relation => areaNameOrId(byId.get(relation.id)!));
                effect = !names.length ? '' : names.length === 1 && typeof names[0] === 'number'
                    ? message('map.effect.set_unnamed_area', { id: names[0], state })
                    : names.every(name => typeof name === 'string')
                        ? message('map.effect.set_area', { areas: names.join(' / '), state })
                        : message('map.effect.set_areas', { areas: names.join(' / '), state });
            } else if (data.action === 'QUEST_EXEC_CHANGE_SCENE_LEVEL_TAG') {
                const names = event.relations.filter(r => r.role === 'target' && targets.has(r.id)).map(r => tagNameOrId(byId.get(r.id)!));
                effect = names.length === 1 && typeof names[0] === 'number'
                    ? message('map.effect.change_unnamed_level', { id: names[0] })
                    : names.every(name => typeof name === 'string')
                        ? message('map.effect.change_level', { levels: names.join(' / ') })
                        : message('map.effect.change_levels', { levels: names.join(' / ') });
            } else throw new Error(`Unmapped mask state-changing action: ${data.action}`);
            const condition = stepCondition(step,phase==='finish'?'finished':'failed');
            const tagWrite = map_level_write(event);
            const write = levelReplay ? tagWrite && tagWrite.series === level.series && tagWrite.group === level.group && level.members.includes(tagWrite.tag)
                ? {visible:level.visibleTags.includes(tagWrite.tag),order:tagWrite.order} : undefined
                : data.action === 'QUEST_EXEC_CHANGE_MAP_AREA_STATE' ? map_state_write(event) : undefined;
            // Missing exported task identity or normalized execution semantics is
            // not an empty history: the group cannot safely fall back to its initial state.
            if (group.replay && (!write || condition.type !== 'step' || !condition.task)) {
                delete group.replay;
                group.issues.push(message('map.issues.unbound_mask_write'));
            }
            add({id:event.id,kind:'event',label:phase==='finish'?message('map.event.step_completes'):message('map.event.step_fails'),
                when:[condition],effect,recordId:map_id(event.id),...(group.replay && write ? {write:{visible:write.visible,order:write.order}} : {})});
        }
        if (group.replay) group.issues.push(message('map.issues.inferred_mask_visibility'));
        else {
            for (const rule of group.rules) delete rule.write;
            // If a later unbound write prevented replay, restore the explicit selector.
            if (ordinary || levelReplay) for (const [index,ids] of variants) add({id:`${group.id}-index-${index}`,kind:'selector',label:message('map.mask.image_selector'),
                when:[{id:`${group.id}-index`,type:'number',comparison:'equal',value:index,title:map_condition_text(group.label),subtitle:message('map.mask.image_index')}],
                effect:message('map.effect.select_images', { index, count: ids.length }),...preview(index)});
            group.issues.unshift(message('map.issues.unconfirmed_mask_rule'));
        }
        if (!areaIds.size && !controller) group.issues.push(message('map.issues.no_mask_association'));
        group.issues=unique_map_text(group.issues);
        // Independent, explicit image preview. It never inherits a hand-written story state or default.
        const options=[{id:'hidden',label:message('map.state.hidden')}];
        if (completeVariants) {
            for(const index of [...variants.keys()].sort((a,b)=>a-b)) options.push({id:`index-${index}`,label:message('map.mask.image_group', { index })});
            for(const {overlay} of entries) {
                const index=[...variants].find(([,ids])=>ids.includes(overlay.id))![0];
                overlay.condition={op:'selected',key:group.previewKey,values:[`index-${index}`]};
                overlay.conditionEvidence='unresolved';
            }
        } else {
            options.push({id:'visible',label:message('map.state.visible')});
            for(const {overlay} of entries) {overlay.condition={op:'selected',key:group.previewKey,values:['visible']};overlay.conditionEvidence='unresolved';}
        }
        scene.states.push({id:group.previewKey,label:group.label,evidence:'preview',default:'hidden',options});
    }
    if(groups.size) scene.maskConditions=[...groups.values()].map(value=>value.group);
}
