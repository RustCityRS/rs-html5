import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { directExports } from './direct-exports.mjs';
import { moduleObjects } from './module-objects.mjs';
import { moduleTypes } from './module-types.mjs';
import { packetArrays } from './packet-arrays.mjs';

const read = (path) => readFileSync(path, 'utf8');
const prettier = createRequire(resolve('package.json'))('prettier');
const config = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));
const order = JSON.parse(read('tools/order.json'));
const files = [...new Set(Object.values(order).flat())];
const options = ts.convertCompilerOptionsFromJson(JSON.parse(read('tsconfig.json')).compilerOptions, process.cwd()).options;
const local = { ...options, noResolve: true, noLib: true, types: [] };
const changed = new Set();

// Rebind after each phase. The complete project is needed to compare the
// method signatures with their public contracts and resolve constructors.
// The other two passes only need declarations in the ordered sources.
function rewrite(compilerOptions, transforms) {
    const program = ts.createProgram(files, compilerOptions);
    const checker = program.getTypeChecker();
    for (const path of files) {
        if (path.startsWith('src/host/')) continue;
        const file = program.getSourceFile(path);
        const edits = transforms.flatMap((transform) => transform(file, checker, program));
        if (!edits.length) continue;
        writeFileSync(path, applyEdits(file.text, edits));
        changed.add(path);
    }
}

rewrite(local, [moduleTypes, packetArrays]);
rewrite(options, [moduleObjects]);
rewrite(local, [directExports]);
for (const path of changed) writeFileSync(path, await prettier.format(read(path), { ...config, parser: 'typescript' }));
console.log('Recovered object literals and direct exports in ' + changed.size + ' files.');
