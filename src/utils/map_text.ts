/** Source line breaks are static; names, formatting tags and other tokens stay literal. */
export function map_text_lines(value: string): string {
    return value.replace(/\\r\\n|\\n|\r\n?/g, '\n');
}
