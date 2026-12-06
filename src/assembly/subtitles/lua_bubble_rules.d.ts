import type { LuaCall } from './task_lua';
import type { TaskBubble } from '../../types/task';

export function get_bubble_rule(method: string): undefined | (
    {action: 'clear_task'; scope: 'quest'; npc: false; text: false} |
    {action: 'clear_npc'; scope: 'quest' | 'npc'; npc: true; text: false} |
    {action: 'create' | 'trigger'; scope: 'quest' | 'npc'; npc: true; text: true});
export function bubble_delay_fields(call: LuaCall): {delay?: number; delay_unknown?: true};
export function bubble_parameter(value: unknown): NonNullable<TaskBubble['parameters']>[number];
export function bubble_call_identity(call: LuaCall): string;
export function has_conflicting_bubble_text(values: {content: string}[]): boolean;
