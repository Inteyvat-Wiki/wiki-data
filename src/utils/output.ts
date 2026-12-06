import path from 'node:path';
import { cp } from 'node:fs/promises';
import { pipeline_config } from './config';

let output = pipeline_config.output.data;
export function get_output_root() { return output; }
export function set_output_root(directory: string) { output = path.resolve(directory); }
export function copy_project_assets(directory: string) {
    return cp(pipeline_config.output.assets, directory, { recursive: true, force: true });
}
