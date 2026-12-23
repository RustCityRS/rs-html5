import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { implementationClasses } from './implementation-classes.mjs';
import { instanceClasses } from './instance-classes.mjs';

const read = (path) => readFileSync(path, 'utf8');
const files = [...new Set(Object.values(JSON.parse(read('tools/order.json'))).flat())].map((f) => resolve(f));
const options = ts.convertCompilerOptionsFromJson(JSON.parse(read('tsconfig.json')).compilerOptions, process.cwd()).options;
const style = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));
const prettier = createRequire(resolve('package.json'))('prettier');
const changed = new Set();
for (const rewrite of [implementationClasses, instanceClasses]) {
    const program = ts.createProgram(files, options, ts.createCompilerHost(options, true));
    const changes = rewrite(
        program,
        files.map((path) => program.getSourceFile(path))
    );
    for (const { file, edits } of changes) {
        writeFileSync(file.fileName, applyEdits(file.text, edits));
        changed.add(file.fileName);
    }
}
for (const path of changed) writeFileSync(path, await prettier.format(read(path), { ...style, parser: 'typescript' }));
console.log('Updated instance classes and their callers in ' + changed.size + ' files.');
