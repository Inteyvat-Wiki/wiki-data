import type { AdapterResult, BilingualRecord, CatalogueAdapter } from '../types';
import { classicId, collectNames, proposal } from './classic_helpers';
import { entry, issue } from './narrative_helpers';
import { isGeographyVersion } from '@inteyvat-wiki/wiki-contracts/geography';
import { region_intro_page_id } from '../../utils/geography_id';
import { compare_viewpoint_positions, geography_area, viewpoint_source_position } from '../../utils/geography_order';

const introPath = ['region_intro'];
function introFilename(record: BilingualRecord) {
    return /^regionintros\/([a-z0-9]+(?:_[a-z0-9]+)*)$/.exec(record.identity)?.[1];
}
function viewpointPosition(record: BilingualRecord) {
    const english = viewpoint_source_position(record.english), chinese = viewpoint_source_position(record.chinese);
    return english && chinese && compare_viewpoint_positions(english, chinese) === 0 ? english : undefined;
}

const adapter: CatalogueAdapter = {
    category: 'geographies', file: 'geographies.js', folders: ['geographies', 'dungeons', 'regionintros'],
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        // Places share page IDs with each other, but never reserve an intro's filename.
        const root = typeof context.directory === 'object' && !Array.isArray(context.directory) ? context.directory : {};
        const places = Object.fromEntries(Object.entries(root).filter(([key]) => key === 'viewpoint' || key === 'dungeon'));
        const placeContext = { ...context, directory: places,
            contains: (id: string | number) => context.containsIn
                ? Object.keys(places).some(key => context.containsIn!([key], id)) : context.contains(id) };
        for (const record of context.records('geographies')) {
            const item = proposal(placeContext, result, record, ['viewpoint']);
            if (!item) continue;
            const position = viewpointPosition(record);
            if (!position) {
                issue(result, record, '观景点缺少支持的源地区或一致的双语 sortOrder 与 ID，未自动追加');
                continue;
            }
            // This chooses a source-file comment block, not the Wiki category.
            result.entries.push({ ...item, matches: [], region: `viewpoint:${geography_area(position[0])}` });
        }
        const dungeons = collectNames(placeContext, context.records('dungeons'), ['dungeon']);
        result.entries.push(...dungeons.entries.map(item => ({ ...item, matches: [] })));
        result.issues.push(...dungeons.issues);
        const intros = context.records('regionintros');
        const maintained = (filename: string) => context.containsIn && Array.isArray(root.region_intro)
            ? context.containsIn(introPath, filename) : !context.containsIn && context.contains(filename);
        const sourceNames = new Map<number, Set<string>>();
        for (const record of intros) {
            const filename = introFilename(record), id = record.english.id;
            if (!filename || typeof id !== 'number') continue;
            const names = sourceNames.get(id) ?? new Set<string>();
            names.add(filename); sourceNames.set(id, names);
        }
        for (const record of intros) {
            const { english, chinese } = record;
            const filename = introFilename(record), id = english.id, version = english.releaseVersion;
            if (filename && maintained(filename)) continue;
            if (!filename || typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0 || chinese.id !== id
                || !isGeographyVersion(version) || version !== chinese.releaseVersion || !chinese.name.trim() || !english.name.trim()) {
                issue(result, record, '大地区介绍缺少有效文件名、一致的双语 ID、原始版本或标题');
                continue;
            }
            if (sourceNames.get(id)!.size > 1) {
                issue(result, record, '同一大地区活动 ID 对应多个源文件名，需核对'); continue;
            }
            const pageId = region_intro_page_id(filename);
            if (placeContext.contains(pageId)) {
                issue(result, record, `大地区页面 ID 已由观景点或秘境保留：${pageId}`); continue;
            }
            result.entries.push({ ...entry(record, introPath, undefined, filename, [], `${version} ${chinese.name}`),
                pageId, version });
        }
        return result;
    },
    ordering(context) {
        const viewpoints = new Map<string, ReturnType<typeof viewpointPosition>>();
        for (const record of context.records('geographies')) {
            const name = classicId(record.english);
            if (name) viewpoints.set(name, viewpoints.has(name) ? undefined : viewpointPosition(record));
        }
        const versions = new Map(context.records('regionintros').flatMap(record => {
            const filename = introFilename(record), version = record.english.releaseVersion;
            return filename && isGeographyVersion(version) ? [[filename, version.split('.').map(Number)] as const] : [];
        }));
        // Source file is maintained chronologically; the export presents newest first.
        return (path, id) => typeof id !== 'string' ? undefined
            : path[0] === 'viewpoint' ? viewpoints.get(id)
                : path[0] === 'region_intro' ? versions.get(id) : undefined;
    },
};
export default adapter;
