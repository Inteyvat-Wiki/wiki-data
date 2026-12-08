import fs from 'node:fs';
import path from 'node:path';
import { get_output_root } from './output';
import { pipeline_config } from './config';
import { imageName, readPngHeader, preferImage, resolveBundledImage } from '@inteyvat-wiki/resource-tools';

export const prefer_image = preferImage;
function file_stamp(stat: fs.Stats) {
    return `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
export function image_basename(reference: string): string {
    return path.posix.basename(reference.replaceAll('\\', '/')).replace(/\.(?:png|tga|jpe?g)$/i, '');
}

/** One source index and output-scoped collision registry for every exporter. */
export class ImageStore {
    private index?: Map<string, string>;
    private copied = new Map<string, { source: string; sourceStamp: string; targetStamp: string }>();
    readonly failures = new Set<string>();
    readonly requests = new Set<string>();
    readonly missing = new Set<string>(); // Exact, extractable fromName misses only.
    constructor(private source: string | string[], private defaultOutput: string | (() => string)) {}
    private resolve(reference: string) {
        if (!this.index) {
            const index = new Map<string, string>();
            for (const source of typeof this.source === 'string' ? [this.source] : this.source) {
                if (!fs.statSync(source, { throwIfNoEntry: false })) continue;
                for (const relative of fs.readdirSync(source, { recursive: true }) as string[]) {
                    if (!/\.png$/i.test(relative)) continue;
                    const file = path.join(source, relative), name = path.parse(relative).name;
                    try {
                        readPngHeader(file);
                        const previous = index.get(name);
                        if (!previous || prefer_image(file, previous)) index.set(name, file);
                    } catch (error) {
                        // Invalid headers are optional art; a failed system call other than
                        // a vanished input is not evidence that this image is missing.
                        const io = error as NodeJS.ErrnoException;
                        if (io.syscall && io.code !== 'ENOENT') throw error;
                        this.failures.add(file);
                    }
                }
            }
            this.index = index;
        }
        return this.index.get(image_basename(reference));
    }
    fromName(reference: string | undefined, relative: string, output?: string): string | null {
        if (!reference) { this.failures.add(relative); return null; }
        const name = image_basename(reference);
        this.requests.add(name);
        const file = this.resolve(reference);
        if (!file) this.failures.add(reference);
        const url = file ? this.fromPath(file, relative, output) : null;
        if (url === null) {
            const original = imageName(reference), exact = imageName(name);
            if (original.name === name && !original.reason && exact.name === name && !exact.reason
                && !/^[a-f0-9]{64}$/i.test(name) && !/^(?:\/?images\/|[a-z][\w+.-]*:\/\/)/i.test(reference.replaceAll('\\', '/')))
                this.missing.add(name);
        }
        return url;
    }
    fromPath(file: string | null, relative: string, output?: string): string | null {
        return this.write(file, relative, output);
    }
    /** Packaged backgrounds are not extraction requests and have no cache fallback. */
    fromBundled(reference: string, directory: string): string | null {
        const file = resolveBundledImage(reference);
        if (!file) { this.failures.add(reference); return null; }
        return this.fromPath(file, directory + '/' + path.basename(file));
    }
    private write(file: string | null, relative: string, output?: string): string | null {
        const root = path.resolve(output || (typeof this.defaultOutput === 'function' ? this.defaultOutput() : this.defaultOutput), 'images');
        relative = relative.replaceAll('\\', '/');
        if (!relative.endsWith('.png')) relative += '.png';
        const requested = path.resolve(root, relative);
        if (!requested.startsWith(root + path.sep) || /[<>:"|?*\x00-\x1f]/.test(relative)) throw new Error(`Invalid image output: ${relative}`);
        if (!file) { this.failures.add(relative); return null; }
        file = path.resolve(file);
        let target = requested, suffix = 0;
        while (this.copied.has(target) && this.copied.get(target)?.source !== file) {
            target = requested.replace(/\.png$/, `_${++suffix}.png`);
        }
        const url = '/images/' + path.relative(root, target).split(path.sep).join('/');
        try {
            const sourceStamp = file_stamp(fs.statSync(file));
            const previous = this.copied.get(target);
            if (previous?.sourceStamp === sourceStamp) {
                const published = fs.lstatSync(target, { throwIfNoEntry: false });
                if (published?.isFile() && file_stamp(published) === previous.targetStamp) return url;
            }
            // Restore removed/changed outputs, but do not recopy shared art for each locale.
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.copyFileSync(file, target);
            this.copied.set(target, { source: file, sourceStamp, targetStamp: file_stamp(fs.lstatSync(target)) });
            return url;
        } catch (cause) {
            if ((cause as NodeJS.ErrnoException).code === 'ENOENT'
                && !fs.statSync(file, { throwIfNoEntry: false })) {
                this.failures.add(file);
                return null;
            }
            throw new Error(`Cannot export image ${file} to ${target}`, { cause });
        }
    }
}
export const images = new ImageStore(pipeline_config.resources.imageRoots, get_output_root);
export function write_image_requests() {
    const target = path.join(get_output_root(), 'common/image-requests.json');
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify({ schema: 1, names: [...images.requests].sort(), missing: [...images.missing].sort() }, null, 2) + '\n');
}
