import type { BilingualRecord } from '../types';

export function disabledReason(record: BilingualRecord): string | undefined {
    if (record.english.isDisuse === true || record.chinese.isDisuse === true) return '上游标记为废弃，需人工确认';
    // Match explicit development labels only. Ordinary titles
    // such as "Test of Courage" and "Ultra-Hot Burner Lamp Test Model" are not fixtures.
    const test = /[(（\[]\s*(?:test|debug|测试|測試)\s*[)）\]]|^(?:test|debug)[_:：-]|^test\s*(?=\p{Script=Han})|^(?:测试|測試)(?:用|条目|條目|标题|標題|占位|资源|資源|头像|頭像|摆设|擺設|教程|物品)|^(?:test|debug)(?:\s+(?:item|entry|title|furniture|tutorial|placeholder)\b|$)/iu;
    if ([record.english.name, record.chinese.name].some(name =>
        typeof name === 'string' && test.test(name.trim()))) return '名称含测试标记，需人工确认';
    return undefined;
}
