import { createHash } from 'node:crypto';

/** Keep equality across languages and references without exposing the source tuple. */
export function opaque_id(kind: string, parts: readonly unknown[]): string {
    return `${kind}-${createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 32)}`;
}

/** A condition reading a variable must use exactly the same key as its writer. */
export function condition_operand_id(family: string, operands: readonly string[]): string {
    return opaque_id('condition', [family, operands]);
}
