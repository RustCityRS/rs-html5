import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { orderUnions } from './union-order.mjs';

// Use the published mappings to distinguish inferred local declarations
// from the names that are actually part of an archived module.
const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const prettier = createRequire(resolve('package.json'))('prettier');
const config = read(new URL('../../../std/.prettierrc.json', import.meta.url));
export async function refineScripts(refine, finish) {
    // Module paths can change during the naming pass between invocations.
    const order = read('tools/order.json');
    for (const [script, files] of Object.entries(Array.isArray(order) ? { 'client.js': order } : order)) {
        const sources = new Map(files.map((path) => [path, readFileSync(path, 'utf8')]));
        const original = new Map(sources);
        refine(sources);
        let count = 0;
        for (const [path, text] of sources) {
            // The last layout pass also covers files without type changes.
            let result = text;
            if (original.get(path) !== text) result = await prettier.format(orderUnions(text), { ...config, parser: 'typescript' });
            if (finish) result = finish(result, path);
            if (original.get(path) === result) continue;
            writeFileSync(path, result);
            count++;
        }
        console.log(script + ' refined records in ' + count + ' files.');
    }
}
