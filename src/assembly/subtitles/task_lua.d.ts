import type { TaskBubbleBase } from '../../types/task';

export interface LuaCall {
    id: string;
    method: string;
    // Abstract values from the static inspector: scalars, Lua tables or unresolved references.
    args: any[];
    guards: {id: string; description: string; value: boolean}[];
    delay: number;
    delay_unknown?: true;
    after?: string;
    callbacks?: { source: string, method: string, argument: number, kind?: 'delay' | 'safe_call' | 'narration_finish' }[];
}
export type Placement = {step: number; event: TaskBubbleBase['event']; call: LuaCall};
export type Placements = (kind: 'narration' | 'speech_bubble') => Map<number, Placement[]>;
export function createPlacementReader(luaRoot: string): Placements;
