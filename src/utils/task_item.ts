import { QuestItemData, MaterialData } from '~/utils/data';
import { ConvertRaw } from '~/utils/convert_raw';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { TaskItemOperation, TaskOperation } from '~/types/task_export';
import { source_page_ids } from '~/utils/page_reference';
import { get_output_root } from '~/utils/output';

type ItemInfo = Pick<TaskItemOperation['items'][number], 'name' | 'icon' | 'page'>;
const item_cache = new Map<string, Map<number, ItemInfo>>();

function get_item_info(id: number, lang: Lang): ItemInfo {
    const cache_key = `${get_output_root()}:${lang}`;
    let cache = item_cache.get(cache_key);
    if (!cache) item_cache.set(cache_key, cache = new Map());
    const cached = cache.get(id);
    if (cached) return cached;
    const quest_item = QuestItemData.find_quest_item(id, lang);
    const data = quest_item || MaterialData.find_material(id, lang);
    const category: NonNullable<ItemInfo['page']>['category'] = quest_item ? 'quest_item' : 'material';
    const page = data && source_page_ids(category).get(id)?.[0];
    const info: ItemInfo = {
        ...(data?.name ? { name: data.name } : {}),
        ...(page ? { page: { category, id: page } } : {}),
        ...(data?.images?.filename_icon ? {
            icon: ConvertRaw.get_images_url(data.images.filename_icon, `${category}/${page || id}/${page || id}_icon`),
        } : {}),
    };
    cache.set(id, info);
    return info;
}

export function get_task_item_operation(operation: TaskItemOperation, lang: Lang): TaskItemOperation {
    return {
        ...operation,
        items: operation.items.map(item => ({ ...item, ...get_item_info(item.id, lang) })),
        ...(operation.choices?.length ? {
            choices: operation.choices.map(item => ({ ...item, ...get_item_info(item.id, lang) })),
        } : {}),
    };
}

export function get_task_operations(operations: TaskOperation[] = [], lang: Lang): TaskOperation[] {
    return operations.map(operation => operation.type === 'item' ? get_task_item_operation(operation, lang) : operation);
}
