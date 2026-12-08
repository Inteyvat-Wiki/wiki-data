import type { Language } from '@inteyvat-wiki/genshin-db';
import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';

export { PUBLISHED_LANGUAGE_CODES } from '@inteyvat-wiki/wiki-contracts/language';
export function sourceLanguage(locale: LocaleCode): Language;
export function gameLanguageCode(locale: LocaleCode): string;
