import type { AdapterContext, AdapterResult, BilingualRecord, CatalogueAdapter } from '../types';
import { destination, entry, hasVersion, issue, object, positiveId } from './narrative_helpers';
import { map_place_regions, place_region, relations, unassigned_place_region } from './map_place_regions';
import { map_directory_list } from '../../utils/map_directory';

// These feed scene conversion automatically and are not individually maintained in maps.js.
const auxiliaryKinds = new Set(['map_area', 'layer_group', 'floor', 'layer', 'label', 'point_collection',
    'level_tag', 'scene_tag', 'limit_region', 'open_state', 'quest_event', 'map_tag', 'map_icon',
    'map_settings', 'layer_region', 'ability_map', 'boundary_geometry', 'map_trigger']);
function sceneProblem(record: BilingualRecord, scene: string): string | undefined {
    const english = relations(record.english.relations), chinese = relations(record.chinese.relations);
    if (!english || !chinese) return '地图记录缺少可核验的公开关系';
    const enScenes = english.filter(link => link.role === 'scene'), zhScenes = chinese.filter(link => link.role === 'scene');
    if (enScenes.length > 1 || JSON.stringify(enScenes) !== JSON.stringify(zhScenes)
        || enScenes.some(link => link.category !== 'maps' || link.id !== scene))
        return '地图 scene 关系与明确的 scene_id 不一致，需人工检查';
    return undefined;
}

function displayProblem(data: Record<string, unknown>, chinese: Record<string, unknown>): string | undefined {
    if (data.map_display === undefined && chinese.map_display === undefined) return undefined;
    const policy = object(data.map_display), translated = object(chinese.map_display);
    if (!policy || !translated || policy.status !== translated.status || policy.reason !== translated.reason)
        return '地点的双语 map_display 规则缺失或不一致';
    const expected: Readonly<Record<string, string>> = {
        'point-never': 'excluded', 'explicit-mark-invisible': 'excluded',
        'point-on-unlocked': 'conditional', 'visibility-unresolved': 'unresolved',
    };
    if (typeof policy.reason !== 'string' || !Object.hasOwn(expected, policy.reason) || policy.status !== expected[policy.reason])
        return '地点具有尚未处理的 map_display 规则，不自动加入展示名单';
    return policy.status === 'excluded' ? '上游明确排除此地点的地图显示，不自动加入展示名单' : undefined;
}

function crossSceneProblem(record: BilingualRecord, scenes: Record<string, unknown>, id: string,
    data: Record<string, unknown>, translated: Record<string, unknown>): string | undefined {
    const target = data.target_scene_id;
    if (typeof target !== 'number' || positiveId(target) === undefined || target === data.scene_id
        || translated.target_scene_id !== target || Object.values(scenes).filter(scene => object(scene)?.source === `scene-${target}`).length !== 1)
        return '跨场景入口没有唯一且已收录的目标场景';
    for (const local of [record.english, record.chinese]) {
        const all = relations(local.relations);
        if (all?.filter(link => link.role === 'scene').length !== 1) return '跨场景入口缺少唯一的起点场景关系';
        const links = all.filter(link => link.role === 'target');
        if (links?.length !== 1 || links[0].category !== 'maps' || links[0].id !== `scene-${target}`)
            return '跨场景入口的 target 关系与目标场景不一致';
    }
    // Reuse the exporter's field and resource-key validation. Load it only after CLI config initialization.
    const { ConvertRaw } = require('../../utils/convert_raw') as typeof import('../../utils/convert_raw');
    try {
        const [en, zh] = [data, translated].map(data => ConvertRaw.get_map_cross_scene_entry({ id, data }));
        if (!en.art || !zh.art) return '跨场景入口缺少组装后的图标或详情图，请先准备 mapCrossScenes 缓存';
        if (en.position.y !== zh.position.y || data.icon_key !== translated.icon_key || data.picture_key !== translated.picture_key
            || [en.art, zh.art].some(art => [art.icon, art.picture].some(image => !image.file || !/^[a-f0-9]{64}$/.test(image.sha256)))
            || en.art.icon.sha256 !== zh.art.icon.sha256 || en.art.picture.sha256 !== zh.art.picture.sha256)
            return '跨场景入口的双语位置或配图证据不一致';
    } catch (error) { return `无效的跨场景入口：${error instanceof Error ? error.message : String(error)}`; }
}

function areaProblem(record: BilingualRecord, context: AdapterContext, sceneKey: string): string | undefined {
    const data = object(record.english.data)!, chinese = object(record.chinese.data)!;
    if (!['LEVEL_1', 'LEVEL_2'].includes(String(data.level)) || data.level !== chinese.level)
        return '区域缺少一致的明确层级，不能猜测父区域';
    for (const field of ['area_id', 'area_1_id', ...(data.level === 'LEVEL_2' ? ['area_2_id'] : [])]) {
        if (positiveId(data[field]) === undefined || data[field] !== chinese[field]) return `区域缺少一致的 ${field}`;
    }
    const enLinks = relations(record.english.relations), zhLinks = relations(record.chinese.relations);
    if (!enLinks || !zhLinks) return '区域缺少可核验的公开关系';
    const parents = enLinks.filter(link => link.role === 'parent_area');
    const chineseParents = zhLinks.filter(link => link.role === 'parent_area');
    if (parents.length !== (data.level === 'LEVEL_2' ? 1 : 0)
        || JSON.stringify(parents) !== JSON.stringify(chineseParents)) return '区域父级关系缺失、冲突或数量不明确';
    const parent = parents[0];
    if (!parent) return undefined;
    const maintained = destination(context, ['scenes', sceneKey, 'areas']);
    // A commented parent does not satisfy the exporter. Nor does an unfiltered candidate:
    // the main planner may subsequently reject it because of its version or a collision.
    if (parent.category !== 'maps' || !Array.isArray(maintained) || !maintained.includes(parent.id))
        return `需先将明确父区域 ${parent.id} 启用在同一场景的 areas 中；不自动猜测或递归追加父级`;
    const source = context.records('maps').filter(item => item.english.id === parent.id);
    if (source.length !== 1) return `父区域 ${parent.id} 的公开查询结果不唯一或缺失`;
    for (const localized of [source[0].english, source[0].chinese]) {
        const parentData = object(localized.data);
        if (localized.kind !== 'world_area' || parentData?.level !== 'LEVEL_1'
            || parentData.scene_id !== data.scene_id || parentData.area_1_id !== data.area_1_id)
            return `父区域 ${parent.id} 与源场景、层级或一级区域关系不一致`;
    }
    return undefined;
}

const adapter: CatalogueAdapter = {
    category: 'maps', file: 'maps.js', folders: ['maps'],
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        const scenes = object(destination(context, ['scenes']));
        const records = context.records('maps');
        const enRegion = map_place_regions(records.map(row => row.english));
        const zhRegion = map_place_regions(records.map(row => row.chinese));
        // Only active labels/areas can expose a rename control. Group membership is editorial.
        const selectedNameTargets = new Map<string, string>();
        for (const [key, scene] of Object.entries(scenes ?? {})) for (const list of ['labels', 'areas']) {
            const ids = object(scene)?.[list];
            if (Array.isArray(ids)) for (const id of ids) if (typeof id === 'string') selectedNameTargets.set(id, key);
        }
        const nameRules = new Map<string, Set<string>>();
        for (const {english, chinese} of records) {
            if (typeof english.id !== 'string') continue;
            const scene = selectedNameTargets.get(english.id);
            if (!scene) continue;
            for (const local of [english, chinese]) for (const link of relations(local.relations) ?? []) {
                if (link.category !== 'maps' || link.role !== 'name_rule') continue;
                const targets = nameRules.get(link.id) ?? new Set<string>();
                targets.add(`${scene}/${english.id}`); nameRules.set(link.id, targets);
            }
        }
        for (const record of records) {
            const { english, chinese } = record;
            const id = english.id;
            if (typeof id === 'string' && context.contains(id)) continue;
            const kind = english.kind;
            if (typeof kind !== 'string' || kind !== chinese.kind) {
                issue(result, record, '地图记录缺少一致的源分类'); continue;
            }
            if (kind === 'label' && typeof id === 'string' && nameRules.has(id)
                && [english, chinese].some(row => object(row.data)?.action === 'SwitchName')) {
                issue(result, record, `已选地点的改名规则，需人工核对 renameGroups：${[...nameRules.get(id)!].join(', ')}`);
                continue;
            }
            if (auxiliaryKinds.has(kind)) continue;
            const data = object(english.data), chineseData = object(chinese.data);
            if (kind === 'resource' && data?.category === chineseData?.category
                && ['base-tile', 'outside-fog', 'image', 'object'].includes(String(data?.category))) continue;
            const list = map_directory_list(kind);
            if (!list) {
                issue(result, record, kind === 'scene' || kind === 'resource'
                    ? '场景布局、边界或手动遮罩组需人工维护，本适配器不自动创建或分组'
                    : `未处理的地图目录源类型：${kind}`);
                continue;
            }
            if (typeof id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(id) || id !== chinese.id) {
                issue(result, record, '地图记录缺少一致的可查询源 ID'); continue;
            }
            if (!hasVersion(record, result)) continue;
            if (object(context.directory)?.schema !== 1 || !scenes) {
                issue(result, record, '地图目录缺少现有 schema: 1 / scenes 结构'); continue;
            }
            if (!data || !chineseData || typeof data.scene_id !== 'number' || positiveId(data.scene_id) === undefined
                || data.scene_id !== chineseData.scene_id) {
                issue(result, record, '地图记录缺少一致的明确 scene_id；不从 ID、位置或名称猜测场景'); continue;
            }
            const source = `scene-${data.scene_id}`;
            const sceneIssue = sceneProblem(record, source);
            if (sceneIssue) { issue(result, record, sceneIssue); continue; }
            const targets = Object.entries(scenes).filter(([, value]) => object(value)?.source === source);
            if (targets.length !== 1) {
                issue(result, record, `源场景 ${source} 没有唯一的现有手动目录，需先人工维护场景`); continue;
            }
            const path = ['scenes', targets[0][0], list];
            const target = destination(context, path);
            if (!Array.isArray(target) || target.some(value => typeof value !== 'string')) {
                issue(result, record, `目标 ${path.join('.')} 不是现有明确名单`); continue;
            }
            if (!english.name.trim() || !chinese.name.trim()) {
                issue(result, record, '地图条目缺少双语名称，不能生成可靠的目录注释'); continue;
            }
            if (list === 'places' && [english, chinese].some(value => typeof value.description !== 'string' || !value.description.trim())) {
                issue(result, record, '地点缺少双语描述，按现有目录约定留待人工检查'); continue;
            }
            let problem: string | undefined;
            if (list === 'areas') problem = areaProblem(record, context, targets[0][0]);
            else {
                const position = object(data.position), translated = object(chineseData.position);
                if (!position || !translated || ['x', 'z'].some(axis => typeof position[axis] !== 'number'
                    || !Number.isFinite(position[axis]) || position[axis] !== translated[axis]))
                    problem = '地点或标签缺少一致的明确位置，不能保证目录条目可展示';
                if (kind === 'point') problem ||= displayProblem(data, chineseData);
                if (kind === 'cross_scene_entry') problem ||= crossSceneProblem(record, scenes, id, data, chineseData);
            }
            if (problem) { issue(result, record, problem); continue; }
            const proposal = entry(record, path, undefined, id, [id]);
            if (list === 'places') {
                const region = enRegion(english);
                if (region && region === zhRegion(chinese)) proposal.region = place_region(region);
                proposal.fallbackRegion = unassigned_place_region;
            }
            result.entries.push(proposal);
        }
        return result;
    },
};
export default adapter;
