import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { basename } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { ts } = await import('./compiler.mjs');
const { scriptState } = await import('./scripts.mjs');
process.chdir(cwd);

const names = new Map(['ClientScript', 'ClientScriptState', 'ScriptRunner'].map((key) => [key, key + '.js']));

function modules() {
    return new Map([
        [
            'ClientScript.js',
            {
                source: [
                    'interface Decoded {',
                    '    instructions: null | { execute(): void }[];',
                    '    intOperands: null | Int32Array;',
                    '    objectOperands: null | (string | { high: number; low: number })[];',
                    '    first(): null | { execute(): void }[];',
                    '    second(): null | Int32Array;',
                    '    third(): null | (string | { high: number; low: number })[];',
                    '    name(): null | string;',
                    '}',
                    'export const ClientScript = { prototype: {} as Decoded };',
                    'ClientScript.prototype.first = function(this: Decoded) { return this.instructions; };',
                    'ClientScript.prototype.second = function(this: Decoded) { return this.intOperands; };',
                    'ClientScript.prototype.third = function(this: Decoded) { return this.objectOperands; };'
                ].join('\n')
            }
        ],
        [
            'ClientScriptState.js',
            {
                source: [
                    'export interface ClientScriptState {',
                    '    script: null;',
                    '    instructions: unknown;',
                    '    intOperands: null;',
                    '    objectOperands: null;',
                    '    commandPointer: number;',
                    '}'
                ].join('\n')
            }
        ],
        [
            'ScriptRunner.js',
            {
                source: [
                    "import type { ClientScriptState } from './ClientScriptState';",
                    'interface ScriptRunnerOptions12 {',
                    '    first: () => unknown;',
                    '    second: () => unknown;',
                    '    third: () => unknown;',
                    '    name: () => unknown;',
                    '}',
                    'export const start = function(active: ScriptRunnerOptions12, state: ClientScriptState) {',
                    '    state.script = active;',
                    '    state.instructions = active.first();',
                    '    state.intOperands = active.second();',
                    '    state.objectOperands = active.third();',
                    '    state.instructions?.[0].execute();',
                    '    return state.intOperands?.byteLength;',
                    '};'
                ].join('\n')
            }
        ]
    ]);
}

test('a live script and its operand arrays share the decoded types without changing emitted JavaScript', () => {
    const files = modules();
    scriptState(names, files);
    const state = files.get('ClientScriptState.js').source;
    assert.match(state, /script: LoadedClientScript \| null/);
    assert.match(state, /extends ScriptOperands/);
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, types: [], skipLibCheck: true, strict: true };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    const lookup = (file) => files.get(basename(file).replace(/\.ts$/, '.js'))?.source;
    host.fileExists = (file) => lookup(file) !== undefined || fileExists(file);
    host.readFile = (file) => lookup(file) ?? readFile(file);
    const program = ts.createProgram(
        [...names.keys()].map((key) => key + '.ts'),
        options,
        host
    );
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    const erase = (source) => ts.transpileModule(source, { compilerOptions: options }).outputText;
    for (const [file, original] of modules()) assert.equal(erase(files.get(file).source), erase(original.source));
    const once = structuredClone(files);
    scriptState(names, files);
    assert.deepEqual(files, once);
});

test('incomplete, conflicting and unrelated script assignments leave all three modules intact', () => {
    for (const [key, from, to] of [
        ['ClientScript', 'return this.intOperands', 'return this.objectOperands'],
        ['ClientScript', 'second(): null | Int32Array', 'second(): number[]'],
        ['ClientScript', 'ClientScript.prototype.third', 'Unrelated.prototype.third'],
        ['ScriptRunner', 'active.first()', 'other.first()'],
        ['ScriptRunner', 'active.third()', 'active.third(2)'],
        ['ScriptRunner', 'state.intOperands', 'other.intOperands'],
        ['ClientScriptState', 'instructions: unknown', 'instructions: string[]']
    ]) {
        const files = modules();
        const module = files.get(names.get(key));
        module.source = module.source.replace(from, to);
        const before = structuredClone(files);
        scriptState(names, files);
        assert.deepEqual(files, before);
    }
});
