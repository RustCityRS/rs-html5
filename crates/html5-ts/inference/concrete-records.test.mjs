import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { concreteRecords } = await import('./concrete-records.mjs');

function transform(code) {
    const files = {
        '/Packet.ts': `export interface Packet { read: () => number; write: (value: number) => void; }
export const Packet = (): Packet => ({ read: () => 1, write() {} });`,
        '/Source.ts': `import { Packet } from './Packet';
export const create = () => Packet();`,
        '/Client.ts': code
    };
    const options = {
        strict: true,
        noLib: true,
        types: [],
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler
    };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => files[file];
    host.fileExists = (file) => Object.hasOwn(files, file);
    host.directoryExists = () => true;
    const program = ts.createProgram(Object.keys(files), options, host);
    for (const { file, edits } of concreteRecords(program, program.getSourceFiles())) files[file.fileName] = applyEdits(file.text, edits);
    return files['/Client.ts'];
}

test('traces a factory result across a module boundary and preserves the nullable store', () => {
    const code = transform(`import { create } from './Source';
// 822 mapped synthetic interface
interface Reader { read: () => number; }
let value: Reader | undefined;
value = create();
value.read();
value = undefined;`);
    assert.match(code, /import type \{ Packet \} from '\.\/Packet'/);
    assert.match(code, /value: Packet \| undefined/);
    assert.doesNotMatch(code, /Reader|synthetic| as /);
    assert.equal(transform(code), code);
});

test('rejects lookalikes, mixed producers, stronger input requirements and explicit domain declarations', () => {
    for (const [contract, init, extra] of [
        ['read: () => number', '{read: () => 1}', ''],
        ['read: () => number', 'Packet()', 'stored = { read: () => 1 };'],
        ['write: (arg0?: unknown) => void', 'Packet()', ''],
        ['read: () => number', 'Packet()', 'stored = new Another();']
    ]) {
        const code = `import { Packet } from './Packet';
export class Another { read() { return 2; } }
// 858 mapped synthetic interface
interface Original { ${contract} }
let stored: Original = ${init};
${extra}`;
        assert.equal(transform(code), code);
    }
    const explicit = `import { Packet } from './Packet';
// 858 obf: bootstrap.a
interface Reader { read: () => number; }
let r: Reader = Packet();`;
    assert.equal(transform(explicit), explicit);
});
