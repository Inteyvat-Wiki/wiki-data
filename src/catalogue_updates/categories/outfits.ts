import type { OutfitType } from '@inteyvat-wiki/wiki-contracts/outfit';
import type { AdapterContext, AdapterResult, BilingualRecord, CatalogueAdapter, CatalogueOrder, DirectoryValue, EntryProposal, SourceFolder } from '../types';
import { archiveName, catalogueComment, directoryObject, disabledReason, nameGroups, sourceIssue } from './archive_helpers';

type OutfitFolder = Extract<SourceFolder, 'outfits' | 'weaponskins' | 'windgliders'>;
const types = {
    outfits: 'character', weaponskins: 'weapon', windgliders: 'glider',
} as const satisfies Readonly<Record<OutfitFolder, OutfitType>>;
interface Candidate { record: BilingualRecord; type: OutfitType; sourceId: number; base?: string; }

function maintainedKey(directory: Record<string, DirectoryValue>, sourceId: number): string | undefined {
    for (const [key, value] of Object.entries(directory)) {
        if (value === sourceId) return key;
        if (typeof value === 'object' && !Array.isArray(value)) {
            const nested = maintainedKey(value, sourceId);
            if (nested !== undefined) return nested;
        }
    }
    return undefined;
}

const positiveId = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
const memberIds = (value: DirectoryValue): number[] => positiveId(value) ? [value]
    : typeof value === 'object' ? Object.values(value).flatMap(memberIds) : [];

function characterOutfitOrder(context: AdapterContext, additions: readonly EntryProposal[]): CatalogueOrder {
    const directory = directoryObject(context, 'character') ?? {};
    const owner = new Map<number, number>();
    for (const {english, chinese} of context.records('outfits')) {
        if (positiveId(english.id) && positiveId(english.characterId) && english.characterId === chinese.characterId)
            owner.set(english.id, english.characterId);
    }
    const existing = new Map<number, number>(), last = new Map<number, number>();
    Object.values(directory).forEach((value, index) => {
        for (const id of memberIds(value)) {
            existing.set(id, index);
            const avatar = owner.get(id);
            if (avatar !== undefined) last.set(avatar, index);
        }
    });
    // If several new outfits belong to an avatar with no maintained outfits,
    // reserve one position at the tail for that avatar in this update.
    const tail = new Map<number, number>();
    const size = Object.keys(directory).length;
    for (const entry of additions) {
        if (entry.path[0] !== 'character' || !positiveId(entry.value)) continue;
        const avatar = owner.get(entry.value);
        if (avatar !== undefined && !last.has(avatar) && !tail.has(avatar)) tail.set(avatar, size + tail.size);
    }
    return (path, value) => {
        if (path.length !== 1 || path[0] !== 'character') return undefined;
        for (const id of memberIds(value)) {
            const position = existing.get(id);
            if (position !== undefined) return [position, 0];
            const avatar = owner.get(id);
            if (avatar !== undefined && last.has(avatar)) return [last.get(avatar)!, 1];
            if (avatar !== undefined && tail.has(avatar)) return [tail.get(avatar)!, 0];
        }
        return undefined;
    };
}

const adapter: CatalogueAdapter = {
    category: 'outfits', file: 'outfits.js', folders: ['outfits', 'weaponskins', 'windgliders'],
    ordering: characterOutfitOrder,
    collect(context) {
        const result: AdapterResult = { entries: [], issues: [] };
        const candidates: Candidate[] = [];
        for (const folder of Object.keys(types) as OutfitFolder[]) {
            for (const record of context.records(folder)) {
                const id = record.english.id;
                if (typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0) {
                    sourceIssue(result, record, '装扮源 ID 必须是正的安全整数，不能使用道具 ID 或字符串别名');
                    continue;
                }
                if (record.chinese.id !== id) {
                    sourceIssue(result, record, '中英文装扮源 ID 不一致');
                    continue;
                }
                candidates.push({ record, type: types[folder], sourceId: id, base: archiveName(record.english.name) });
            }
        }
        const originalNames = nameGroups(candidates);
        for (const candidate of candidates) {
            // The existing character catalogue distinguishes e.g. Rising Star by
            // characterName. This is a semantic suffix, never a guessed numeric ordinal.
            if (candidate.type !== 'character' || !candidate.base
                || originalNames.get(candidate.base)!.get('character')!.size < 2) continue;
            const character = candidate.record.english.characterName;
            const characterId = typeof character === 'string' ? archiveName(character) : undefined;
            candidate.base = characterId ? `${candidate.base}_${characterId}` : undefined;
        }
        const names = nameGroups(candidates);
        for (const { record, type, sourceId, base } of candidates) {
            const directory = directoryObject(context, type);
            if (!directory) {
                sourceIssue(result, record, `缺少现有对象目录 ${type}，不会自动新增分类`);
                continue;
            }
            // A manually named/grouped source needs no new English ID, even if
            // its current title is ambiguous. Keep type-scoped numeric matching;
            // context.contains(number) would also see IDs in unrelated types.
            const existing = maintainedKey(directory, sourceId);
            if (existing !== undefined) {
                result.entries.push({
                    path: [type], key: existing, value: sourceId, comment: catalogueComment(record),
                    version: record.english.version, identity: record.identity, matches: [sourceId],
                });
                continue;
            }
            // A disabled source also counts as maintained, even if its shared
            // title would otherwise require a manual ID before proposal creation.
            if (context.containsIn?.([type], sourceId)) continue;
            if (!base) {
                sourceIssue(result, record, '缺少可用英文名称或角色名，需人工指定装扮目录 ID');
                continue;
            }
            const group = names.get(base)!;
            if (group.get(type)!.size > 1) {
                sourceIssue(result, record, `同类型装扮名称生成相同 ID（${base}），需人工区分，不能自动追加数字`);
                continue;
            }
            let comment = catalogueComment(record);
            if (!comment) {
                sourceIssue(result, record, '缺少中文名称，不能生成目录注释');
                continue;
            }
            if (type === 'character' && typeof record.english.characterName === 'string') {
                comment += `（${record.english.characterName.replace(/[\r\n\u2028\u2029]/g, ' ')}）`;
            }
            let disabled = disabledReason(record);
            if (!disabled && type === 'character' && record.english.isDefault === true
                && ![record.english.descriptionRaw, record.english.description, record.english.story]
                    .some(text => typeof text === 'string' && text.trim())) {
                disabled = '无描述的默认衣装占位，不单独发布';
            }
            result.entries.push({
                // Character outfits follow their owner's last entry; weapon skins and gliders still append.
                // The main planner checks numeric source matches, including nested/disabled entries.
                path: [type], key: group.size > 1 ? `${type}-${base}` : base, value: sourceId,
                comment, version: record.english.version, identity: record.identity, matches: [sourceId], disabledReason: disabled,
            });
        }
        return result;
    },
};
export default adapter;
