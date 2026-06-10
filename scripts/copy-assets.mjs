import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const assets = [
    ['src/demo.xsmptool', 'lib/demo.xsmptool'],
];

for (const [source, target] of assets) {
    const sourcePath = new URL(source, root);
    const targetPath = new URL(target, root);
    await fs.mkdir(path.dirname(fileURLToPath(targetPath)), { recursive: true });
    await fs.copyFile(sourcePath, targetPath);
}
