import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { applyEdits, ts } from './compiler.mjs';
import { archiveResults } from './archive-results.mjs';
import { configLists } from './config-lists.mjs';
import { privateBindings } from './private-bindings.mjs';

const read = (path) => readFileSync(path, 'utf8');
const prettier = createRequire(resolve('package.json'))('prettier');
const config = JSON.parse(read(new URL('../../../std/.prettierrc.json', import.meta.url)));
const order = JSON.parse(read('tools/order.json'));
const scripts = Array.isArray(order) ? [order] : Object.values(order);
const options = {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    moduleDetection: ts.ModuleDetectionKind.Force,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: []
};

// Allocate implementation names after the public properties in every script
// have a stable number, including the methods shared by several classes.
const paths = new Set(scripts.flat());
let next = 1;
const privateFiles = [];
for (const path of paths) {
    const source = read(path);
    for (const match of source.matchAll(/\bmethod_(\d+)\b/g)) next = Math.max(next, Number(match[1]) + 1);
    if (!path.startsWith('src/host/') && (/^for \(/m.test(source) || /\bvar\d+(?:_\d+)?\s*=\s*(?:\(|function\b|async\b)/.test(source)))
        privateFiles.push(path);
}
const touched = new Set();
for (const list of scripts) {
    if (!list.some((f) => /\/(?:Js5Archive|Js5ConfigGroup)\.ts$/.test(f))) continue;
    const program = ts.createProgram(list, options);
    const files = list.map((path) => program.getSourceFile(path));
    for (const recover of [configLists, archiveResults]) {
        for (const { file, edits } of recover(program, files)) {
            const path = file.fileName;
            if (!edits.length) continue;
            if (touched.has(path)) throw new Error('Overlapping type changes in ' + path);
            writeFileSync(path, applyEdits(file.text, edits));
            touched.add(path);
        }
    }
}
// Rebind to the finished parameter and factory types before resolving nested
// functions. No imports are needed to identify a private lexical binding.
const program = ts.createProgram(privateFiles, { ...options, noResolve: true, noLib: true });
const checker = program.getTypeChecker();
for (const file of program.getSourceFiles()) {
    if (file.isDeclarationFile || !paths.has(file.fileName)) continue;
    const edits = privateBindings(file, checker, () => 'method_' + next++);
    if (!edits.length) continue;
    writeFileSync(file.fileName, applyEdits(file.text, edits));
    touched.add(file.fileName);
}
for (const path of touched) writeFileSync(path, await prettier.format(read(path), { ...config, parser: 'typescript' }));
console.log('Refined configuration types and private bindings in ' + touched.size + ' files.');
