import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { callableFactories } from './callable-factories.mjs';
import { constructorWrappers } from './constructor-wrappers.mjs';
import { stagedFactories } from './staged-factories.mjs';
import { instanceClasses } from './instance-classes.mjs';
import { constructorGuards } from './constructor-guards.mjs';
import { publicRecords } from './public-records.mjs';
import { inlineRecords } from './inline-records.mjs';
import { fieldInitialization } from './field-initialization.mjs';
import { propertyModifiers } from './property-modifiers.mjs';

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
    callableFactories,
    constructorWrappers,
    stagedFactories,
    (program, files) => instanceClasses(program, files, true),
    constructorGuards,
    publicRecords,
    inlineRecords,
    fieldInitialization,
    propertyModifiers
])
    apply(rewrite);
for (const path of changed) writeFileSync(path, await prettier.format(read(path), { ...style, parser: 'typescript' }));
console.log('Updated constructors, inline types and field modifiers in ' + changed.size + ' files.');
