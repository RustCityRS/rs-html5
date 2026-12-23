import { readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { ts } from './compiler.mjs';
import { fernflower, namingPlan } from './fernflower.mjs';
import { checkSources } from './check.mjs';

const read = (path) => readFileSync(path, 'utf8');
const json = (path) => JSON.parse(read(path));
const prettier = createRequire(resolve('package.json'))('prettier');
const style = json(new URL('../../../std/.prettierrc.json', import.meta.url));
const order = json('tools/order.json');
const scripts = Array.isArray(order) ? { 'client.js': order } : order;
const { clientRevision } = json('package.json');
const mapping = read(process.argv[2] ?? new URL('../../../clients/rs3/' + clientRevision + '/mapping.tsv', import.meta.url));
const rows = mapping
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split('\t'));
const reserved = new Set();
const shared = new Set(),
    paths = new Set();
for (const list of Object.values(scripts)) {
    for (const path of list) {
        if (paths.has(path)) shared.add(path);
        paths.add(path);
        for (const word of read(path).matchAll(/\b(?:class|field|method)_\d+\b/g)) reserved.add(word[0]);
    }
}
const { forScript, allocate } = namingPlan(rows, reserved);
const names = {};
const options = {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    moduleDetection: ts.ModuleDetectionKind.Force,
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    types: []
};
for (const [script, list] of Object.entries(scripts)) {
    const config = forScript(script === 'client.js' ? 'bootstrap' : script.slice(0, -3));
    const program = ts.createProgram(list, options);
    const files = list.map((path) => program.getSourceFile(path));
    const { results, runtime } = fernflower(
        program,
        files.filter((file) => !shared.has(file.fileName) && !file.fileName.startsWith('src/host/')),
        config,
        allocate
    );
    names[script] = runtime;
    for (const [i, file] of files.entries()) {
        const old = list[i];
        const next = results.get(file);
        if (next !== undefined) writeFileSync(old, await prettier.format(next, { ...style, parser: 'typescript' }));
        const target = config.classes.get(old.split('/').at(-1).slice(0, -3));
        if (target) {
            const path = old.slice(0, old.lastIndexOf('/') + 1) + target + '.ts';
            if (existsSync(path)) throw new Error('Duplicate generated class ' + path);
            renameSync(old, path);
            list[i] = path;
        }
    }
    console.log(script + ' applied fallback names in ' + results.size + ' files.');
}
checkSources(Object.values(scripts));
writeFileSync('tools/order.json', JSON.stringify(order, null, 2) + '\n');
writeFileSync('tools/names.json', JSON.stringify(names, null, 2) + '\n');
