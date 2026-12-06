import assert from 'node:assert/strict';
import test from 'node:test';
import type { MiscRecord } from '@inteyvat-wiki/genshin-db';
import { convert_misc_records } from '../../src/misc';

test('Graeae export keeps the full message and reply graph but omits the upstream preview', () => {
    const record: MiscRecord = { id: 'graeae_message-1', type: 'graeae_message', name: 'Topic',
        description: '', order: 0, show: true, sections: [], images: [], relations: [],
        source: { table: 'Fixture', id: '1', hashes: [] },
        message_thread: { initial: ['line'], nodes: [
            { id: 'line', kind: 'TEXT', text: 'The full original message', preview: 'The preview', next: ['reply'] },
            { id: 'reply', kind: 'OPTION', text: 'Reply', next: [] },
        ] } };
    const { files } = convert_misc_records([record], 'en', { graeae_message: { topic: record.id } });
    assert.deepEqual(files[0]?.data.message_thread, { initial: ['line'], nodes: [
        { id: 'line', kind: 'text', text: 'The full original message', next: ['reply'] },
        { id: 'reply', kind: 'option', text: 'Reply', next: [] },
    ] });
    assert.equal(record.message_thread?.nodes[0]?.preview, 'The preview');
});
