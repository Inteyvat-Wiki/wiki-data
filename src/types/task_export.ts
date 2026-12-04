import type * as Resolved from './task';
import type { ExportMessage, ExportText } from '~/utils/export_message';
export type {
    SourceTaskCondition, SourceTaskConditions, TaskComparison, TaskDialogRole,
    TaskState, TaskStepReference, TaskTriggerPoint, TaskType,
} from './task';

// The resolved UI contract uses strings. On the wire, only condition labels
// and the generated dialogue speaker can be messages; ids and source text cannot.
export type TaskWire<T> = T extends object ? {
    [K in keyof T]: T extends Resolved.TaskCondition
        ? K extends 'title' | 'subtitle' ? ExportText : T[K]
        : T extends Resolved.TaskDialog
            ? K extends 'speaker' ? T[K] | ExportMessage : TaskWire<T[K]>
            : TaskWire<T[K]>
} : T;

// NPCs and archives embed the same task dialogue; leave the rest of their
// contracts (including category-specific archive types) exactly as declared.
export type WithWireTalks<T extends { talks: Record<string, Resolved.TaskTalk> }> =
    Omit<T, 'talks'> & { talks: TaskWire<T['talks']> };

export type TaskConditionToken = TaskWire<Resolved.TaskConditionToken>;
export type TaskNumberCondition = TaskWire<Resolved.TaskNumberCondition>;
export type TaskBooleanCondition = TaskWire<Resolved.TaskBooleanCondition>;
export type TaskFinishConditionToken = TaskWire<Resolved.TaskFinishConditionToken>;
export type TaskOperation = TaskWire<Resolved.TaskOperation>;
export type TaskItemOperation = TaskWire<Resolved.TaskItemOperation>;
export type TaskDialog = TaskWire<Resolved.TaskDialog>;
export type TaskDialogNext = TaskWire<Resolved.TaskDialogNext>;
export type TaskTalk = TaskWire<Resolved.TaskTalk>;
export type TaskStep = TaskWire<Resolved.TaskStep>;
export type Task = Omit<Resolved.Task, 'operations' | 'steps' | 'talks'> &
    TaskWire<Pick<Resolved.Task, 'operations' | 'steps' | 'talks'>>;
export type TaskExport = Omit<Resolved.TaskExport, 'files'> & { files: { id: string; task: Task }[] };
