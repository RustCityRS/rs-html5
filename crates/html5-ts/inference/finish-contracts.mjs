import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { directCalls } from './direct-calls.mjs';

const read = (path) => readFileSync(path, 'utf8');
const order = JSON.parse(read('tools/order.json'));
const scripts = Array.isArray(order) ? [order] : Object.values(order);
const files = [...new Set(scripts.flat())].map((f) => resolve(f));
const options = ts.convertCompilerOptionsFromJson(JSON.parse(read('tsconfig.json')).compilerOptions, process.cwd()).options;
const prettier = createRequire(resolve('package.json'))('prettier');
const config = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));

function apply(changes, changed) {
    const merged = new Map();
    for (const { file, edits } of changes) {
        if (!edits.length) continue;
        if (!merged.has(file)) merged.set(file, []);
        merged.get(file).push(...edits);
    }
    for (const [file, edits] of merged) {
        writeFileSync(file.fileName, applyEdits(file.text, edits));
        changed.add(file.fileName);
    }
}

// Follow type information within each script. The main window and workers
// may use different factories even for an identically named resource.
function recover(passes, changed) {
    const program = ts.createProgram(files, options, ts.createCompilerHost(options, true));
    const changes = [];
    for (const script of scripts) {
        const sources = script.map((name) => program.getSourceFile(name));
        for (const pass of passes) changes.push(...pass(program, sources));
    }
    apply(changes, changed);
}
function calls(changed) {
    const program = ts.createProgram(files, options, ts.createCompilerHost(options, true));
    apply(
        directCalls(
            program,
            files.map((name) => program.getSourceFile(name))
        ),
        changed
    );
}
export async function finishContracts(passes) {
    const changed = new Set();
    recover(passes, changed);
    calls(changed);
    for (const path of changed) writeFileSync(path, await prettier.format(read(path), { ...config, parser: 'typescript' }));
    console.log('Updated types and direct calls in ' + changed.size + ' files.');
}
