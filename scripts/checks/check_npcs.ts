import assert from 'node:assert/strict';
import fs from 'node:fs';
import genshindb from '../../src/utils/genshin';
import type { ExportDocument, ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import { get_output_root } from '../../src/utils/output';
import directory from '../../src/data/npcs';
import { NpcData } from '../../src/utils/data';
import { npc_birth_location } from '../../src/utils/map_page_locations';
const input = get_output_root();
type Npc = ExportDocument<'npc'>;

for (const lang of ['zh_hans', 'en'] as const) {
    const read = (file: string) => JSON.parse(fs.readFileSync(`${input}/${lang}/npc/${file}.json`, 'utf8'));
    const pages: ExportPages<'npc'> = read('pages');
    const ids = new Set(JSON.parse(fs.readFileSync(`${input}/common/npc/ids.json`, 'utf8')));
    assert.equal(pages.length, ids.size);
    assert(pages.length > 1800);
    let positioned = 0;
    const by_source_id = new Map<number, { npc: Npc; raw: ReturnType<typeof NpcData.get_npc> }>();
    const by_page_id = new Map<string, ReturnType<typeof NpcData.get_npc>>();
    const talk_key = (raw: ReturnType<typeof NpcData.get_npc>, id: number) => String(raw.talks.findIndex(talk => talk.id === id) + 1);
    for (const page of pages) {
        assert(ids.has(page.id));
        const npc: Npc = read(`items/${page.id}`);
        const raw = NpcData.get_npc((directory as Record<string, string>)[page.id]!, lang);
        assert(!by_source_id.has(raw.id), 'each NPC must have one maintained export key');
        by_source_id.set(raw.id, { npc, raw });
        by_page_id.set(page.id, raw);
        assert(!('steps' in npc) && !('npc_id' in npc));
        const expected = [...new Set(raw.birthPoints.map(point => npc_birth_location(point).map_link).filter(Boolean))];
        assert.deepEqual(npc.birth_points, expected.map(map_link => ({ map_link })));
        if (npc.birth_points.length) positioned++;
        if (lang === 'en') {
            const chinese: Npc = JSON.parse(fs.readFileSync(`${input}/zh_hans/npc/items/${page.id}.json`, 'utf8'));
            assert.deepEqual(npc.birth_points, chinese.birth_points);
        }
        for (const key of npc.entry_talks) assert(npc.talks[key]);
        for (const talk of Object.values(npc.talks)) {
            assert(!('source' in talk) && !('quest_id' in talk) && !('active_mode' in talk) && !('source_id' in talk));
            for (const key of talk.next_talks) assert(npc.talks[key]);
            for (const next of talk.initial_dialogs || []) assert(talk.dialogs[next.dialog]);
            for (const dialog of Object.values(talk.dialogs)) {
                for (const next of dialog.next_dialogs) assert(talk.dialogs[next.dialog]);
            }
        }
    }
    // These explicit groups and valid bodies are absent from NpcFreeTalkIndex.
    for (const [npc_id, talk_id] of [[7001, 6700101], [7002, 6700201]]) {
        const pair = by_source_id.get(npc_id!);
        assert(pair, `NPC ${npc_id} must not depend on free-talk index membership`);
        const { npc, raw } = pair;
        const talk = npc.talks[talk_key(raw, talk_id!)];
        assert(talk?.initial_dialogs?.length, `NPC ${npc_id} must retain its explicit initial dialogue`);
        assert(npc.entry_talks.some(key => npc.talks[key] === talk));
    }
    const timmie: Npc = read('items/timmie');
    assert.equal(timmie.title, null);
    assert.equal(timmie.birth_points.length, 1);
    assert.equal(timmie.birth_points[0]!.map_link, '[[iw:map/teyvat?x=2184.87890625&z=-1016.6090087890625]]');
    const rawTimmie = by_page_id.get('timmie')!;
    const greeting = timmie.talks[talk_key(rawTimmie, 6156701)]!;
    assert.deepEqual(greeting.next_talks.map(key => rawTimmie.talks[key - 1]!.id),
        [6156706, 6156707, 7070601, 6156705, 6156702, 6156703, 6156704]);
    const wheat = timmie.talks[talk_key(rawTimmie, 7070601)];
    assert(wheat);
    const sara: Npc = read('items/sara');
    assert.equal(sara.title, lang === 'zh_hans' ? '「猎鹿人」侍应生' : 'Waitress, Good Hunter');
    const takeout = sara.talks[talk_key(by_page_id.get('sara')!, 41701)]!;
    assert.equal(takeout.dialogs[takeout.initial_dialogs![0]!.dialog]!.role, 'select');
    const charles: Npc = read('items/charles-v1.x');
    assert.equal(by_page_id.get('charles-v1.x')?.birthPoints[0]?.roomId, 1);
    assert.deepEqual(by_page_id.get('li_dang')?.birthPoints.flatMap(point => point.suiteIds || []), [2, 3, 4, 5, 6]);
    assert.deepEqual(by_page_id.get('bosu')?.birthPoints[0]?.platform, { groupId: 133101350, configId: 350001 });
    assert.deepEqual(read('items/bosu').birth_points, []);
    assert.deepEqual(read('items/troubled_telfair').birth_points, []);
    assert(read('items/viktor').birth_points.every((point: Npc['birth_points'][number]) => !('raw_conditions' in point)));
    assert.equal(charles.title, lang === 'zh_hans' ? '「天使的馈赠」酒保' : "Bartender, Angel's Share");
    const shop = charles.talks[talk_key(by_page_id.get('charles-v1.x')!, 6146501)]!;
    assert(Object.values(shop.dialogs).some(dialog => dialog.actions?.some(action => action.type === 'shop')));
    console.log(`${lang}: ${pages.length} NPCs, ${positioned} with coordinates; birth points, graph references, menu order, quest body and shop passed`);
}
const by_id = genshindb.npcs('1567', { matchIds: true })!;
assert.equal(by_id.id, 1567);
assert.equal(genshindb.npcs('NPC 1567', { matchAliases: true })!.id, by_id.id);
assert.equal(genshindb.npcs('Timmie')!.id, by_id.id);
assert.equal(genshindb.npcs('NPC 2078', { matchAliases: true })!.id, 2078);
const unindexed = genshindb.npcs('NPC 7001', { matchAliases: true })!;
assert.equal(unindexed.id, 7001);
assert.equal(unindexed.source.group, 'BinOutput/Talk/NpcGroup/7001.json');
assert(!('resource' in unindexed.source), 'missing index resources must not be fabricated');
console.log('NPC name, alias, ID and duplicate-name queries passed');
