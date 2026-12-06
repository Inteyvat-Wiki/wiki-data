import { QuestItemData, MaterialData } from '~/utils/data';
import { ConvertRaw } from '~/utils/convert_raw';
import type { LanguageCode as Lang } from '@inteyvat-wiki/wiki-contracts/language';
import type { TaskWire } from '@inteyvat-wiki/wiki-contracts/export';
import type { TaskItemOperation, TaskOperation } from '@inteyvat-wiki/wiki-contracts/task';
import { source_page_ids } from '~/utils/page_reference';
import { get_output_root } from '~/utils/output';

type ItemInfo = Pick<TaskWire<TaskItemOperation>['items'][number], 'name' | 'icon' | 'page'>;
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

export function get_task_item_operation(operation: TaskWire<TaskItemOperation>, lang: Lang): TaskWire<TaskItemOperation> {
    const item_info = ({ id, name, icon, page }: ItemInfo & { id: number }) => ({
        id,
        ...(name !== undefined ? { name } : {}),
        ...(icon !== undefined ? { icon } : {}),
        ...(page !== undefined ? { page: { category: page.category, id: page.id } } : {}),
        ...get_item_info(id, lang),
    });
    const { action, items, choices, count, giving_id, remove, conditions, branches } = operation;
    return {
        type: 'item', action,
        items: items.map(item => ({ ...item_info(item), count: item.count })),
        ...(choices !== undefined ? { choices: choices.map(item_info) } : {}),
        ...(count !== undefined ? { count } : {}),
        ...(giving_id !== undefined && !items.length && !choices?.length ? { giving_id } : {}),
        ...(remove !== undefined ? { remove } : {}),
        ...(conditions !== undefined ? { conditions } : {}),
        ...(branches !== undefined ? { branches } : {}),
    };
}

export function get_task_operations(operations: TaskWire<TaskOperation>[] = [], lang: Lang): TaskWire<TaskOperation>[] {
    return operations.map(operation => operation.type === 'item' ? get_task_item_operation(operation, lang) : operation);
}
