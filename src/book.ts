import { create_page, export_category, grouped_entries } from '~/utils/page';
import type { Book as RawBook } from '@inteyvat-wiki/genshin-db';

import { BookData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import { message, type ExportDocument, type ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import book_list from "~/data/books";
import book_set_ids from "~/data/book_set_ids";

export function get_book(name: string, lang: Lang): ExportDocument<'book'> {
    const book_data = BookData.get_book(name, lang);

    const res: ExportDocument<'book'> = {
        name: book_data.name,
        icon: ConvertRaw.get_images_url(book_data.images.filename_icon, `book/${name}/${name}_icon`),
        star: null,
        type: null,
        info: [
            {
                title: message('book.collection'),
                description: book_data.setName,
                type: 'description',
            },
            {
                title: message('book.description'),
                description: book_data.description,
                type: 'description',
            },
            {
                title: null,
                description: ConvertRaw.process_inline_images(book_data.content, `book/${name}/${name}_content`),
                type: 'text',
            },
        ],
    };

    return res;
}

type BookGroup = { id: string; setId: number; name: string; items: string[] };
type BookSource = { filename: string; data: Pick<RawBook, 'setId' | 'setName' | 'sortOrder' | 'codexId'> };

export function get_book_groups(books: BookSource[] = book_list.map((filename: string) => ({
    filename, data: BookData.get_book(filename, 'en'),
})), pageIds: Readonly<Record<number, string>> = book_set_ids): BookGroup[] {
    const ordered_books = [...books].sort((a, b) =>
        (a.data.sortOrder ?? Infinity) - (b.data.sortOrder ?? Infinity) || a.data.codexId - b.data.codexId);
    const collections = new Map<number, Omit<BookGroup, 'id'>>();
    const item_ids = new Set<string>();
    for (const { filename, data } of ordered_books) {
        if (data.setId === undefined || !data.setName) throw new Error(`Missing book collection: ${filename}`);
        if (item_ids.has(filename)) throw new Error(`Duplicate book data ID: ${filename}`);
        item_ids.add(filename);
        let group = collections.get(data.setId);
        if (!group) {
            group = { setId: data.setId, name: data.setName, items: [] };
            collections.set(data.setId, group);
        }
        if (group.name !== data.setName) throw new Error(`Inconsistent collection name: ${data.setId}`);
        group.items.push(filename);
    }

    const groups: BookGroup[] = [];
    const page_ids = new Set(item_ids);
    for (const group of collections.values()) {
        // Reserve a stable URL even for a newly collected set with no authored slug yet.
        const id = pageIds[group.setId] ?? `book_set-${group.setId}`;
        if (page_ids.has(id)) throw new Error(`Book collection page ID collision: ${group.setId}/${id}`);
        page_ids.add(id);
        groups.push({ id, ...group });
    }
    return groups;
}

export function get_book_list(lang: Lang): ExportPages<'book'> {
    const page_entries = grouped_entries(get_book_groups().map(({ id, items }) => ({
        id, items, grouped: true,
    })));
    return page_entries.map(entry => {
        const id = entry.items.at(-1)!;
        const book_data = BookData.get_book(id, lang);
        return create_page({
            id: entry.id,
            name: entry.show ? book_data.setName : book_data.name,
            icon: ConvertRaw.get_images_url(book_data.images.filename_icon, `book/${id}/${id}_icon`),
            set: book_data.setName,
        }, entry);
    });
}

export function gen_book(lang: Lang, path: string) {
    export_category<'book'>(path, get_book_list(lang), book_list.map((id: string) => ({
        id, data: get_book(id, lang),
    })));
}
