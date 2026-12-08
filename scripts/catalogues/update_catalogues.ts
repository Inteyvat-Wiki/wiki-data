import fs from 'node:fs';
import path from 'node:path';
import { adapters, manuallyReviewedFiles, planCatalogue, loadSource } from '../../src/catalogue_updates';
import { applyPlans, catalogueFile, readBaseline } from '../../src/catalogue_updates/files';
import { readMapReferenceConfig } from '../../src/catalogue_updates/map_reference_source';

function options(args: string[]) {
    const result = {apply: false, prepare: false, categories: [] as string[], config: undefined as string | undefined,
        mapSnapshot: undefined as string | undefined, mapCache: undefined as string | undefined, mapConfig: undefined as string | undefined,
        directory: path.resolve(__dirname, '../../src/data'), report: undefined as string | undefined};
    for (let index = 0; index < args.length; index++) {
        const flag = args[index];
        if (flag === '--apply') result.apply = true;
        else if (flag === '--prepare') result.prepare = true;
        else if (['--category', '--config', '--data-dir', '--report', '--map-reference-snapshot', '--map-reference-cache', '--map-reference-config'].includes(flag!)) {
            const value = args[++index];
            if (!value || value.startsWith('--')) throw new Error(`Missing value for ${flag}`);
            if (flag === '--category') result.categories.push(value);
            else if (flag === '--config') result.config = path.resolve(value);
            else if (flag === '--data-dir') result.directory = path.resolve(value);
            else if (flag === '--map-reference-cache') result.mapCache = path.resolve(value);
            else if (flag === '--map-reference-config') result.mapConfig = path.resolve(value);
            else if (flag === '--map-reference-snapshot') {
                if (!/^[a-f0-9]{64}$/.test(value)) throw new Error('Map reference snapshot must be a full snapshot ID');
                result.mapSnapshot = value;
            }
            else result.report = path.resolve(value);
        } else throw new Error(`Unknown option: ${flag}`);
    }
    if (result.mapCache && !result.mapSnapshot) throw new Error('--map-reference-cache requires --map-reference-snapshot');
    if (result.mapConfig && (result.mapCache || result.mapSnapshot)) throw new Error('Use either --map-reference-config or --map-reference-snapshot');
    return result;
}

async function main() {
    if (process.argv.slice(2).includes('--help')) {
        console.log('npm run catalogues:update -- [--category NAME] [--apply] [--config FILE] [--prepare] [--report FILE.json] [--data-dir DIR]\n'
            + 'Map reference migration: --category maps --map-reference-config OLD_CONFIG (tables + resources)\n'
            + '  or --map-reference-snapshot OLD_ID [--map-reference-cache DIR] (historical enriched snapshot)');
        console.log('Categories: ' + adapters.map(adapter => adapter.category).join(', '));
        return;
    }
    const args = options(process.argv.slice(2));
    if (args.report) {
        const relative = path.relative(args.directory, args.report);
        const outside = relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
        if (path.extname(args.report) !== '.json' || !outside)
            throw new Error('Report must be a JSON file outside the catalogue directory');
    }
    if (args.config) process.env.WIKI_DATA_CONFIG = args.config;
    // A catalogue preview uses an existing snapshot unless extraction is explicitly requested.
    process.env.WIKI_DATA_PREPARE = args.prepare ? '1' : '0';
    const selected = args.categories.length ? args.categories.map(category => {
        const adapter = adapters.find(adapter => adapter.category === category);
        if (!adapter) throw new Error(`Unknown category: ${category}; choose ${adapters.map(adapter => adapter.category).join(', ')}`);
        return adapter;
    }) : [...adapters];
    if (new Set(selected).size !== selected.length) throw new Error('Duplicate category selection');
    if ((args.mapSnapshot || args.mapConfig) && !selected.some(adapter => adapter.category === 'maps')) throw new Error('Map reference migration requires maps');
    const reference = args.mapConfig ? readMapReferenceConfig(args.mapConfig) : undefined;
    const baselineSource = fs.readFileSync(path.join(args.directory, 'version.js'), 'utf8');
    const baseline = readBaseline(args.directory);
    const inputs = selected.map(adapter => ({adapter, source: fs.readFileSync(catalogueFile(args.directory, adapter.file), 'utf8')}));
    const referenceId = reference?.snapshotId ?? args.mapSnapshot;
    const upstream = await loadSource([...new Set(selected.flatMap(adapter => adapter.folders))], {mapReference: !!referenceId});
    const mapReferences = referenceId ? (() => {
        if (upstream.info?.backend !== 'snapshot') throw new Error('Map reference migration requires a current snapshot');
        const { pipeline_config } = require('../../src/utils/config') as typeof import('../../src/utils/config');
        const api = require('@inteyvat-wiki/genshin-db') as typeof import('@inteyvat-wiki/genshin-db');
        const { assemble_snapshot_maps, get_map_records } = require('../../src/utils/map_source') as typeof import('../../src/utils/map_source');
        const { reconcileMapReferences, map_reference_languages } = require('../../src/catalogue_updates/map_references') as typeof import('../../src/catalogue_updates/map_references');
        const { exports: cacheRoot, indexes: indexCacheRoot } = pipeline_config.cache;
        const indexes = reference?.indexes ?? indexCacheRoot;
        const snapshot = api.openSnapshot({ cacheRoot: reference?.cacheRoot ?? args.mapCache ?? cacheRoot, indexCacheRoot: indexes, snapshotId: referenceId });
        if (!reference && snapshot.manifest().plan.dataset === 'source-tables-v1')
            throw new Error('A table-only map reference requires --map-reference-config with the historical resource caches');
        const previous = api.createClient(snapshot, { cacheRoot: indexes });
        return reconcileMapReferences(inputs.find(({adapter}) => adapter.category === 'maps')!.source,
            new Map(map_reference_languages.map(lang => [lang, reference ? assemble_snapshot_maps(lang, previous, reference.caches) : get_map_records(lang, previous.maps)])),
            upstream.currentMaps);
    })() : undefined;
    const plans = inputs.map(({adapter, source}) => {
        const migration = adapter.category === 'maps' ? mapReferences : undefined;
        const plan = planCatalogue(adapter, migration?.after ?? source, baseline, folder => {
            const records = upstream.records(folder);
            return folder === 'maps' && migration ? records.filter(row => !migration.reserved.has(String(row.english.id))) : records;
        }, upstream.issues(adapter.folders), upstream.validate);
        return {...plan, before: source, ...(migration ? {remaps: migration.remaps, referenceReview: migration.review} : {})};
    });
    const written = args.apply ? applyPlans(args.directory, plans, baselineSource) : [];
    const report = {schema: 1, mode: args.apply ? 'applied' : 'preview', baseline, upstream: upstream.info, written,
        manualRelationships: manuallyReviewedFiles, categories: plans.map(plan => ({category: plan.category, file: plan.file,
            additions: plan.additions, review: plan.review, existing: plan.existing, notNewer: plan.notNewer,
            ...(plan.remaps ? {referenceSnapshot: referenceId, remaps: plan.remaps, referenceReview: plan.referenceReview} : {})}))};
    if (args.report) {
        // Reports cannot replace a maintained catalogue or the baseline.
        fs.mkdirSync(path.dirname(args.report), {recursive: true});
        fs.writeFileSync(args.report, JSON.stringify(report, null, 2) + '\n');
    }
    for (const plan of plans) console.log(`${plan.category}: +${plan.additions.length}, 待核对 ${plan.review.length}`
        + (plan.remaps ? `, 迁移 ${plan.remaps.length}, 迁移待确认 ${plan.referenceReview!.length}` : '')
        + (args.apply ? '（已应用）' : '（预览）'));
    console.log(`目录基线 ${baseline} 未更改；${args.apply ? written.length + ' 个文件已更新' : '没有修改目录。使用 --apply 写入'}。`);
    if (args.report) console.log(`报告：${args.report}`);
    else if (plans.some(plan => plan.review.length || plan.additions.length || plan.remaps?.length || plan.referenceReview?.length)) console.log(JSON.stringify(report, null, 2));
}

main().catch(error => {console.error(error); process.exitCode = 1;});
