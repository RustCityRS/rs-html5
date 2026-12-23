import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { particleArrays } = await import('./particle-arrays.mjs');

function transform(sources) {
    const opts = {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        strict: true,
        noLib: true,
        types: []
    };
    const host = ts.createCompilerHost(opts, true);
    host.readFile = (path) => sources[path];
    host.fileExists = (path) => Object.hasOwn(sources, path);
    host.directoryExists = () => true;
    const program = ts.createProgram(Object.keys(sources), opts, host);
    const output = { ...sources };
    for (const { file, edits } of particleArrays(program, program.getSourceFiles())) {
        output[file.fileName] = applyEdits(file.text, edits);
    }
    return output;
}

function evaluate(text, dependencies = {}) {
    const exports = {};
    const { outputText } = ts.transpileModule(text, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
    });
    runInNewContext(outputText, { exports, require: (key) => dependencies[key] });
    return exports;
}

for (const [name, buffer] of [
    ['ModelParticleSource', 'AssetTransferBuffer'],
    ['class_118', 'Packet']
]) {
    test(name + ' restores serialized arrays in place and clones live particles separately', () => {
        const path = '/' + name + '.ts';
        const sources = {
            ['/' + buffer + '.ts']: 'export interface ' + buffer + ' { read(): number; }',
            [path]: `
interface ${name}Options {
    vertexA: number;
    group: number;
    packet: { read: () => number };
}
export interface ${name} {
    group: () => number | undefined;
    serialize: () => { vertexA: number; group: number | undefined };
}
export const ${name} = (arg0: ${name}Options) => {
    const value = arg0.vertexA !== undefined ? arg0.vertexA : arg0.packet.read();
    return { group: () => arg0.group, serialize: () => ({ vertexA: value, group: arg0.group }) };
};`,
            '/ModelRT7.ts': `import { ${name} } from './${name}';
interface ModelRT7Entry { serialize: () => unknown; }
interface OldReader { read: () => number; }
export interface ModelRT7 { particleEmitter: { serialize: () => unknown }[] | undefined; get(): { serialize: () => unknown }[] | undefined; }
let copy: (items: { serialize: () => unknown }[]) => unknown[];
copy = (items: { serialize: () => unknown }[]) => {
    const result = new Array<unknown>(items.length);
    for(let i = 0; i < items.length; i++) result[i] = (${name} as any)(items[i].serialize());
    return result;
};
export class ModelRT7 {
    get(): { serialize: () => unknown }[] | undefined { return this.particleEmitter; }
    restore(data: { particleEmitter: unknown }) {
        this.particleEmitter = data.particleEmitter as { serialize: () => unknown }[] | undefined;
        if (this.particleEmitter !== undefined) {
            for(let i = 0; i < this.particleEmitter.length; i++)
                (this.particleEmitter[i] as unknown) = (${name} as any)(this.particleEmitter[i]);
        }
    }
    read(packet: OldReader) {
        this.particleEmitter = new Array<ModelRT7Entry>(1);
        (this.particleEmitter[0] as unknown) = (${name} as any)({ packet: packet });
    }
    clone() { if (this.particleEmitter) (this.particleEmitter as unknown[]) = copy(this.particleEmitter); }
}`
        };
        if (buffer === 'Packet') {
            sources['/AssetTransferBuffer.ts'] = 'export interface AssetTransferBuffer { read(): number; transfer(): void; }';
            sources['/jobs/BuildCombinedLocationWorker.ts'] = `
interface BuildCombinedLocationWorkerSource { read: () => number; }
export class BuildCombinedLocationWorker {
    constructor(arg0: BuildCombinedLocationWorkerSource) {}
}`;
        }
        const result = transform(sources);
        if (buffer === 'Packet') {
            const worker = result['/jobs/BuildCombinedLocationWorker.ts'];
            assert.match(worker, /constructor\(arg0: Packet\)/);
            assert.doesNotMatch(worker, /BuildCombinedLocationWorkerSource|AssetTransferBuffer/);
        }
        const model = result['/ModelRT7.ts'];
        assert.ok(model.includes('particleEmitter: ' + name + '[] | undefined'));
        assert.ok(model.includes('new Array<' + name + '>'));
        assert.ok(result[path].includes('packet?: ' + buffer));
        assert.doesNotMatch(model, /ModelRT7Entry|as any|OldReader/);
        assert.deepEqual(transform(result), result);
        for (const input of [sources, result]) {
            const { ModelRT7 } = evaluate(input['/ModelRT7.ts'], { ['./' + name]: evaluate(input[path]) });
            const instance = new ModelRT7();
            const raw = [{ vertexA: 3, group: 7 }];
            instance.restore({ particleEmitter: raw });
            assert.equal(instance.get(), raw);
            assert.equal(raw[0].serialize().vertexA, 3);
            instance.clone();
            assert.notEqual(instance.get(), raw);
            assert.notEqual(instance.get()[0], raw[0]);
            assert.equal(instance.get()[0].group(), 7);
            instance.read({ read: () => 5 });
            assert.equal(instance.get()[0].serialize().vertexA, 5);
            assert.equal(instance.get()[0].group(), undefined);
        }
    });
}
