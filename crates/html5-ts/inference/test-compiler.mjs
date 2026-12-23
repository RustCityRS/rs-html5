import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Load the pinned compiler from any generated revision for the test process.
const root = fileURLToPath(new URL('../../../out/rs3/', import.meta.url));
const cwd = process.cwd();
const projects = existsSync(root)
    ? readdirSync(root)
          .filter((d) => /^\d+$/.test(d))
          .map((d) => resolve(root, d))
    : [];
export const project = [cwd, ...projects].find((d) => existsSync(resolve(d, 'node_modules/typescript6/package.json')));
if (!project) throw new Error('Generate a client to install the compiler before running the tests.');
try {
    process.chdir(project);
    await import('./compiler.mjs');
} finally {
    process.chdir(cwd);
}
