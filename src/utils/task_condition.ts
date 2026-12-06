import { find_data_name_by_id, type NamedDataFolder } from '~/utils/data';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { message, type ExportText, type TaskWire } from '@inteyvat-wiki/wiki-contracts/export';
import { joinConditions, type ConditionExpression } from '@inteyvat-wiki/wiki-contracts/condition';
import type { TaskBooleanCondition, TaskComparison, TaskConditionToken, TaskNumberCondition, TaskState } from '@inteyvat-wiki/wiki-contracts/task';
import type { SourceTaskCondition, SourceTaskConditions, TaskStepReference } from '~/types/task';
import { task_runtime_keys } from './task_runtime_keys';
import { condition_operand_id, opaque_id } from './opaque_id';

type ConditionObject = 'activity' | 'avatar' | 'city' | 'event' | 'item' | 'player'
    | 'scene' | 'step' | 'task' | 'task_variable' | 'variable' | 'vehicle' | 'weapon';

// 条件映射表：把各类 QUEST_COND_* 原始条件映射为语义化的数值/布尔条件。
// object_indexes/id_indexes 指明原始 params 中哪些位置是对象 id（用于查名称）；
// value_index 指明数值条件中取值的位置。
type ConditionSchemaBase = {
    family: string,
    object: ConditionObject,
    object_indexes: number[],
    id_indexes: number[],
    description: string,
};

type NumberConditionSchema = ConditionSchemaBase & {
    type: 'number',
    value_index: number,
    comparison: TaskComparison,
};

type BooleanConditionSchema = ConditionSchemaBase & {
    type: 'boolean',
    value_index?: number,
    value: boolean,
};

type ConditionSchema = NumberConditionSchema | BooleanConditionSchema;
type ConditionGroup = ConditionExpression<TaskWire<Exclude<TaskConditionToken, string>>>;
type ConditionOperator = 'and' | 'or';

type RawCondition = { type: string; rawParams: SourceTaskCondition['params']; stepId?: number; stateName?: string; talkId?: number };
export function source_task_condition(condition: RawCondition): SourceTaskCondition {
    if (!Array.isArray(condition.rawParams)) throw new Error(`Missing parameter tuple: ${condition.type}`);
    return { type: condition.type, params: condition.rawParams,
        ...(condition.stepId === undefined ? {} : { step_id: condition.stepId }),
        ...(condition.talkId === undefined ? {} : { talk_id: condition.talkId }),
        ...(condition.stateName ? { state: condition.stateName } : {}) };
}
export function get_source_conditions(group?: { logic?: string; conditions: RawCondition[] }): SourceTaskConditions {
    return { logic: group?.logic || '', conditions: (group?.conditions || []).map(source_task_condition) };
}

const condition_schemas = new Map<string, ConditionSchema>();

function add_number_conditions(
    types: string[],
    family: string,
    object: ConditionObject,
    object_indexes: number[],
    id_indexes: number[],
    value_index: number,
    description: string,
    comparison: TaskComparison = 'equal',
) {
    for (const type of types) {
        condition_schemas.set(type, {
            type: 'number',
            family,
            object,
            object_indexes,
            id_indexes,
            value_index,
            description,
            comparison,
        });
    }
}

function add_boolean_conditions(
    types: string[],
    family: string,
    object: ConditionObject,
    object_indexes: number[],
    id_indexes: number[],
    description: string,
    value_index?: number,
    value = true,
) {
    for (const type of types) {
        condition_schemas.set(type, {
            type: 'boolean',
            family,
            object,
            object_indexes,
            id_indexes,
            description,
            value_index,
            value,
        });
    }
}

// ---- 条件类型注册表 ----

// Archive dialogue conditions retain raw parameters, while task extraction may
// also provide step_id/state. Both representations describe the same predicate.
add_number_conditions(['QUEST_COND_STATE_EQUAL', 'QUEST_COND_QUEST_STATE_EQUAL'],
    'step_state', 'step', [0], [0], 1, 'step_state');
add_number_conditions(['QUEST_COND_STATE_NOT_EQUAL', 'QUEST_COND_QUEST_STATE_NOT_EQUAL'],
    'step_state', 'step', [0], [0], 1, 'step_state', 'not_equal');

add_number_conditions(['QUEST_COND_QUEST_GLOBAL_VAR_EQUAL'], 'global_variable', 'variable', [0], [0], 1, 'global_variable');
add_number_conditions(['QUEST_COND_QUEST_GLOBAL_VAR_NOT_EQUAL'], 'global_variable', 'variable', [0], [0], 1, 'global_variable', 'not_equal');
add_number_conditions(['QUEST_COND_QUEST_GLOBAL_VAR_GREATER'], 'global_variable', 'variable', [0], [0], 1, 'global_variable', 'greater');
add_number_conditions(['QUEST_COND_QUEST_GLOBAL_VAR_LESS'], 'global_variable', 'variable', [0], [0], 1, 'global_variable', 'less');
add_number_conditions(['QUEST_COND_QUEST_VAR_EQUAL'], 'task_variable', 'task_variable', [2, 0], [2, 0], 1, 'task_variable');
add_number_conditions(['QUEST_COND_QUEST_VAR_NOT_EQUAL'], 'task_variable', 'task_variable', [2, 0], [2, 0], 1, 'task_variable', 'not_equal');
add_number_conditions(['QUEST_COND_QUEST_VAR_GREATER'], 'task_variable', 'task_variable', [2, 0], [2, 0], 1, 'task_variable', 'greater');
add_number_conditions(['QUEST_COND_QUEST_VAR_LESS'], 'task_variable', 'task_variable', [2, 0], [2, 0], 1, 'task_variable', 'less');
add_number_conditions(['QUEST_COND_DAILY_TASK_VAR_EQ'], 'daily_task_variable', 'task_variable', [0, 1], [0, 1], 2, 'task_variable');
add_number_conditions(['QUEST_COND_DAILY_TASK_VAR_GT'], 'daily_task_variable', 'task_variable', [0, 1], [0, 1], 2, 'task_variable', 'greater');
add_number_conditions(['QUEST_COND_DAILY_TASK_VAR_LT'], 'daily_task_variable', 'task_variable', [0, 1], [0, 1], 2, 'task_variable', 'less');
add_number_conditions(['QUEST_COND_STORY_GLOBAL_VALUE'], 'story_variable', 'variable', [0, 1, 3], [0, 1, 3], 2, 'story_variable');
add_number_conditions(['QUEST_COND_ITEM_NUM_EQUAL'], 'item_count', 'item', [0], [0], 1, 'item_count');
add_number_conditions(['QUEST_COND_ITEM_NUM_GREATER'], 'item_count', 'item', [0], [0], 1, 'item_count', 'greater');
add_number_conditions(['QUEST_COND_ITEM_NUM_LESS', 'QUEST_COND_ITEM_NUM_LESS_THAN'], 'item_count', 'item', [0], [0], 1, 'item_count', 'less');
add_number_conditions(['QUEST_COND_PACK_HAVE_ITEM'], 'item_count', 'item', [0], [0], 1, 'item_count', 'greater_equal');
add_number_conditions(['QUEST_COND_AVATAR_FETTER_EQ'], 'avatar_fetter', 'avatar', [0], [0], 1, 'friendship');
add_number_conditions(['QUEST_COND_AVATAR_FETTER_EQUAL_GREATER'], 'avatar_fetter', 'avatar', [0], [0], 1, 'friendship', 'greater_equal');
add_number_conditions(['QUEST_COND_AVATAR_FETTER_GT'], 'avatar_fetter', 'avatar', [0], [0], 1, 'friendship', 'greater');
add_number_conditions(['QUEST_COND_AVATAR_FETTER_LT'], 'avatar_fetter', 'avatar', [0], [0], 1, 'friendship', 'less');
add_number_conditions(['QUEST_COND_QUEST_CHECK_RESULT', 'QUEST_COND_QUEST_CHECK_VALUE'], 'quest_check', 'event', [0], [0], 1, 'quest_check');
add_number_conditions(['QUEST_COND_QUEST_CHECK_NOT_VALUE'], 'quest_check', 'event', [0], [0], 1, 'quest_check', 'not_equal');
add_number_conditions(['QUEST_COND_ACTIVITY_CLIENT_COND'], 'activity_condition', 'activity', [0, 1], [0, 1], 2, 'activity_value');
add_number_conditions(['QUEST_COND_CITY_LEVEL_EQUAL_GREATER'], 'city_level', 'city', [0], [0], 1, 'city_level', 'greater_equal');
add_number_conditions(['QUEST_COND_PLAYER_LEVEL_EQUAL_GREATER'], 'player_level', 'player', [], [], 0, 'player_level', 'greater_equal');
add_number_conditions(['QUEST_COND_SCENE_LEVEL_TAG_EQ'], 'scene_level', 'scene', [], [], 0, 'scene_level');
add_number_conditions(['QUEST_COND_WEAPON_IS_ARKHE_OUSIA_OR_PNEUMA'], 'weapon_arkhe', 'weapon', [0], [0], 1, 'weapon_arkhe');
add_number_conditions(['QUEST_COND_OPEN_STATE_EQUAL'], 'open_state', 'event', [0], [0], 1, 'open_state');
add_number_conditions(['QUEST_COND_GROUP_GADGET_STATE_EQUALS'], 'group_gadget_state', 'event', [0, 1], [0, 1], 2, 'gadget_state');
add_number_conditions(['QUEST_COND_GADGET_TALK_STATE_EQUAL'], 'gadget_talk_state', 'event', [0, 1], [0, 1], 2, 'gadget_state');
add_number_conditions(['QUEST_COND_EVENT_ITEM_SUBMIT_STATE_EQUAL'], 'event_item_submit_state', 'event', [0], [0], 1, 'event_item_submit_state');
add_number_conditions(['QUEST_COND_EVENT_ITEM_LOCK_STATE_EQUAL'], 'event_item_lock_state', 'event', [0, 1], [0, 1], 2, 'event_item_lock_state');

add_boolean_conditions(['QUEST_COND_PACK_HAVE_ANY_ITEM'], 'has_any_item', 'item', [0], [0], 'has_item', 1);
add_boolean_conditions(['QUEST_COND_PACK_HAVE_ITEM_WITH_ID'], 'has_item', 'item', [0], [0], 'has_item', 1);
add_boolean_conditions(['QUEST_COND_PLAYER_CHOOSE_MALE'], 'male_player', 'player', [], [], 'male_player', 0);
add_boolean_conditions(['QUEST_COND_IS_DAYTIME'], 'daytime', 'scene', [], [], 'daytime', 0);
// NPC + topic identify one state; the third parameter is its expected boolean value.
// Keeping 0/1 in the ID would create two independent switches for the same topic.
add_boolean_conditions(['QUEST_COND_HOMEWORLD_NPC_NEW_TALK'], 'homeworld_new_talk', 'event', [0, 1], [0, 1], 'homeworld_new_talk', 2);
add_boolean_conditions(['QUEST_COND_DAILY_TASK_REWARD_CAN_GET'], 'daily_reward_available', 'player', [], [], 'daily_reward_available', 0);
add_boolean_conditions(['QUEST_COND_DAILY_TASK_REWARD_RECEIVED'], 'daily_reward_received', 'player', [], [], 'daily_reward_received', 0);
add_boolean_conditions(['QUEST_COND_TMPVALUE_HIT_NICKNAME'], 'nickname_match', 'event', [0], [0], 'nickname_match', 1);
add_boolean_conditions(['QUEST_COND_PLAYER_CURRENT_AVATAR', 'QUEST_COND_CURRENT_AVATAR'], 'current_avatar', 'avatar', [0], [0], 'current_avatar');
add_boolean_conditions(['QUEST_COND_PLAYER_CURRENT_NOT_AVATAR'], 'current_avatar', 'avatar', [0], [0], 'current_avatar', undefined, false);
add_boolean_conditions(['QUEST_COND_PLAYER_TEAM_CONTAINS_AVATAR'], 'team_avatar', 'avatar', [0], [0], 'team_contains_avatar');
add_boolean_conditions(['QUEST_COND_PLAYER_TEAM_NOT_CONTAINS_AVATAR'], 'team_avatar', 'avatar', [1], [1], 'team_contains_avatar', undefined, false);
add_boolean_conditions(['QUEST_COND_PLAYER_HAVE_AVATAR'], 'has_avatar', 'avatar', [1], [1], 'has_avatar');
add_boolean_conditions(['QUEST_COND_QUEST_NOT_RECEIVE'], 'quest_received', 'task', [0], [0], 'quest_received', undefined, false);
add_boolean_conditions(['QUEST_COND_DAILY_TASK_IN_PROGRESS'], 'daily_task_progress', 'task', [0], [0], 'task_in_progress');
add_boolean_conditions(['QUEST_COND_ITEM_GIVING_ACTIVED'], 'item_giving_active', 'step', [0], [0], 'item_giving_active');
add_boolean_conditions(['QUEST_COND_ITEM_GIVING_FINISHED'], 'item_giving_finished', 'step', [0], [0], 'item_giving_finished');
add_boolean_conditions(['QUEST_COND_IN_VEHICLE'], 'vehicle', 'vehicle', [0], [0], 'in_vehicle');
add_boolean_conditions(['QUEST_COND_IN_VEHICLE_BY_FEATURETAG'], 'vehicle_feature', 'vehicle', [0], [0], 'in_vehicle');
add_boolean_conditions(['QUEST_COND_PRESENT_AT_SPECIFIC_SCENE'], 'specific_scene', 'scene', [0], [0], 'present_at_scene');
add_boolean_conditions(['QUEST_COND_SCENE_AREA_UNLOCKED'], 'scene_area', 'scene', [0, 1], [0, 1], 'scene_area_unlocked');
add_boolean_conditions(['QUEST_COND_NOT_HAVE_BLOSSOM_TALK'], 'blossom_talk', 'event', [], [], 'has_blossom_talk', undefined, false);
add_boolean_conditions(['QUEST_COND_HIT_KEYWORD_EASTER_EGG'], 'keyword_event', 'event', [0, 1, 2], [0, 1, 2], 'keyword_event');
add_boolean_conditions(['QUEST_COND_GCG_WORLD_CHALLENGE_RESULT'], 'gcg_result', 'event', [0, 1], [0, 1], 'gcg_result');
add_boolean_conditions(['QUEST_COND_STORYBOARD_RUNNING'], 'storyboard_running', 'event', [0], [0], 'storyboard_running');
add_boolean_conditions(['QUEST_COND_LUA_NOTIFY'], 'lua_notify', 'event', [0], [0], 'lua_notify');

function runtime_key(type: string) {
    if (!Object.hasOwn(task_runtime_keys, type)) throw new Error(`Unmapped task condition: ${type}`);
    return task_runtime_keys[type as keyof typeof task_runtime_keys];
}

function get_condition_schema(condition: SourceTaskCondition): ConditionSchema {
    const schema = condition_schemas.get(condition.type);
    if (schema) return schema;
    const key = runtime_key(condition.type);
    const positions = condition.params.map((_, index) => index);
    return {
        type: 'boolean',
        family: `runtime:${key}`,
        description: `runtime.${key}`,
        object: 'event',
        object_indexes: positions,
        id_indexes: positions,
        value: true,
    };
}

// 用对象 id 查名称生成标题；查不到的退回原始值
function get_condition_title(
    schema: ConditionSchema,
    params: SourceTaskCondition['params'],
    references: Map<number, TaskStepReference>,
    lang: Lang,
): ExportText {
    const values = schema.object_indexes
        .map(index => String(params[index] ?? ''))
        .filter(Boolean);
    const ids = values
        .flatMap(value => value.split(','))
        .map(Number)
        .filter(Number.isFinite);
    const find_names = (folder: NamedDataFolder) => ids
        .map(id => find_data_name_by_id(id, lang, folder) || String(id));

    if (schema.object === 'avatar') return find_names('characters').join(' / ') || message('task_condition.character');
    if (schema.object === 'item') return find_names('materials').join(' / ') || message('task_condition.item');
    if (schema.object === 'weapon') return find_names('weapons').join(' / ') || message('task_condition.weapon');
    if (schema.object === 'task') return find_names('tasks').join(' / ') || message('task_condition.task');
    if (schema.object === 'task_variable') {
        const task_id = ids[0];
        const task_name = task_id === undefined ? null : find_data_name_by_id(task_id, lang, 'tasks');
        return [task_name || values[0], values[1]].filter(Boolean).join(' / ');
    }
    if (schema.object === 'step') {
        const reference = ids[0] === undefined ? undefined : references.get(ids[0]);
        if (!reference) return values.join(' / ');
        const { title, subtitle } = reference;
        if (!title || !subtitle) return title || subtitle;
        if (typeof title === 'string') return `${title} / ${subtitle}`;
        // The only composable ref from get_step_reference is the bare quest fallback.
        // Refuse new kinds rather than discarding their key or coercing them to text.
        if (title.$t !== 'exported.task_condition.task' || title.params !== undefined) {
            throw new Error(`Unsupported task step title composition: ${title.$t}`);
        }
        return message('task_condition.task_with_step', { step: subtitle });
    }
    return values.join(' / ') || message(`task_condition.${schema.object}`);
}

function condition_number(condition: SourceTaskCondition, index: number, allow_boolean = false): number {
    const raw = condition.params[index];
    const decimal = typeof raw === 'string' && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw.trim());
    const value = Number(raw);
    if (!(typeof raw === 'number' || decimal || allow_boolean && typeof raw === 'boolean')
        || !Number.isFinite(value) || Number.isInteger(value) && !Number.isSafeInteger(value)) {
        throw new Error(`Invalid numeric task condition parameter: ${condition.type} params[${index}]=${String(raw)}`);
    }
    return value;
}

function get_value_condition(
    condition: SourceTaskCondition,
    references: Map<number, TaskStepReference>,
    lang: Lang,
): TaskWire<TaskNumberCondition> | TaskWire<TaskBooleanCondition> {
    const schema = get_condition_schema(condition);
    const base = {
        // id 用于前端按条件分组：同族 + 相同对象 id 视为同一条件的多个取值
        id: condition_operand_id(schema.family, schema.id_indexes.map(index => String(condition.params[index] ?? ''))),
        title: get_condition_title(schema, condition.params, references, lang),
        subtitle: message(`task_condition.${schema.description}`),
    };

    if (schema.type === 'number') return {
        ...base,
        type: 'number',
        value: condition_number(condition, schema.value_index),
        comparison: schema.comparison,
    };
    return {
        ...base,
        type: 'boolean',
        value: schema.value_index === undefined
            ? schema.value
            : Boolean(condition_number(condition, schema.value_index, true)),
    };
}

const quest_state_names = ['QUEST_STATE_NONE', 'QUEST_STATE_UNSTARTED', 'QUEST_STATE_UNFINISHED', 'QUEST_STATE_FINISHED', 'QUEST_STATE_FAILED'];

function get_task_state(state: string): TaskState {
    if (state === 'QUEST_STATE_UNFINISHED') return 'ongoing';
    if (state === 'QUEST_STATE_FINISHED') return 'finished';
    if (state === 'QUEST_STATE_FAILED') return 'failed';
    if (state === 'QUEST_STATE_NONE' || state === 'QUEST_STATE_UNSTARTED') return 'unstarted';
    throw new Error(`Unhandled task state: ${state}`);
}

// These are state comparisons, not one-shot events. Only verified aliases share
// state with an ordinary predicate; new enum spellings must be reviewed first.
const end_state_aliases = new Map(Object.entries({
    QUEST_CONTENT_QUEST_VAR_EQUAL: 'QUEST_COND_QUEST_VAR_EQUAL',
    QUEST_CONTENT_QUEST_VAR_NOT_EQUAL: 'QUEST_COND_QUEST_VAR_NOT_EQUAL',
    QUEST_CONTENT_QUEST_VAR_GREATER: 'QUEST_COND_QUEST_VAR_GREATER',
    QUEST_CONTENT_QUEST_VAR_LESS: 'QUEST_COND_QUEST_VAR_LESS',
    QUEST_CONTENT_QUEST_GLOBAL_VAR_EQUAL: 'QUEST_COND_QUEST_GLOBAL_VAR_EQUAL',
    QUEST_CONTENT_QUEST_GLOBAL_VAR_NOT_EQUAL: 'QUEST_COND_QUEST_GLOBAL_VAR_NOT_EQUAL',
    QUEST_CONTENT_QUEST_GLOBAL_VAR_GREATER: 'QUEST_COND_QUEST_GLOBAL_VAR_GREATER',
    QUEST_CONTENT_QUEST_GLOBAL_VAR_LESS: 'QUEST_COND_QUEST_GLOBAL_VAR_LESS',
    QUEST_CONTENT_QUEST_STATE_EQUAL: 'QUEST_COND_QUEST_STATE_EQUAL',
    QUEST_CONTENT_QUEST_STATE_NOT_EQUAL: 'QUEST_COND_QUEST_STATE_NOT_EQUAL',
}));

export function task_condition_kind(type: string, position: 'predicate' | 'event') {
    if (position === 'event' ? end_state_aliases.has(type) : condition_schemas.has(type)) return 'modeled';
    return Object.hasOwn(task_runtime_keys, type) ? 'runtime' : 'unmapped';
}

export function get_step_event_conditions(condition: SourceTaskCondition, event: 'finish' | 'fail', step: number,
    references: Map<number, TaskStepReference>, own: Map<number, TaskStepReference>, lang: Lang): ConditionGroup {
    const alias = end_state_aliases.get(condition.type);
    if (!alias) {
        const key = runtime_key(condition.type);
        const token = get_value_condition(condition, references, lang);
        return [{ ...token, id: opaque_id('condition', [event, step, key, condition.params]) }];
    }
    let normalized = { ...condition, type: alias };
    if (alias === 'QUEST_COND_QUEST_STATE_EQUAL' || alias === 'QUEST_COND_QUEST_STATE_NOT_EQUAL') {
        const step_id = condition_number(condition, 0);
        const state = quest_state_names[condition_number(condition, 1)];
        if (!Number.isSafeInteger(step_id) || step_id <= 0 || !state) throw new Error(`Invalid quest state event: ${condition.type} ${condition.params}`);
        normalized = { ...normalized, step_id, state };
    }
    return get_task_conditions({ logic: '', conditions: [normalized] }, references, own, lang);
}

// ---- 条件组表达式：后缀表达式（与前端 evaluate_task_conditions 一致）----

function combine_conditions(left: ConditionGroup, right: ConditionGroup, operator: ConditionOperator): ConditionGroup {
    return [...left, ...right, operator];
}

function join_stacked_conditions(groups: ConditionGroup[], operator: ConditionOperator): ConditionGroup {
    return [
        ...groups.flat(),
        ...groups.slice(1).map(() => operator),
    ];
}

// 原始 logic（LOGIC_*）语义与后缀表达式不同，需要按组合方式重新拼接
function build_expression(logic: string, groups: ConditionGroup[]): TaskWire<TaskConditionToken>[] {
    // The source omits its default AND value. Every nonempty enum must be
    // explicitly supported; a new value must not silently change meaning.
    if (!['', 'LOGIC_AND', 'LOGIC_OR', 'LOGIC_NOT', 'LOGIC_A_OR_ETCAND', 'LOGIC_A_AND_ETCOR',
        'LOGIC_A_OR_B_OR_ETCAND', 'LOGIC_A_AND_B_AND_ETCOR', 'LOGIC_A_AND_B_OR_ETCAND'].includes(logic)) {
        throw new Error(`Unhandled task condition logic: ${logic}`);
    }
    if (logic === 'LOGIC_NOT' && groups.length !== 1) throw new Error('LOGIC_NOT requires one condition');
    if (groups.length === 0) return [];
    if (groups.length === 1) {
        return logic === 'LOGIC_NOT' ? [...groups[0]!, 'not'] : groups[0]!;
    }

    const first = groups[0]!;
    const second = groups[1]!;
    const rest = groups.slice(2);
    if (logic === 'LOGIC_OR') return joinConditions(groups, 'or');
    if (logic === 'LOGIC_A_OR_ETCAND') {
        return combine_conditions(first, joinConditions([second, ...rest], 'and'), 'or');
    }
    if (logic === 'LOGIC_A_AND_ETCOR') {
        return combine_conditions(first, joinConditions([second, ...rest], 'or'), 'and');
    }

    const first_pair = combine_conditions(first, second, logic === 'LOGIC_A_OR_B_OR_ETCAND' ? 'or' : 'and');
    if (rest.length === 0) return first_pair;
    if (logic === 'LOGIC_A_AND_B_AND_ETCOR') {
        return combine_conditions(first_pair, join_stacked_conditions(rest, 'or'), 'and');
    }
    if (logic === 'LOGIC_A_AND_B_OR_ETCAND' || logic === 'LOGIC_A_OR_B_OR_ETCAND') {
        return combine_conditions(first_pair, join_stacked_conditions(rest, 'and'), 'or');
    }
    return joinConditions(groups, 'and');
}

export function get_task_conditions(
    source: SourceTaskConditions,
    references: Map<number, TaskStepReference>,
    own_references: Map<number, TaskStepReference>,
    lang: Lang,
    talk_scope?: number,
): TaskWire<TaskConditionToken>[] {
    const groups: ConditionGroup[] = [];

    for (const [index, condition] of source.conditions.entries()) {
        if (!condition.type && condition.untyped_jump) {
            groups.push([{type: 'boolean', value: true,
                id: opaque_id('condition', ['untyped_jump', condition.untyped_jump, condition.params]),
                title: message('task_condition.untyped_jump'), subtitle: condition.params.join(' / ')}]);
            continue;
        }
        const schema = condition_schemas.get(condition.type);
        const step_id = condition.step_id;
        let expected = condition.state;
        if (schema?.type === 'number' && schema.family === 'step_state' && condition.params.length >= 2) {
            const raw = quest_state_names[condition_number(condition, 1)];
            if (!raw || (expected !== undefined && expected !== raw))
                throw new Error(`Unhandled task state: ${expected ?? condition.params[1]} (raw: ${condition.params[1]})`);
            expected = raw;
        }
        if (schema?.type === 'number' && schema.family === 'step_state' && condition.params.length < 2 &&
            !(step_id !== undefined && (own_references.has(step_id) || references.has(step_id)))) {
            // Some shipped talks have an empty STATE_EQUAL operand. It is not
            // step 0, nor grounds for dropping one side of the source expression.
            // No target means two talks cannot infer a shared condition.
            if (!condition.params.length && talk_scope === undefined) throw new Error('Missing talk scope for unidentified quest-step condition');
            const target = condition.params.length ? condition_number(condition, 0) : undefined;
            groups.push([{ type: 'boolean', value: true,
                id: opaque_id('condition', ['incomplete_step', schema.comparison,
                    ...(target === undefined ? ['talk', talk_scope, index] : ['step', target])]),
                title: target === undefined ? message('task_condition.task') : String(target),
                subtitle: message('task_condition.incomplete_step') }]);
            continue;
        }
        if (condition.step_id === undefined) {
            // Open, gadget and event states are independent conditions, not
            // unresolved quest steps. They must not disappear from a group.
            groups.push([get_value_condition(condition, references, lang)]);
            continue;
        }

        // A stale/misclassified upstream object must not turn an arbitrary
        // STATE predicate into a quest timeline relation.
        if (schema?.type !== 'number' || schema.family !== 'step_state') {
            throw new Error(`Unhandled task step condition: ${condition.type}; rebuild the upstream task snapshot`);
        }
        const comparison = schema.comparison;
        const state = expected === undefined ? undefined : get_task_state(expected);

        // 步骤条件：优先解析为本任务内部步骤，其次外部任务步骤
        const own_reference = own_references.get(condition.step_id);
        const reference = own_reference || references.get(condition.step_id);
        if (!reference) {
            // 未导出的步骤保留原始状态数字，交给通用数值条件控件处理。
            groups.push([get_value_condition(condition, references, lang)]);
            continue;
        }

        const task = own_reference ? null : reference.task;
        const operand = {
            id: JSON.stringify(['step', task, reference.step]),
            title: reference.title,
            subtitle: reference.subtitle,
            type: 'step' as const,
            task,
            step: reference.step,
            ...(state === undefined ? {} : { state }),
        };
        groups.push(comparison === 'not_equal' ? [operand, 'not'] : [operand]);
    }

    return build_expression(source.logic, groups);
}
