import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { pooledMessages } from './pooled-messages.mjs';
import { moduleClasses } from './module-classes.mjs';

// Run after contract inference. No subsequent pass should need the
// temporary contextual interfaces that are merged into these classes.
const read = (path) => readFileSync(path, 'utf8');
const files = [...new Set(Object.values(JSON.parse(read('tools/order.json'))).flat())].map((f) => resolve(f));
const options = ts.convertCompilerOptionsFromJson(JSON.parse(read('tsconfig.json')).compilerOptions, process.cwd()).options;
const style = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));
const prettier = createRequire(resolve('package.json'))('prettier');
// The message pool installs its recycle callback on allocation. Give the
// pooled entries their full type before binding the factory's static method.
const pooled = new Set();
{
    const local = { ...options, noResolve: true, noLib: true, types: [] };
    const sources = files.filter((path) => /(?:^|[\\/])(?:TcpConnectionMessage|AccountCreationManager)\.ts$/.test(path));
    const declarations = ts.createProgram(sources, local, ts.createCompilerHost(local, true));
    const checker = declarations.getTypeChecker();
    for (const path of sources) {
        const file = declarations.getSourceFile(path);
        const edits = pooledMessages(file, checker);
        if (!edits.length) continue;
        pooled.add(path);
        writeFileSync(path, applyEdits(file.text, edits));
    }
}
const program = ts.createProgram(files, options, ts.createCompilerHost(options, true));
const checker = program.getTypeChecker();
let count = 0;
for (const path of files) {
    const file = program.getSourceFile(path);
    if (file.fileName.includes('/host/')) continue;
    const edits = moduleClasses(file, checker);
    if (!edits.length && !pooled.has(path)) continue;
    const code = applyEdits(file.text, edits);
    writeFileSync(path, await prettier.format(code, { ...style, parser: 'typescript' }));
    if (edits.length) count++;
}
console.log('Converted ' + count + ' singleton modules to static classes.');
