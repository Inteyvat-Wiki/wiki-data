import path from 'node:path';
import { copy_project_assets, get_output_root } from '../../src/utils/output';

copy_project_assets(path.resolve(process.argv[2] || get_output_root())).catch(error => {
    console.error(error);
    process.exitCode = 1;
});
