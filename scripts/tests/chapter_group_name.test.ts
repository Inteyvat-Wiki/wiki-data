import assert from 'node:assert/strict';
import test from 'node:test';
import { LANGUAGE_CODES, type LanguageCode } from '@inteyvat-wiki/wiki-contracts/language';
import { chapter_group_name } from '../../src/chapter_group_name';

const group = (id: string) => ({ id, type: 'story_quests' } as const);
const common_ids = [
    'muskets_and_roses', 'homeward_he_who_caught_the_wind', 'questioning_melusine_and_answering_machine',
    'lost_holy_city_and_the_millennium_seeker', 'witchs_homework',
];
const partial_id = 'her_palace_collapses_into_the_blizzard';
const reference = (id: string) => ({ $t: `exported.ingame.chapter_name.${id}` });
const number_names: Record<LanguageCode, string> = {
    de: 'Titel — 1. Akt', en: 'Titel: First Gift', es: 'Titel (pág. 2)', fr: 'Titel : Acte II',
    id: 'Titel — Hari Ke-2', it: 'Titel - Capitolo finale', ja: 'Titel・第一幕', ko: 'Titel·제1막',
    pt: 'Titel — Capítulo Final', ru: 'Titel. Глава II', th: 'Titel - ตอนที่หนึ่ง', tr: 'Titel 1. Gün',
    vi: 'Titel — Màn I', zh_hans: 'Titel·第一节', zh_hant: 'Titel·第一節',
};

test('emit whole-value references only for overrides available in the source language', () => {
    for (const lang of LANGUAGE_CODES) {
        const chapters = [{ name: 'Upstream chapter name', numberName: number_names[lang] }];
        for (const id of common_ids) assert.deepEqual(chapter_group_name(group(id), chapters, lang), reference(id));
        assert.deepEqual(chapter_group_name(group(partial_id), chapters, lang),
            lang === 'en' || lang === 'zh_hans' ? reference(partial_id) : 'Titel', lang);
        assert.equal(chapter_group_name(group('no_override'), chapters, lang), 'Titel', lang);
        assert.equal(chapters[0]!.name, 'Upstream chapter name');
    }
});

test('preserve upstream title selection and leave literal game text alone', () => {
    const raw = "{M#A}{F#B} · $t('exported.ingame.mate_name') <game>";
    assert.equal(chapter_group_name({ id: common_ids[0]!, type: 'archon_quests' },
        [{ name: raw, numberName: 'Extractable — Act I' }], 'en'), raw);
    const entry = group('no_override');
    assert.equal(chapter_group_name(entry, [
        { name: 'First name — Act I' }, { numberName: '· Later number — Chapter II', name: 'Other' },
    ], 'en'), 'Later number');
    assert.equal(chapter_group_name(entry, [{ name: 'From name — Chapter II' }], 'en'), 'From name');
    assert.equal(chapter_group_name(group(partial_id), [{ name: raw }], 'ja'), raw);
    assert.equal(chapter_group_name(entry, [], 'ja'), entry.id);
});
