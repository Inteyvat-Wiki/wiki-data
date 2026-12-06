import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { guard_subtitle_reads } from './task_subtitle_checks';
import { get_task_export, get_task_id_map } from '../../src/task';
import type { ExportDocument } from '@inteyvat-wiki/wiki-contracts/export';

type Task = ExportDocument<'task'>;

const restore = guard_subtitle_reads();

fs.mkdirSync(path.resolve('.cache'), {recursive: true});
const output = fs.mkdtempSync(path.resolve('.cache/bubble-export-check-'));
const summaries: any[] = [];
for (const lang of ['zh_hans', 'en'] as const) {
    const directory = path.join(output, lang, 'task');
    const { files } = get_task_export(lang);
    fs.mkdirSync(path.join(directory, 'items'), { recursive: true });
    const rejected_ids = files.map(file => file.id).filter(id => !/^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*$/.test(id));
    let with_text = 0, with_events = 0, text_events = 0, cleanup = 0, conditions = 0, delayed = 0;
    let existing_tasks = 0, narration_changes = 0, bubble_changes = 0, other_changes = 0;
    for (const { id, data: task } of files) {
        const file = `${id}.json`;
        const bubbles = Object.values(task.bubbles || {});
        if (bubbles.length) with_events++;
        if (bubbles.some(bubble => bubble.dialog)) with_text++;
        if (bubbles.length) {
            // Inspection samples only; production ID validation is reported separately.
            assert.ok(/^[a-zA-Z0-9_.-]+$/.test(id) && !id.includes('..'));
            fs.writeFileSync(path.join(directory, 'items', file), JSON.stringify(task, null, 2));
        }
        for (const [key, bubble] of Object.entries(task.bubbles || {})) {
            assert.ok(task.steps[String(bubble.step)], `${file}: bubble step does not exist`);
            assert.ok(['start', 'finish', 'failed'].includes(bubble.event));
            assert.match(key, /^bubble-[0-9a-f]{20}$/);
            for (const field of ['source', 'api', 'after_source', 'callbacks', 'dialog_speaker', 'text_sources', 'parameters', 'npc_id', 'dialog_id']) {
                assert(!Object.hasOwn(bubble, field), `${file}: unexpectedly published ${field}`);
            }
            assert.ok(['quest', 'npc'].includes(bubble.scope));
            assert.equal(Boolean(bubble.dialog), bubble.action === 'create' || bubble.action === 'trigger');
            for (const condition of bubble.conditions) if (typeof condition !== 'string')
                assert.match(condition.id, /^condition-[a-f0-9]{32}$/);
            assert.ok(!bubble.delay_unknown || bubble.delay === undefined, 'unknown delay must not be exported as a numeric total');
            if (bubble.dialog) {
                text_events++;
                assert.ok(bubble.dialog.content);
                assert.deepEqual(bubble.dialog.next_dialogs, []);
            } else { cleanup++; assert.ok(bubble.action.startsWith('clear')); }
            if (bubble.conditions.length) conditions++;
            if (bubble.delay) delayed++;
            if (bubble.after) assert.ok(task.narrations[bubble.after], `${file}: dangling narration completion reference`);
        }
        const existing = path.resolve('data', lang, 'task/items', file);
        if (fs.existsSync(existing)) {
            const old: Task = JSON.parse(fs.readFileSync(existing, 'utf8'));
            existing_tasks++;
            const { bubbles: next_bubbles, narrations: next_narrations, ...rest } = task;
            const { bubbles: old_bubbles, narrations: old_narrations, ...old_rest } = old;
            if (JSON.stringify(next_bubbles ?? {}) !== JSON.stringify(old_bubbles ?? {})) bubble_changes++;
            if (JSON.stringify(next_narrations) !== JSON.stringify(old_narrations)) narration_changes++;
            if (JSON.stringify(rest) !== JSON.stringify(old_rest)) other_changes++;
        }
    }
    const id = get_task_id_map().get(2017)!;
    const task: Task = JSON.parse(fs.readFileSync(path.join(directory, 'items', `${id}.json`), 'utf8'));
    assert.ok(Object.values(task.bubbles || {}).some(bubble => bubble.dialog?.content ===
        (lang === 'zh_hans' ? '好像是神像那边…' : '...Over by the statue...')));
    const english_file = path.join(output, 'zh_hans/task/items', `${id}.json`);
    if (lang === 'en') {
        const chinese: Task = JSON.parse(fs.readFileSync(english_file, 'utf8'));
        assert.deepEqual(Object.keys(task.bubbles || {}), Object.keys(chinese.bubbles || {}), 'sample event identity must be language-independent');
    }
    summaries.push({ lang, tasks: files.length, tasksWithEvents: with_events, tasksWithText: with_text,
        textEvents: text_events, cleanupEvents: cleanup, conditionedEvents: conditions, delayedEvents: delayed,
        existingTasks: existing_tasks, existingTasksWithNarrationChanges: narration_changes,
        existingTasksWithBubbleChanges: bubble_changes, existingTasksWithOtherChanges: other_changes, example2017: id });
    summaries.at(-1).productionIdValidationFailures = rejected_ids;
}
fs.writeFileSync(path.join(output, 'summary.json'), JSON.stringify(summaries, null, 2));
console.log(JSON.stringify(summaries, null, 2));
console.log('Inspection samples: ' + output);
restore();
