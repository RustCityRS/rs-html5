import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { concreteRecords } from './concrete-records.mjs';
import { nativeBases } from './native-bases.mjs';
import { classBridges } from './class-bridges.mjs';
import { classContracts } from './class-contracts.mjs';
import { implementationTypes } from './implementation-types.mjs';
import { sharedRecords } from './shared-records.mjs';
import { removeInterfaces } from './interface-removal.mjs';
import { fieldInitialization } from './field-initialization.mjs';

const read = (path) => readFileSync(path, 'utf8');
const order = JSON.parse(read('tools/order.json'));
const scripts = Array.isArray(order) ? [order] : Object.values(order);
const files = [...new Set(scripts.flat())].map((f) => resolve(f));
const options = ts.convertCompilerOptionsFromJson(JSON.parse(read('tsconfig.json')).compilerOptions, process.cwd()).options;
const style = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));
const prettier = createRequire(resolve('package.json'))('prettier');
const changed = new Set();
// Each pass consumes the previous declarations. Resolve symbols again at
// the boundary so workers cannot pick up a similarly named main class.
function apply(rewrite) {
    const program = ts.createProgram(files, options, ts.createCompilerHost(options, true));
    for (const script of scripts) {
        const sources = script.map((f) => program.getSourceFile(f));
        for (const { file, edits } of rewrite(program, sources)) {
            if (!edits.length) continue;
            const code = applyEdits(file.text, edits);
            writeFileSync(file.fileName, code);
            changed.add(file.fileName);
        }
    }
}
for (const rewrite of [
    concreteRecords,
    nativeBases,
    classBridges,
    classContracts,
    implementationTypes,
    sharedRecords,
    removeInterfaces,
    fieldInitialization
])
    apply(rewrite);
for (const path of changed) writeFileSync(path, await prettier.format(read(path), { ...style, parser: 'typescript' }));
console.log('Consolidated declarations in ' + changed.size + ' files.');
