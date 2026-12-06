import assert from 'node:assert/strict';
import genshindb, { initialize_genshin } from '../../src/utils/genshin';
import { task_condition_kind } from '../../src/utils/task_condition';

/** Inventory before export: report every new key, not only the first one that
 * would fail conversion. Enum values and record IDs are language-independent. */
async function main() {
    const deep = process.argv.includes('--convert');
    await initialize_genshin({ folders: deep ? ['tasks', 'npcs', 'serenitea', 'tcg', 'interactions', 'characters', 'materials', 'weapons']
        : ['tasks', 'npcs'], snapshotOnly: true });
    const language = genshindb.Language.English;
    const options = { resultLanguage: language, queryLanguages: [language], matchCategories: true as const,
        verboseCategories: true as const, matchNames: false, matchAltNames: false, matchAliases: false };
    const rows = new Map<string, { type: string; position: 'predicate' | 'event'; kind: string; count: number; example: string }>();
    function add(position: 'predicate' | 'event', type: string, example: string) {
        const key = position + ':' + type;
        const row = rows.get(key) ?? { type, position, kind: task_condition_kind(type, position), count: 0, example };
        row.count++;
        rows.set(key, row);
    }
    const tasks = genshindb.tasks('names', options);
    const npcs = genshindb.npcs('names', options);
    assert(tasks?.length && npcs?.length, 'Expected task and NPC catalogues in the selected snapshot');
    for (const task of tasks) {
        for (const step of task.steps) for (const field of ['finishConditions', 'failConditions'] as const)
            for (const condition of step[field]) add('event', condition.type, `task ${task.id}, step ${step.id}/${field}`);
        for (const talk of task.talks) for (const condition of talk.beginConditions.conditions)
            add('predicate', condition.type, `task ${task.id}, talk ${talk.id}`);
    }
    for (const npc of npcs) for (const talk of npc.talks) for (const condition of talk.beginConditions.conditions)
        add('predicate', condition.type, `npc ${npc.id}, talk ${talk.id}`);
    const list = [...rows.values()].sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
    const missing = list.filter(row => row.kind === 'unmapped');
    if (process.argv.includes('--all')) console.table(list);
    else if (missing.length) console.table(missing);
    console.log(`${tasks.length} tasks, ${npcs.length} NPCs; ${list.length} distinct (position, type) pairs, ${missing.length} unmapped. Use --all for counts and examples.`);
    if (missing.length) process.exitCode = 1;
    if (deep) {
        const { check_task_conversion } = await import('./check_task_conversion.js');
        if (check_task_conversion(tasks, npcs)) process.exitCode = 1;
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
