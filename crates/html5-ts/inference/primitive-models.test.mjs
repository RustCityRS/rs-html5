import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { primitiveModels } = await import('./primitive-models.mjs');

const model = `interface Input {
    data: number;
    primitive: { getRGBA: () => number; colours: () => number[]; bones: () => unknown };
}
export interface ModelRaw_ { count: () => number; size: () => number }
export const ModelRaw_ = (arg0: Input) => {
    if (arg0.data !== undefined) {
        use(arg0.data);
    } else if (arg0.primitive !== undefined) {
        const colours = arg0.primitive.colours();
        if (colours !== undefined) use(colours);
    } else throw 0;
    const result: ModelRaw_ = {
        count(): number { return 0; },
        size(): number { return 3; }
    };
    return result;
};`;
const primitive = `import { ModelRaw_ } from '../model/ModelRaw';
interface Options { segments: number; materialRgba: number; bone: number }
export interface class_38 {
    getRGBA: () => number;
    colours: () => undefined;
    bones: () => number[];
    build: () => unknown;
}
export const class_38 = (arg0: Options) => {
    let bone = -1;
    if (arg0.segments !== undefined && arg0.materialRgba !== undefined) {
        if (arg0.bone !== undefined) bone = arg0.bone;
    } else throw 0;
    const result: class_38 = {
        getRGBA() { return arg0.materialRgba; },
        colours() { return undefined; },
        bones() { return [bone]; },
        build() { return (ModelRaw_ as ((arg0: { primitive: class_38 }) => unknown) & typeof ModelRaw_)({ primitive: result }); }
    };
    return result;
};`;

function run(sources) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, types: [], noResolve: true, noLib: true };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (name) => sources[name];
    const program = ts.createProgram(Object.keys(sources), options, host);
    const result = { ...sources };
    for (const { file, edits } of primitiveModels(program, program.getSourceFiles())) {
        result[file.fileName] = applyEdits(file.text, edits);
    }
    return result;
}

test('infers primitive builder contracts for generated and worker identifiers', () => {
    for (const name of ['ModelRaw_', 'ModelRaw']) {
        const result = run({
            'src/model/ModelRaw.ts': model.replaceAll('ModelRaw_', name),
            'src/unidentified/class_38.ts': primitive.replaceAll('ModelRaw_', name)
        });
        const raw = result['src/model/ModelRaw.ts'];
        const builder = result['src/unidentified/class_38.ts'];
        assert.ok(raw.includes('data?: number;'));
        assert.ok(raw.includes('primitive?: { getRGBA: () => number; colours: () => number[] | undefined; bones: () => number[] }'));
        assert.ok(raw.includes('count: () => 0; size: () => number'));
        assert.ok(raw.includes('count(): 0 { return 0; }'));
        assert.ok(builder.includes('segments: number; materialRgba: number; bone?: number'));
        assert.ok(builder.includes('build: () => ' + name));
        assert.ok(builder.includes('return ' + name + '({ primitive: result });'));
        assert.deepEqual(run(result), result);
    }
});

test('leaves unrelated builders alone when a method returns a different factory', () => {
    const source = { 'src/unidentified/class_38.ts': primitive.replace('return (ModelRaw_', 'return (other') };
    assert.deepEqual(run(source), source);
});
