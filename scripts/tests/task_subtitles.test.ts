import test from 'node:test';
import assert from 'node:assert/strict';
import type { TaskSubtitleRecord } from '@inteyvat-wiki/genshin-db';
import { assembleSubtitles, publishSubtitles } from '../../src/assembly/subtitles';
import { SubtitleTables } from '../../src/assembly/subtitles/tables';
import type { LuaCall, Placement, Placements } from '../../src/assembly/subtitles/task_lua';

// Exercise the migrated static interpreter, including failure/retry and callback rules.
require('../../src/assembly/subtitles/check_narration');
require('../../src/assembly/subtitles/check_bubbles');

function fixture() {
    const source = 'BinOutput/Talk/Quest/21.json';
    const row: TaskSubtitleRecord = {id: 1, name: 'subtitle-tables-1', kind: 'subtitle_tables',
        groups: {21: [{source: 'BinOutput/Talk/Quest/10102833688084335514.json', type: 'NARRATOR', dialogIds: [99]},
            {source, type: 'NARRATOR', dialogIds: [40, 41]}]},
        dialogs: {40: [{source, listIndex: 0, contentHashes: [80], role: {type: 'TALK_ROLE_NPC', id: '1'}}],
            41: [{source, listIndex: 1, contentHashes: [81]}]},
        reminders: {51: {contentHash: 80, speakerHash: 82, nextReminderId: 52, showTime: 2},
            52: {contentHash: 81, nextReminderId: 51}},
        npcNameHashes: {1: 82, 2: 83}, textMap: {80: '甲', 81: '乙', 82: '说话人', 83: '挂载者'}};
    const en = {...row, textMap: {80: 'A\\nB', 81: 'C', 82: 'Speaker', 83: 'Owner'}};
    const ja = {...row, textMap: {80: '日本語の台詞', 81: '次の台詞', 82: '話者', 83: '持ち主'}};
    const queried: string[] = [];
    const tables = new SubtitleTables((id, lang) => {
        queried.push(lang);
        return id === 1 ? lang === 'en' ? en : lang === 'ja' ? ja : lang === 'zh_hans' ? row : undefined : undefined;
    });
    return {row, en, tables, queried};
}
function placement(step: number, id: string, method: string, args: any[], extra: Partial<LuaCall> = {}): Placement {
    return {step, event: 'start', call: {id, method, args, guards: [], delay: 0, ...extra}};
}

test('Wiki joins table IDs to Lua calls without altering rows, translations or page-independent call identities', () => {
    const {row, en, tables} = fixture();
    const n = [placement(101, 'site', 'QuestNarratorTask', [{narratorId: 21}]),
        placement(102, 'site', 'ShowReminder', [52]), placement(102, 'reminder', 'ShowReminder', [51])];
    const b = [placement(102, 'bubble', 'CreateSpeechBubbleTask', [2, 40, true], {after: 'site',
        guards: [{id: 'lua:fixture.luac:0_1:7', description: '0_1:7', value: false}],
        callbacks: [{source: 'site', method: 'QuestNarratorTask', argument: 1, kind: 'narration_finish'}]}),
        placement(102, 'clear', 'ClearSpeechBubbleTask', [], {after: 'missing', delay_unknown: true})];
    const inputs: Placements = mode => new Map([[1, mode === 'narration' ? n : b]]);
    const before = JSON.stringify([row, en, n, b]);
    const {narrations, bubbles} = assembleSubtitles(inputs, tables, 1, new Map([[102, 7]]), 'en');
    assert.deepEqual(Object.keys(narrations), ['start:7:site', 'start:7:reminder']);
    // Legacy source-site precedence is independent of the subset of exported steps.
    assert.equal(narrations['start:7:site'].dialogs[1].content, 'A\nB');
    assert.deepEqual(narrations['start:7:site'].dialogs[1].next_dialogs, [{dialog: 2}]);
    assert.equal(narrations['start:7:reminder'].dialogs[1].duration, 2);
    assert.equal(Object.keys(narrations['start:7:reminder'].dialogs).length, 2, 'cyclic reminder ends once');
    const speech = bubbles['start:7:bubble'];
    assert(speech.action === 'create');
    assert.equal(speech.dialog_speaker?.id, '1');
    assert.equal(speech.dialog.speaker, 'Owner');
    assert.equal(speech.after, 'start:7:site');
    speech.callbacks![0].source = 'changed';
    assert.equal(bubbles['start:7:clear'].after_source, 'missing');
    assert.equal(bubbles['start:7:clear'].delay_unknown, true);
    const published = publishSubtitles({narrations, bubbles});
    const chinese = publishSubtitles(assembleSubtitles(inputs, tables, 1, new Map([[102, 7]]), 'zh_hans'));
    assert.deepEqual(Object.keys(published.narrations), Object.keys(chinese.narrations));
    assert.deepEqual(Object.keys(published.bubbles), Object.keys(chinese.bubbles));
    const visible = Object.values(published.bubbles).find(bubble => bubble.action === 'create')!;
    assert.equal(published.narrations[visible.after!]?.dialogs['1']?.content, 'A\nB');
    const guard = visible.conditions[0];
    assert(guard && typeof guard !== 'string');
    assert.match(guard.id, /^condition-[a-f0-9]{32}$/);
    assert.equal(guard.subtitle, '');
    assert.deepEqual(visible.conditions, Object.values(chinese.bubbles).find(bubble => bubble.action === 'create')?.conditions);
    for (const result of [...Object.values(published.bubbles), ...Object.values(published.narrations)]) {
        for (const field of ['source', 'api', 'callbacks', 'after_source', 'parameters', 'text_sources', 'dialog_speaker', 'npc_id', 'dialog_id']) {
            assert(!Object.hasOwn(result, field));
        }
    }
    assert(Object.keys(published.bubbles).every(key => /^bubble-[a-f0-9]{20}$/.test(key)));
    assert.equal(JSON.stringify([row, en, n, b]), before);
});

test('different locales never share a translation shard, but reuse the Chinese source identity', () => {
    const {tables, queried} = fixture();
    assert.equal(tables.bubble(40, 2, 'en')?.dialog.content, 'A\nB');
    const japanese = tables.bubble(40, 2, 'ja');
    assert.equal(japanese?.dialog.content, '日本語の台詞');
    assert.equal(japanese?.dialog.speaker, '持ち主');
    assert.equal(japanese?.dialog_speaker?.id, '1');
    assert.equal(tables.bubble(40, 2, 'en')?.dialog.speaker, 'Owner');
    assert.deepEqual(queried, ['zh_hans', 'en', 'ja']);
});

test('a missing translation cannot hide a conflict or create a partial chain', () => {
    const {row, tables} = fixture();
    row.dialogs[40].push({source: 'ExcelBinOutput/DialogExcelConfigData.json', contentHashes: [84]});
    row.textMap[84] = '不同';
    assert.equal(tables.bubble(40, 2, 'en'), undefined);
    delete row.textMap[81];
    assert.deepEqual(tables.chain(placement(101, 'site', 'QuestNarratorTask', [{narratorId: 21}]).call, 'zh_hans'), []);
    assert.throws(() => new SubtitleTables(() => undefined).bubble(40, 2, 'en'), /Missing tasksubtitles table shard/);
});
