export function versionParts(value: unknown, legacy = false): readonly [number, number] | undefined {
    if (legacy && value === '1.x') return [1, 0];
    if (typeof value !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(value)) return undefined;
    const [major, minor] = value.split('.').map(Number);
    if (!Number.isSafeInteger(major) || !Number.isSafeInteger(minor)) return undefined;
    return [major!, minor!];
}

export function compareVersions(first: string, second: string): number {
    const a = versionParts(first, true), b = versionParts(second, true);
    if (!a || !b) throw new Error(`Unrecognized game version: ${!a ? first : second}`);
    return a[0] - b[0] || a[1] - b[1];
}
