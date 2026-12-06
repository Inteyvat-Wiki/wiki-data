import { isExportMapSceneIndex, type ExportMapScene, type ExportMapSceneIndex } from '@inteyvat-wiki/wiki-contracts/export';

export function build_map_scene_index(scenes: ExportMapScene[]): ExportMapSceneIndex {
    const index: ExportMapSceneIndex = { schema: 1, scenes: scenes.map(scene => ({
        id: scene.id, label: scene.label,
        // selected_map_scenes enforces that non-label markers exactly match the directory's places.
        placeIds: scene.markers.filter(marker => marker.kind !== 'label').map(marker => marker.id),
        counts: { overlays: scene.overlays.length, markers: scene.markers.length, regions: scene.regions.length,
            areas: scene.areas?.length ?? 0, layers: scene.layers.length },
    })) };
    if (!isExportMapSceneIndex(index)) throw new Error('Invalid map scene index or ambiguous place ID');
    return index;
}
