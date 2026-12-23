import assert from 'node:assert/strict';
import { test } from 'node:test';
import { basename, resolve } from 'node:path';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { effectArrays } = await import('./effect-arrays.mjs');

const base = `
export const Effect = () => {
    const result = {};
    (result as { isEnabled(): boolean }).isEnabled = (): boolean => true;
    return result;
};
`;
const entry = (name, bind) => `
import { Effect } from './Effect';
interface Options {
    renderer: { ${bind ? 'viewportWidth' : 'height'}: number };
    ${bind ? 'js5ResourceProvider: { open(): void };' : ''}
}
interface UniformTarget { uniform(): void; }
interface Instance {
    reset: () => void;
    ${bind ? 'bind: (arg0: UniformTarget) => void;' : 'step: (arg0: number) => void;'}
}
export const ${name} = (arg0: Options) => {
    let result: Instance | null = null;
    if (arg0.renderer !== undefined) {
        result = Effect() as Instance | null;
    } else {
        throw new Error('renderer');
    }
    result!.reset = () => {};
    ${bind ? 'result!.bind = (program) => program.uniform();' : 'result!.step = (time) => {};'}
    return result;
};
`;
const state = `
import { class_12 } from './class_12';
import { Animated } from './Animated';
// 783 obf: worker.test
interface GLProgram { active: boolean; }
const EffectId = { lamp: 0, animated: 1 } as const;
interface Renderer { viewportWidth: number; }
interface EffectStateOptions { renderer: Renderer; js5ResourceProvider: unknown; }
interface EffectState {
    bind: (id: number, program: unknown) => void;
    tick: (time: number) => void;
    find: (id: number) => unknown;
}
interface Slot {
    // 783 obf: worker.test.enabled
    isEnabled: () => unknown;
    reset: () => void;
    bind: (arg0: unknown) => void;
    step: (time: number) => void;
}
export const EffectState = (input: EffectStateOptions) => {
    let renderer: Renderer;
    const table = new Array<Slot>(0);
    renderer = input.renderer;
    (table[EffectId.lamp] as unknown) = (class_12 as typeof class_12)({ renderer: renderer, js5ResourceProvider: input.js5ResourceProvider });
    (table[EffectId.animated] as unknown) = Animated({ renderer: renderer });
    return {
        bind(id: number, program: unknown) { table[id].bind(program); },
        tick(time: number) { table[EffectId.animated].step(time); },
        find(id: number) { return table[id]; }
    };
};
`;
const sources = {
    'Effect.ts': base,
    'class_12.ts': entry('class_12', true),
    'Animated.ts': entry('Animated', false),
    'EffectState.ts': state
};
function compile(files) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.Latest,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        types: [],
        skipLibCheck: true
    };
    const host = ts.createCompilerHost(options, true);
    const original = host.readFile;
    host.readFile = (path) => files[basename(path)] ?? original(path);
    const exists = host.fileExists;
    host.fileExists = (path) => Object.hasOwn(files, basename(path)) || exists(path);
    return ts.createProgram(
        Object.keys(files).map((name) => resolve(name)),
        options,
        host
    );
}
function changes(files) {
    const program = compile(files);
    return effectArrays(
        program,
        program.getSourceFiles().filter((f) => !f.isDeclarationFile)
    );
}

test('derive common methods, renderer constraints and dispatch IDs from heterogeneous effect registrations', () => {
    const result = { ...sources };
    for (const { file, edits } of changes(sources)) result[basename(file.fileName)] = applyEdits(file.text, edits);
    assert.match(result['Effect.ts'], /worker.test.enabled\s+isEnabled: \(\) => boolean;/);
    assert.match(result['class_12.ts'], /interface Instance extends Effect/);
    assert.doesNotMatch(result['class_12.ts'], /result!|Instance \| null/);
    assert.match(result['EffectState.ts'], /table\[EffectId.lamp\] = class_12\(/);
    assert.match(result['EffectState.ts'], /table\[EffectId.animated\] = Animated\(/);
    assert.match(result['EffectState.ts'], /bind\(id: typeof EffectId.lamp, program: EffectProgram\)/);
    assert.match(result['EffectState.ts'], /find: \(id: number\) => RegisteredEffect;/);
    assert.deepEqual(changes(result), []);
    const program = compile(result);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
});

test('leave registrations intact if a factory can return null or a static ID lacks its dispatch hook', () => {
    assert.deepEqual(
        changes({ ...sources, 'Animated.ts': sources['Animated.ts'].replace("throw new Error('renderer');", 'return null;') }),
        []
    );
    assert.deepEqual(
        changes({ ...sources, 'EffectState.ts': state.replace('table[EffectId.animated].step', 'table[EffectId.lamp].step') }),
        []
    );
});
