import { readPreparedBackground, regionIntroBackgrounds } from './assembly/resources/region-intro-images';
import type { RegionIntro } from '@inteyvat-wiki/genshin-db';
import type { GeographyRegionIntro } from '@inteyvat-wiki/wiki-contracts/geography';
import type { LocaleCode } from '@inteyvat-wiki/wiki-contracts/language';
import { ConvertRaw } from './utils/convert_raw';
import { map_text_lines } from './utils/map_text';
import { images } from './utils/images';
import { pipeline_config } from './utils/config';

export function convert_region_intro(record: RegionIntro, lang: LocaleCode, store = images,
    cacheFile = pipeline_config.resources.caches.regionIntroImages): GeographyRegionIntro {
    const { id } = record;
    const source = ConvertRaw.get_region_intro(record);
    // Historical sources were selected using these two verified text editions.
    // Keep the same page in other languages even where the original is unavailable.
    if ((lang === 'zh_hans' || lang === 'en') && (!source.title.trim() || !source.description.trim()))
        throw new Error(`Missing original region introduction text: ${id} (${lang})`);
    const backgrounds = [...new Set(regionIntroBackgrounds(id).map(image => {
        if (image.kind === 'bundled') {
            const url = store.fromBundled(image.path, 'geography/region-intros');
            if (!url) throw new Error(`Missing bundled region introduction background: ${id}/${image.path}`);
            return url;
        }
        const prepared = readPreparedBackground(cacheFile, image.name);
        const url = store.fromPath(prepared, 'geography/region-intros/' + image.name);
        if (!url) throw new Error(`Missing prepared region introduction background: ${id}/${image.name}. Prepare resources --kind regionIntroImages before export.`);
        return url;
    }))];
    return { type: 'region_intro', version: source.version, name: map_text_lines(source.title),
        description: map_text_lines(source.description), backgrounds };
}
