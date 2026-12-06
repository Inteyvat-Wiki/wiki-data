import { create_page, export_category } from '~/utils/page';

import { ArtifactData } from "~/utils/data";
import { ConvertRaw } from "~/utils/convert_raw";
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { ExportDocument, ExportPages } from '@inteyvat-wiki/wiki-contracts/export';
import artifact_list from "~/data/artifacts";

export function get_artifact(name: string, lang: Lang): ExportDocument<'artifact'> {
    const artifact_data = ArtifactData.get_artifact(name, lang);

    function get_artifact_item(type: 'flower' | 'plume' | 'sands' | 'goblet' | 'circlet') {
        if (!artifact_data[type]) {
            return null;
        }

        return {
            name: artifact_data[type].name,
            icon: ConvertRaw.get_images_url(artifact_data.images[`filename_${type}`], `artifact/${name}/${type}`),
            description: artifact_data[type].description,
            story: artifact_data[type].story,
        }
    }

    const res: ExportDocument<'artifact'> = {
        name: artifact_data.name,
        icon: ConvertRaw.get_images_url(
            artifact_data.images.filename_flower || artifact_data.images.filename_circlet, `artifact/${name}/${name}_icon`
        ),
        stars: artifact_data.rarityList,
        effect: {
            "1-piece": artifact_data.effect1Pc ?? null,
            "2-piece": artifact_data.effect2Pc ?? null,
            "3-piece": null,
            "4-piece": artifact_data.effect4Pc ?? null,
            "5-piece": null,
        },
        flower: get_artifact_item("flower"),
        plume: get_artifact_item("plume"),
        sands: get_artifact_item("sands"),
        goblet: get_artifact_item("goblet"),
        circlet: get_artifact_item("circlet"),
    }
    return res;
}

export function get_artifact_list(lang: Lang): ExportPages<'artifact'> {
    const res: ExportPages<'artifact'> = [];

    for (const name of [...artifact_list].reverse()) {
        const artifact_data = ArtifactData.get_artifact(name, lang);
        if (artifact_data) {
            res.push(create_page({
                id: name,
                name: artifact_data.name,
                icon: ConvertRaw.get_images_url(
                    artifact_data.images.filename_flower || artifact_data.images.filename_circlet, `artifact/${name}/${name}_icon`
                ),
                stars: artifact_data.rarityList,
                star: [...artifact_data.rarityList].sort((a, b) => a - b).at(-1) ?? null,
            }));
        }
    }

    return res;
}

export function gen_artifact(lang: Lang, path: string) {
    export_category<'artifact'>(path, get_artifact_list(lang), artifact_list.map((id: string) => ({
        id, data: get_artifact(id, lang),
    })));
}
