import type { RegionIntro } from '@inteyvat-wiki/genshin-db';
import type { GeographyRegionIntro } from '@inteyvat-wiki/wiki-contracts/geography';
import { ConvertRaw } from './utils/convert_raw';
import { checked_map_image } from './utils/map_boundary';
import { map_text_lines } from './utils/map_text';
import { images } from './utils/images';

export function convert_region_intro(record: RegionIntro, published = new Map<string, string>()): GeographyRegionIntro {
    const { id } = record;
    const source = ConvertRaw.get_region_intro(record);
    if (!source.title.trim() || !source.description.trim()) throw new Error(`Missing original region introduction text: ${id}`);
    const backgrounds = [...new Map(source.backgrounds.map(image => [image.sha256, image])).values()].map(image => {
        checked_map_image(image);
        // Distinct editions may share the same background. Publish it once.
        const present = published.get(image.sha256);
        if (present) return present;
        const url = images.fromPath(image.file, `geography/region-intros/${image.sha256}`);
        if (!url) throw new Error(`Region introduction background could not be copied: ${id}`);
        published.set(image.sha256, url);
        return url;
    });
    return { type: 'region_intro', version: source.version, name: map_text_lines(source.title),
        description: map_text_lines(source.description), backgrounds };
}
