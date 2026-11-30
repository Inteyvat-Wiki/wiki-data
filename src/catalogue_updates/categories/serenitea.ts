import { furnitureRoles } from '../../utils/furniture_roles';
import type { ArchiveDirectoryTypes } from '../../data/data';
import type { CatalogueAdapter } from '../types';
import { collectArchives, isObject } from './archive_helpers';
import { archiveCatalogueOrder } from './catalogue_order';

// Keep this source-to-directory boundary explicit, matching ConvertRaw's accepted types.
const types = {
    realm: 'realm', furniture: 'furniture', suite: 'suite', companion: 'companion',
} as const satisfies Readonly<Record<string, ArchiveDirectoryTypes['serenitea']>>;

const adapter: CatalogueAdapter = {
    category: 'serenitea', file: 'serenitea.js', folders: ['serenitea', 'characters'],
    ordering: context => archiveCatalogueOrder('serenitea', context),
    collect(context) {
        const characterFurniture = new Set<string>();
        for (const { english } of context.records('serenitea')) {
            if (english.type !== 'companion' || !Array.isArray(english.relations)) continue;
            for (const relation of english.relations) {
                if (isObject(relation) && relation.category === 'serenitea' && relation.role === 'component'
                    && typeof relation.id === 'string') characterFurniture.add(relation.id);
            }
        }
        return collectArchives(context, 'serenitea', types, ({ english, chinese }) => {
            if (english.type !== 'furniture') return {};
            const role = english.furniture_type ?? '';
            if (typeof role !== 'string' || !Object.hasOwn(furnitureRoles, role)) return { issue: `未映射的摆设用途：${String(role)}` };
            if ((chinese.furniture_type ?? '') !== role) return { issue: '中英文摆设用途不一致' };
            const mapped = furnitureRoles[role as keyof typeof furnitureRoles];
            if (mapped === 'character' || characterFurniture.has(String(english.id))) return { disabledReason: '角色摆设，已由壶内角色栏目展示' };
            if (mapped === 'virtual') return { disabledReason: '虚拟摆设，不单独导出' };
            if (mapped === 'suite_placeholder') return { disabledReason: '套装占位，不单独导出' };
            return {};
        });
    },
};
export default adapter;
