import type { CatalogueAdapter } from '../types';
import { collectAliased, issue } from './narrative_helpers';

const excluded = new Set(['weapon', 'artifact', 'book']);

const adapter: CatalogueAdapter = {
    category: 'readables', file: 'readables.js', folders: ['documents'],
    markVersionSections: true,
    collect: context => collectAliased(context, 'documents', 'Document', (record, result) => {
        const kind = record.english.documentKind;
        if (kind !== record.chinese.documentKind) {
            issue(result, record, '中英文阅读物归属不一致，未自动追加');
            return false;
        }
        if (kind === 'standalone') return true;
        if (typeof kind === 'string' && excluded.has(kind)) return false;
        issue(result, record, kind === undefined ? '上游缺少阅读物归属，请重新生成 documents 后再追加'
            : `未处理的阅读物归属：${String(kind)}，未自动追加`);
        return false;
    }),
};
export default adapter;
