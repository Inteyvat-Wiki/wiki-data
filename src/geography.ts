import { create_page, export_category } from '~/utils/page';

import { GeographyData, MapData } from "~/utils/data";
import type { Dungeon, Geography as SourceViewpoint } from '@inteyvat-wiki/genshin-db';
import { geography_location } from "~/utils/map_page_locations";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { GeographyPlace, GeographyPlaceType } from "@inteyvat-wiki/wiki-contracts/geography";
import type { ContentExport, ExportDocument, ExportPage } from '@inteyvat-wiki/wiki-contracts/export';
import geography_list from "~/data/geographies";
import { convert_region_intro } from './geography_region_intros';
import { region_intro_page_id } from './utils/geography_id';
import { compare_viewpoint_positions, geography_area, viewpoint_source_position } from '~/utils/geography_order';

function get_geography_place(name: string, lang: Lang, type: GeographyPlaceType, geography_data: SourceViewpoint | Dungeon): GeographyPlace {
    const area = geography_area(geography_data.regionId);
    if (!area) {
        throw new Error(`Missing or unsupported source region for geography ${name}: ${geography_data.regionId}`);
    }

    return {
        ...geography_location(geography_data, id => MapData.get_record(id, lang)),
        name: geography_data.name?? "",
        description: geography_data.description,
        image: ConvertRaw.get_images_url(geography_data.images.filename_image, `geography/${name}/${name}_image`),
        type,
        area,
        tabs: 'tabs' in geography_data ? geography_data.tabs.map(item => ({
            name: item.name,
            description: item.description,
        })) : [],
    }
}

function geography_page(id: string, data: ExportDocument<'geography'>): ExportPage<'geography'> {
    const common = { id, name: data.name };
    return data.type === 'region_intro'
        ? create_page({ ...common, type: data.type, icon: data.backgrounds[0] ?? '', version: data.version })
        : create_page({ ...common, type: data.type, icon: data.image, area: data.area });
}

export function build_geography_export(lang: Lang): ContentExport<'geography'> {
    const viewpoints = geography_list.viewpoint.map(id => {
        const source = GeographyData.get_geography(id, lang);
        const position = viewpoint_source_position(source);
        if (!position) throw new Error(`Missing or invalid source viewpoint order for ${id}: region=${source.regionId}, sortOrder=${source.sortOrder}, id=${source.id}`);
        return { id, source, position };
    }).sort((a, b) => compare_viewpoint_positions(b.position, a.position));
    const files: ContentExport<'geography'>['files'] = [
        ...viewpoints.map(({ id, source }) => ({ id, data: get_geography_place(id, lang, 'viewpoint', source) })),
        ...geography_list.dungeon.map(id => ({ id, data: get_geography_place(id, lang, 'dungeon', GeographyData.get_dungeon(id, lang)) })),
    ];
    const intros = geography_list.region_intro.map(filename => {
        const record = GeographyData.get_region_intro(filename, lang);
        return { id: region_intro_page_id(filename), data: convert_region_intro(record, lang) };
    });
    intros.sort((a, b) => b.data.version.localeCompare(a.data.version, 'en', { numeric: true }));
    files.push(...intros);
    return { files, list: files.map(({ id, data }) => geography_page(id, data)) };
}

export function gen_geography(lang: Lang, path: string) {
    const { files, list } = build_geography_export(lang);
    export_category<'geography'>(path, list, files);
}
