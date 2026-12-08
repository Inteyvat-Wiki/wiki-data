'use strict';

const { PUBLISHED_LANGUAGE_CODES } = require('@inteyvat-wiki/wiki-contracts/language');
const { Language } = require('@inteyvat-wiki/genshin-db');

// The snapshot uses game file codes; genshin-db queries and catalogues use names.
const sources = {
    zh_hans: ['CHS', Language.ChineseSimplified],
    zh_hant: ['CHT', Language.ChineseTraditional],
    de: ['DE', Language.German],
    en: ['EN', Language.English],
    es: ['ES', Language.Spanish],
    fr: ['FR', Language.French],
    id: ['ID', Language.Indonesian],
    it: ['IT', Language.Italian],
    ja: ['JP', Language.Japanese],
    ko: ['KR', Language.Korean],
    pt: ['PT', Language.Portuguese],
    ru: ['RU', Language.Russian],
    th: ['TH', Language.Thai],
    tr: ['TR', Language.Turkish],
    vi: ['VI', Language.Vietnamese],
};

// Fail before extraction if the installed contracts package still publishes a
// subset or if the installed database is missing any expected language.
if (PUBLISHED_LANGUAGE_CODES.length !== Object.keys(sources).length
    || PUBLISHED_LANGUAGE_CODES.some(locale => !Object.hasOwn(sources, locale) || !sources[locale][1])) {
    throw new Error('Wiki-data requires wiki-contracts and genshin-db with all 15 published game languages');
}

/** @param {import('@inteyvat-wiki/wiki-contracts/language').LocaleCode} locale */
function sourceLanguage(locale) { return sources[locale][1]; }
/** @param {import('@inteyvat-wiki/wiki-contracts/language').LocaleCode} locale */
function gameLanguageCode(locale) { return sources[locale][0]; }

module.exports = { PUBLISHED_LANGUAGE_CODES, sourceLanguage, gameLanguageCode };
