import { CatalogueDestinationError, CatalogueDocument } from './document';
import { compareVersions, versionParts } from './version';
import type { AdapterContext, CatalogueAdapter, CatalogueIssue, EntryProposal } from './types';
import { orderAdditions } from './ordering';

export interface CataloguePlan {
    category: string;
    file: string;
    baseline: string;
    before: string;
    after: string;
    additions: EntryProposal[];
    review: CatalogueIssue[];
    existing: number;
    notNewer: number;
}

export function planCatalogue(adapter: CatalogueAdapter, source: string, baseline: string, records: AdapterContext['records'],
    sourceIssues: CatalogueIssue[] = [], validate?: (entry: EntryProposal) => string | undefined): CataloguePlan {
    if (!versionParts(baseline)) throw new Error('Catalogue baseline must be a numeric major.minor version');
    const document = new CatalogueDocument(source, adapter.file);
    const context: AdapterContext = {directory: document.value, records, contains: value => document.literals.has(value),
        containsIn: (path, value) => document.scope(path).values.has(value)};
    const collected = adapter.collect(context);
    const plan: CataloguePlan = {category: adapter.category, file: adapter.file, baseline, before: source, after: source,
        additions: [], review: [...sourceIssues, ...collected.issues].filter(issue => !versionParts(issue.version, true) || compareVersions(issue.version!, baseline) > 0),
        existing: 0, notNewer: 0};
    const candidates: EntryProposal[] = [];
    for (const entry of collected.entries) {
        // Source identity wins over a manually renamed key. A new source sharing
        // somebody else's key is a collision, never an "already exported" match.
        let scoped: CatalogueDocument | undefined = document;
        if (typeof entry.value === 'number') {
            try { scoped = document.scope(entry.path); }
            catch (error) {
                if (!(error instanceof CatalogueDestinationError)) throw error;
                scoped = undefined; // A match in a different branch is not a match here.
            }
        }
        const known = entry.key !== undefined && (typeof entry.value === 'string' || typeof entry.value === 'number')
            ? scoped?.values.has(entry.value)
            : entry.matches.some(value => document.literals.has(value));
        if (known) { plan.existing++; continue; }
        if (!versionParts(entry.version, true)) {
            plan.review.push({source: entry.identity, reason: '缺少可比较的上游版本，未追加', ...(entry.version ? {version: entry.version} : {})});
            continue;
        }
        if (compareVersions(entry.version!, baseline) <= 0) { plan.notNewer++; continue; }
        if (entry.key === '__proto__') {
            plan.review.push({source: entry.identity, version: entry.version, reason: '不安全的目录 ID：__proto__'}); continue;
        }
        if (entry.key !== undefined && document.keys.has(entry.key)) {
            plan.review.push({source: entry.identity, version: entry.version, reason: `目录 ID 冲突：${entry.key}`}); continue;
        }
        try { document.container(entry.path); }
        catch (error) {
            if (!(error instanceof CatalogueDestinationError)) throw error;
            plan.review.push({source: entry.identity, version: entry.version, reason: `未维护目标分类：${entry.path.join('.')}`}); continue;
        }
        candidates.push(entry);
    }
    const keys = new Map<string, EntryProposal[]>();
    for (const entry of candidates) {
        const key = entry.key ?? JSON.stringify(entry.pageId ?? entry.value);
        const same = keys.get(key) || []; same.push(entry); keys.set(key, same);
    }
    for (const [key, same] of keys) {
        if (same.length > 1) for (const entry of same) plan.review.push({source: entry.identity, version: entry.version, reason: `新增条目 ID 冲突：${key}`});
        else {
            const entry = same[0]!, reason = validate?.(entry);
            if (reason) plan.review.push({source: entry.identity, version: entry.version, reason});
            else plan.additions.push(entry);
        }
    }
    plan.additions.sort((a, b) => compareVersions(a.version!, b.version!));
    const ordering = adapter.ordering?.(context, plan.additions);
    if (ordering) plan.additions = orderAdditions(plan.additions, ordering);
    plan.after = document.append(plan.additions, ordering, adapter.markVersionSections);
    return plan;
}
