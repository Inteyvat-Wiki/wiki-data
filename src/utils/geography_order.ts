import type { GeographyArea } from '@inteyvat-wiki/wiki-contracts/common';

const areas: Readonly<Partial<Record<number, GeographyArea>>> = {
    1: 'mondstadt', 2: 'liyue', 3: 'inazuma', 4: 'sumeru',
    5: 'fontaine', 6: 'natlan', 7: 'nod-krai', 8: 'snezhnaya',
    105: 'temple_of_space',
};

export function geography_area(regionId: unknown) {
    return typeof regionId === 'number' && Object.hasOwn(areas, regionId) ? areas[regionId] : undefined;
}

/** Keep source city groups together and use the Codex sort key within each group. */
type ViewpointSource = { regionId?: unknown; sortOrder?: unknown; id?: unknown };
const ordinal = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export function viewpoint_source_position({ regionId, sortOrder, id }: ViewpointSource) {
    if (!ordinal(regionId) || !geography_area(regionId) || !ordinal(sortOrder) || !ordinal(id) || id === 0) return;
    return [regionId, sortOrder, id] as const;
}

export function compare_viewpoint_positions(a: NonNullable<ReturnType<typeof viewpoint_source_position>>,
    b: NonNullable<ReturnType<typeof viewpoint_source_position>>) {
    return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}
