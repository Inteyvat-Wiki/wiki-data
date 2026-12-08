import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gameLanguageCode } from '../../src/utils/language.cjs';
import { pipeline_config } from '../../src/utils/config';
import { get_task_subtitles, task_subtitle_placements } from '../../src/utils/task_subtitles';

// Scope the read guard to assembly, after opening the DB snapshot. Raw table paths
// are allowed as provenance in output, never as filesystem reads by the Wiki.
export function guard_subtitle_reads() {
    const read = fs.readFileSync;
    fs.readFileSync = ((file: any, ...args: any[]) => {
        const name = String(file).replaceAll('\\', '/');
        assert(!/(?:^|\/)(?:ExcelBinOutput|BinOutput|TextMap)\/|GenshinData-scripts\/config\.json/i.test(name),
            'Wiki task export attempted to read source input: ' + name);
        if (/\.(?:luac|lua)$/i.test(name)) {
            const relative = path.relative(pipeline_config.resources.luaRoot, path.resolve(name));
            assert(!relative.startsWith('..' + path.sep) && !path.isAbsolute(relative), 'Unexpected Lua root: ' + name);
        }
        return (read as any)(file, ...args);
    }) as typeof fs.readFileSync;
    return () => { fs.readFileSync = read; };
}

export function check_task_subtitles(kind: 'narration' | 'bubble') {
    const restore = guard_subtitle_reads();
    try {
        for (const lang of ['zh_hans', 'en'] as const) {
            if (kind === 'bubble') {
                const {bubbles} = get_task_subtitles(2017, new Map([[201711, 11], [201713, 13], [201715, 15]]), lang);
                const bubble = Object.values(bubbles).find(item => item.dialog_id === 20179902);
                assert(bubble?.dialog);
                assert.equal(bubble.step, 11);
                assert.equal(bubble.npc_id, 12260);
                assert.equal(bubble.dialog_speaker?.id, '12139');
                assert.equal(bubble.dialog.content, lang === 'zh_hans' ? '好像是神像那边…' : '...Over by the statue...');
                assert.deepEqual(bubble.parameters, [5, true, 2, 3, true]);
                assert.deepEqual(bubble.dialog.next_dialogs, []);
                const clears = Object.values(bubbles).filter(item => item.action === 'clear_task');
                assert.deepEqual(clears.map(item => item.step).sort((a,b) => a-b), [11, 13, 15]);
                assert(clears.every(item => item.event === 'start' && item.source.endsWith(':0_15:17') && !item.dialog));
                const shared = Object.values(get_task_subtitles(398, new Map([[39801, 1]]), lang).bubbles)
                    .filter(item => item.action === 'create');
                assert.deepEqual(shared.map(item => { assert(item.action === 'create'); return item.npc_id; }).sort((a,b) => a-b), [140901, 142901]);
                assert(shared.every(item => item.dialog_id !== 3980305));
                const roleless = Object.values(get_task_subtitles(20001, new Map([[2000101, 1], [2000102, 2]]), lang).bubbles)
                    .filter(item => item.dialog_id === 200080501);
                assert.equal(roleless.length, 2);
                assert(roleless.every(item => item.npc_id === 140301 && item.dialog && item.dialog_speaker === undefined));
            } else {
                const {narrations} = get_task_subtitles(76202, new Map([[7620210, 10]]), lang);
                const expected = lang === 'zh_hans' ? '…茶还是温的呢。嗯，真美味。'
                    : "...And look, the tea's still nice and warm. Mmm, just right, in fact!";
                assert(Object.values(narrations).some(item => Object.values(item.dialogs).some(line => line.content === expected)));
                for (const [id, item] of Object.entries(narrations)) {
                    assert.equal(item.step, 10); assert(id.startsWith(item.event + ':10:'));
                }
            }
            assert.deepEqual(get_task_subtitles(2017, new Map(), lang), {narrations: {}, bubbles: {}});
        }
        console.log('Bilingual task ' + kind + ' checks passed.');
    } finally { restore(); }
}

/** Optional migration oracle: a saved pre-migration export directory (CHS/EN), never raw source files. */
export function compare_subtitle_baseline(directory: string) {
    const restore = guard_subtitle_reads();
    try {
        const n = task_subtitle_placements('narration'), b = task_subtitle_placements('speech_bubble');
        for (const lang of ['zh_hans', 'en'] as const) {
            const baseline = JSON.parse(fs.readFileSync(path.join(directory, gameLanguageCode(lang), 'tasksubtitles.json'), 'utf8'));
            assert(Object.keys(baseline).length && Object.entries(baseline).every(([key, row]: [string, any]) =>
                String(row.id) === key && row.narrations && row.bubbles), 'Expected a pre-migration quest-keyed subtitle export');
            const quests = new Set([...Object.keys(baseline).map(Number), ...n.keys(), ...b.keys()]);
            let narrations = 0, bubbles = 0, nonempty = 0;
            for (const quest of quests) {
                const steps = new Map([...(n.get(quest) || []), ...(b.get(quest) || [])].map(e => [e.step, e.step]));
                const result = get_task_subtitles(quest, steps, lang);
                for (const field of ['narrations', 'bubbles'] as const) {
                    assert.deepEqual(result[field], baseline[quest]?.[field] ?? {}, lang + ' Quest ' + quest + ' ' + field);
                }
                narrations += Object.keys(result.narrations).length; bubbles += Object.keys(result.bubbles).length;
                if (Object.keys(result.narrations).length || Object.keys(result.bubbles).length) nonempty++;
            }
            console.log({lang, nonempty, narrations, bubbles, differences: 0});
        }
    } finally { restore(); }
}
