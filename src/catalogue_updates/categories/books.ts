import type { AdapterResult, CatalogueAdapter } from '../types';
import { aliases, literalStrings, proposal } from './classic_helpers';
import { bookCatalogueOrder } from './catalogue_order';

const adapter: CatalogueAdapter = {
    category: 'books', file: 'books.js', folders: ['books'],
    ordering: bookCatalogueOrder,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        const maintained = new Set(literalStrings(context.directory));
        for (const record of context.records('books')) {
            // BookData requires an exact alias, including upstream's -01 duplicate suffixes.
            const sourceAliases = [...new Set(aliases(record.english))];
            if (sourceAliases.some(alias => context.contains(alias) || maintained.has(alias))) continue;
            const filenames = sourceAliases.filter(alias => /^[a-z0-9][a-z0-9_-]*$/.test(alias)
                && aliases(record.chinese).includes(alias));
            if (filenames.length !== 1) {
                result.issues.push({ source: record.identity, version: record.english.version, reason: '书籍缺少唯一的中英共有上游文件别名，不能按标题猜测卷册 ID' });
                continue;
            }
            const entry = proposal(context, result, record, [], filenames[0]);
            if (entry) result.entries.push(entry);
        }
        return result;
    },
};
export default adapter;
