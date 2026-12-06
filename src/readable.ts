import { create_page, export_category } from '~/utils/page';
import { catalogue_periods, newest_period_first } from '~/utils/catalogue_periods';

import { DocumentData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { ExportDocument, ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import readable_list from "~/data/readables";

export function get_readable(id: string, name: string, lang: Lang): ExportDocument<'readable'> {
    const document_data = DocumentData.get_document(name, lang);

    const res: ExportDocument<'readable'> = {
        name: document_data.name,
        content: document_data.content.map((text, index) => ConvertRaw.process_inline_images(
            text,
            `readable/${id}/${id}_content_${index}`
        )),
    };

    return res;
}

export function get_readable_list(lang: Lang): ExportPages<'readable'> {
    const periods = catalogue_periods('readables');
    return newest_period_first(Object.entries(readable_list), ([id]) => periods.get(id)).map(([id, name]) => {
        const document_data = DocumentData.get_document(name, lang);
        return create_page({ id, name: document_data.name });
    });
}

export function gen_readable(lang: Lang, path: string) {
    export_category<'readable'>(path, get_readable_list(lang), Object.entries(readable_list).map(([id, name]) => ({
        id, data: get_readable(id, name, lang),
    })));
}
