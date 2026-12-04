import type { LanguageCode } from '@inteyvat-wiki/wiki-contracts/language';

// Ordered rules for extracting a group name from upstream numberName/name.
// Capture group 1 is the title. These are game-data parsers, not UI messages.
export const chapter_group_name_patterns = {
    de: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Teil|Kapitel|Seite)\s*(?:[IVXLCDM]+|\d+)|(?:[IVXLCDM]+|\d+)\.\s*(?:Akt|Tag|Runde)|Tag\s*\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Das\s+)?(?:erste|zweite|dritte)\s+Geschenk|(?:Erstes|Zweites|Drittes)\s+Gedicht|(?:Erster|Zweiter|Nachfolgender|Letzter)\s+Abend)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Prolog|Epilog|Nachwort|Finale|Coda|Ouvertüre|Endspiel|Chaos|Krise)$/i,
    ],
    en: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Act|Part|Chapter|Day|Round|Page|Volume)\s+(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:First|Second|Third|Fourth|Fifth)\s+(?:Gift|Night|Stanza|Movement|Leg)|After-Night|Final Night)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Prologue|Epilogue|Afterword|Appendix|Conclusion|Final Chapter|Glorious Finale|Finale|Clamor|Crisis|Prelude)$/i,
    ],
    es: [
        /^(.+?)\s*\((?:[IVX]+|\d+)\)$/i,
        /^(.+?)\s*\(pág\.\s*\d+\)$/i,
        /^(.+?)\s*\((?:Introducción|Nudo|Desenlace)\)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:acto|parte|capítulo|día|pág\.)\s*(?:[IVX]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVX]+|\d+)\)?$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Primer|Segundo|Tercer)\s+regalo|(?:primera|segunda|última)\s+noche|tras\s+la\s+noche)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Introducción|Nudo|Desenlace|Prólogo|Epílogo|Apéndice|Final|gran final|obertura|Alboroto|Crisis)$/i,
    ],
    fr: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Acte|Chapitre|Jour|Page)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:1er|2e|3e)\s+mouvement|(?:1e|2e|dernière)\s+nuit|(?:Premier|Deuxième|Troisième)\s+cadeau|après-nuit)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Prologue|Épilogue|Annexe|Conclusion|Final|Prélude|Préambule|Encore|Répétition|Clameur|Crise|Corps)$/i,
    ],
    id: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Bag\.?|Bagian|Chapter|Halaman)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Hari\s+Ke-?\d+|[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Gerakan\s+(?:Pertama|Kedua|Ketiga)|Pertama|Kedua|Ketiga)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Awalan|Epilog|Prolog|Pendahuluan|Lampiran|Lanjutan|Terakhir|Akhir|Final|Kericuhan|Krisis)$/i,
    ],
    it: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)Capitolo\s+finale$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Atto|Parte|Capitolo|Pagina|giorno)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:\d+º\s*turno|[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Primo|Secondo|Terzo)\s+(?:dono|movimento)|(?:Prima|Seconda|Terza|Ultima)\s+(?:notte|strofa))$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Prologo|Epilogo|Appendice|Conclusione|Finale|Finale glorioso|Preludio|Inizio|Clamore|Crisi|Dopo la notte)$/i,
    ],
    ja: [
        /^(.+?)(?:[·・]|\s+)(?:第[一二三四五六七八九十零百\d]+(?:幕|章|回|ラウンド|首)|其の[一二三四五六七八九十零百]+)$/i,
        /^(.+?)(?:[·・]|\s+)(?:[一二三四五六七八九十]日目|プレゼント\d+|[IVXLCDM]+|\d+)$/i,
        /^(.+?[！!?？])(?:\d+ページ目|おまけページ)$/i,
        /^(.+?)(?:[·・]|\s+)(?:序章|序曲|最終章|終章|エピローグ|後日談|始夜|中夜|後夜|終夜|騒動|危機|終局|上|中|下)$/i,
    ],
    ko: [
        /^(.+?)(?:·|\s+)(?:제\d+[막장]|\d+장|[IVXLCDM]+)$/i,
        /^(.+?)(?:·|\s+)(?:(?:첫|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*번째(?:\s+(?:선물|턴))?|(?:첫째|둘째|셋째|넷째|다섯째|마지막)\s+날)$/i,
        /^(.+?)(?:·|\s+)(?:서곡|프롤로그|종막|종장|후일담|피날레|부록|결말|마지막 장|위기|혼란|상|중|하)$/i,
    ],
    pt: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)Capítulo\s+Final$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Ato|Parte|Capítulo|Dia|Página)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Primeiro|Segundo|Terceiro)\s+(?:Movimento|Presente))$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Prólogo|Epílogo|Apêndice|Conclusão|Final|Final Glorioso|Prelúdio|Início|Amanhecer|Escurecer|Após a Noite|Noite Adentro|Clamor|Crise)$/i,
    ],
    ru: [
        /^(.+?)(?:\s*[.:\-–—]\s*|\s+)(?:Глава|Акт|Часть|День|Страница)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[.:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[.:\-–—]\s*|\s+)(?:(?:Первый|Второй|Третий)\s+подарок|(?:Первая|Вторая|Третья|Последняя)\s+(?:ночь|строфа)|После ночи)$/i,
        /^(.+?)(?:\s*[.:\-–—]\s*|\s+)(?:Пролог|Эпилог|Послесловие|Финал|Последняя глава|Приложение|Увертюра|Беспорядок|Бедствие)$/i,
    ],
    th: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:ฉากที่[-\s]*\d+|บทที่\s*\d+|ตอนที่\s*\d+|วันที่\s*\d+|รอบที่\s*\d+|หน้าที่\s*\d+|ของขวัญชิ้นที่\s*\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:ตอนที่(?:หนึ่ง|สอง|สาม)|[IVXLCDM]+|\d+|\([IVXLCDM]+\))$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:อารัมภบท|บทส่งท้าย|บทสุดท้าย|ฉากส่งท้าย|ฉากสุดท้าย|ภาคผนวก|เรื่องราวภายหลัง|คืนแรก|คืนถัดมา|คืนส่งท้าย|คืนสุดท้าย|ความวุ่นวาย|วิกฤติ)$/i,
    ],
    tr: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Sahne|Bölüm|Sayfa)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+|(?:[IVXLCDM]+|\d+)\.\s*(?:Bölüm|Gün|Tur))$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:(?:Birinci|İkinci|Üçüncü)\s+Bölüm|(?:İlk|İkinci|Üçüncü)\s+(?:Hediye|Kıta|Gece|Ayak)|Kapanıştan Sonraki Gece|Son Gece)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Başlangıç|Son Bölüm|Son Söz|Ek|Final|Sonuç|İhtişamlı Bir Kapanış|Velvele|Kriz)$/i,
    ],
    vi: [
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Màn|Chương|Ngày|Trang|Hiệp|Kỳ)\s*(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:[IVXLCDM]+|\d+)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Món Quà (?:Đầu Tiên|Thứ Hai|Thứ Ba)|Đêm (?:Đầu Tiên|Kế Tiếp|Sau Đó|Cuối Cùng)|Đầu Tiên|Thứ Hai|Thứ Ba|Một|Hai|Ba)$/i,
        /^(.+?)(?:\s*[:\-–—]\s*|\s+)(?:Mở Đầu|Dạo Đầu|Kết Thúc|Lời Kết|Chương Cuối|Phụ Lục|Trận Cuối|Cuối|Cuối Cùng|Hỗn Loạn|Nguy Cơ|Chuyện Sau Đó|Sau Đó|Kế Tiếp)$/i,
    ],
    zh_hans: [
        /^(.+?)(?:[·・]|\s+)(?:第(?:[一二三四五六七八九十零百]+|\d+)(?:幕|章|节|回合|回|天|首|份礼物)|其[一二三四五六七八九十零百]+)[！!]?$/i,
        /^(.+?[！!?？])(?:第(?:[一二三四五六七八九十零百]+|\d+)(?:幕|章|节|回合|回|天|页)|其[一二三四五六七八九十零百]+)$/i,
        /^(.+?)(?:[·・]|\s+)(?:序章|序曲|序奏|终章|尾声|幕间|后日谈|事后|终局|附录页|始夜|继夜|后夜|终夜|纷扰|危机|上|中|下)$/i,
        /^(.+?[！!?？])(?:附录页)$/i,
    ],
    zh_hant: [
        /^(.+?)(?:[·・]|\s+)(?:第(?:[一二三四五六七八九十零百]+|\d+)(?:幕|章|節|回合|回|天|首|份禮物)|其[一二三四五六七八九十零百]+)[！!]?$/i,
        /^(.+?[！!?？])(?:第(?:[一二三四五六七八九十零百]+|\d+)(?:幕|章|節|回合|回|天|頁)|其[一二三四五六七八九十零百]+)$/i,
        /^(.+?)(?:[·・]|\s+)(?:序章|序曲|序奏|終章|尾聲|幕間|後日談|事後|終局|附錄頁|始夜|繼夜|後夜|終夜|紛擾|危機|上|中|下)$/i,
        /^(.+?[！!?？])(?:附錄頁)$/i,
    ],
} satisfies Record<LanguageCode, readonly RegExp[]>;
