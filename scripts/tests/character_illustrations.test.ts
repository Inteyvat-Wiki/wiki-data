import assert from 'node:assert/strict';
import test from 'node:test';
import illustrations from '../../src/data/character_illustrations';
import characters from '../../src/data/characters';

test('illustration sources are nonempty lists of unique Miyoushe or HoYoLAB article links', () => {
    const seen = new Set<string>();
    for (const [character, links] of Object.entries(illustrations)) {
        assert(links.length > 0, `Missing illustration source: ${character}`);
        for (const link of links) {
            assert.match(link, /^https:\/\/www\.(?:miyoushe\.com\/ys|hoyolab\.com)\/article\/\d+$/);
            assert(!seen.has(link), `Duplicate illustration source: ${link}`);
            seen.add(link);
        }
    }
});

test('the current character catalogue has illustration sources without duplicating traveler elements', () => {
    for (const character of characters) {
        const key = /^(aether|lumine)_/.test(character) ? 'traveler' : character;
        assert(Object.hasOwn(illustrations, key), `Missing illustration source entry: ${character}`);
        assert(illustrations[key]?.some(link => link.startsWith('https://www.miyoushe.com/')), `Missing original source: ${character}`);
    }
});

test('alternate character introductions are preserved as distinct articles', () => {
    assert(illustrations.mitya?.includes('https://www.miyoushe.com/ys/article/78513450'));
    for (const key of ['lyney', 'lynette', 'freminet', 'furina', 'columbina']) {
        for (const host of ['www.miyoushe.com', 'www.hoyolab.com']) {
            assert((illustrations[key]?.filter(link => new URL(link).hostname === host).length ?? 0) >= 2, `${key}/${host}`);
        }
    }
});

test('HoYoLAB title differences do not hide early character introductions', () => {
    const articles: Record<string, number> = {
        albedo: 107114, ganyu: 128725, xiao: 152836,
        hu_tao: 214649, rosaria: 273876, yanfei: 313519, eula: 362371,
        mitya: 46884007,
    };
    for (const [key, article] of Object.entries(articles)) {
        assert(illustrations[key]?.includes(`https://www.hoyolab.com/article/${article}`), key);
    }
});

test('links are grouped by platform with the original Miyoushe sources first', () => {
    for (const [key, links] of Object.entries(illustrations)) {
        const firstInternational = links.findIndex(link => new URL(link).hostname === 'www.hoyolab.com');
        if (firstInternational < 0) continue;
        assert(firstInternational > 0, key);
        assert(links.slice(firstInternational).every(link => new URL(link).hostname === 'www.hoyolab.com'), key);
    }
});

test('Kaeya holiday art is not mistaken for a Chongyun illustration source', () => {
    assert(illustrations.chongyun?.includes('https://www.miyoushe.com/ys/article/1259226'));
    assert(!Object.values(illustrations).flat().includes('https://www.miyoushe.com/ys/article/864552'));
});
