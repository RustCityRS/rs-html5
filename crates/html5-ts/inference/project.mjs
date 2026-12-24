import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { branches } from './branches.mjs';
import { recoverScripts, verify, checkSources } from './check.mjs';
import { convertConstructors } from './constructors.mjs';
import { convertObjects } from './objects.mjs';
import { liftModules, modernizePrototypes, promoteConstructors } from './es-modules.mjs';
import { modernSyntax } from './syntax.mjs';
import { convertCallbacks } from './callbacks.mjs';
import {
    finishBindings,
    finishInputs,
    finishCallers,
    finishCasts,
    finishConstruction,
    finishDispatch,
    finishServices,
    finishSignatures,
    finishTypes,
    finishValues,
    recoverTypes
} from './nominal.mjs';
import { orderUnions } from './union-order.mjs';
import { mappingComments } from './mapping-comments.mjs';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const order = read('tools/order.json');
const annotate = mappingComments(read('tools/origins.json'));
unlinkSync('tools/origins.json');
const recovered = recoverScripts(order);
const scripts = Array.isArray(order) ? [order] : Object.values(order);
verify(recovered);
const prettier = createRequire(resolve('package.json'))('prettier');
const config = read(new URL('../../../std/.prettierrc.json', import.meta.url));
const format = (text) => prettier.format(text, { ...config, parser: 'typescript' });

const typed = new Set();
for (const [script, files] of Object.entries(Array.isArray(order) ? { 'client.js': order } : order)) {
    const originals = new Map();
    for (const [i, file] of files.entries()) {
        const existing = file.endsWith('.ts');
        const target = existing ? file : file.slice(0, -3) + '.ts';
        const input = existing ? readFileSync(file, 'utf8') : recovered.get(file).source;
        const body = existing ? branches(target, input) : input;
        const source = existing && body === input ? input : await format(body);
        originals.set(target, { file, existing, input, source });
        files[i] = target;
    }
    // Run over the complete script, including previously typed modules.
    // Workers sharing a mapped name can have different callers or bases.
    const sources = new Map([...originals].map(([path, entry]) => [path, entry.source]));
    convertConstructors(sources);
    modernizePrototypes(sources);
    convertObjects(sources);
    liftModules(sources);
    promoteConstructors(sources);
    modernSyntax(sources);
    convertCallbacks(sources);
    recoverTypes(sources);
    let changed = 0;
    for (const [target, body] of sources) {
        if (typed.has(target)) continue;
        const { file, existing, input, source } = originals.get(target);
        const commented = annotate(target, orderUnions(body), recovered.get(file)?.instances);
        const result = commented === source ? source : await format(commented);
        if (result !== source) changed++;
        if (!existing || result !== input) writeFileSync(target, result, { flag: existing ? 'w' : 'wx' });
        if (!existing) unlinkSync(file);
        typed.add(target);
    }
    console.log(script + ' converted ' + changed + ' of ' + files.length + ' source files.');
}
checkSources(scripts);
writeFileSync('tools/order.json', JSON.stringify(order, null, 2) + '\n');
console.log(typed.size + ' TypeScript files.');
const { refineScripts } = await import('./finish-records.mjs');
await refineScripts(finishTypes);
await import('./finish-names.mjs');
await import('./finish-scopes.mjs');
await import('./finish-modules.mjs');
await import('./finish-render.mjs');
await import('./finish-data.mjs');
await import('./finish-classes.mjs');
await import('./finish-groups.mjs');
await import('./finish-instances.mjs');
await import('./finish-interfaces.mjs');
await import('./finish-objects.mjs');
await refineScripts(finishValues);
const { modernModules } = await import('./finish-modern.mjs');
await refineScripts(modernModules);
const { conditionLines } = await import('./condition-lines.mjs');
await refineScripts(finishConstruction, conditionLines);
await refineScripts(finishCasts, conditionLines);
await refineScripts(finishCallers, conditionLines);
await refineScripts(finishDispatch, conditionLines);
await refineScripts(finishServices, conditionLines);
await refineScripts(finishSignatures, conditionLines);
await refineScripts(finishBindings, conditionLines);
await refineScripts(finishInputs, conditionLines);
