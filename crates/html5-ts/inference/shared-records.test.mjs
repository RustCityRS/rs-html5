import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { sharedRecords } = await import('./shared-records.mjs');

function transform(files, scripts = [Object.keys(files)]) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => files[path];
    const program = ts.createProgram(Object.keys(files), options, host);
    const result = { ...files };
    for (const names of scripts) {
        const sources = names.map((path) => program.getSourceFile(path));
        for (const { file, edits } of sharedRecords(program, sources)) result[file.fileName] = applyEdits(file.text, edits);
    }
    return result;
}

const runtime = `// 780 mapped synthetic interface
interface RuntimeHelpers {
    // 780 obf: bootstrap._abc
    method_14: <T, Args extends unknown[]>(self: T, base: (this: T, ...args: Args) => void, ...args: Args) => void;
}
export function runtime(v: RuntimeHelpers) { return v; }`;
const owner = '// 780 obf: bootstrap.abc\nexport const BrowserRuntime = undefined;';

test('share runtime helper methods within each main or worker script and preserve the owner mapping', () => {
    const worker = runtime.replaceAll('bootstrap.', 'f.').replaceAll('method_14', 'method_992');
    const files = {
        'core/BrowserRuntime.ts': owner,
        'game/Menu.ts': runtime,
        'game/Model.ts': runtime,
        'workers/f/core/BrowserRuntime.ts': owner.replace('bootstrap.', 'f.'),
        'workers/f/Effect.ts': worker,
        'workers/f/Model.ts': worker
    };
    const keys = Object.keys(files);
    const groups = [keys.slice(0, 3), keys.slice(3)];
    const result = transform(files, groups);
    assert.match(result[keys[0]], /export type RuntimeHelpers = \{\s+\/\/ 780 obf: bootstrap\._abc\s+method_14:/);
    assert.ok(result[keys[0]].endsWith(owner));
    assert.match(result[keys[3]], /\/\/ 780 obf: f\._abc\s+method_992:/);
    assert.doesNotMatch(result[keys[3]], /method_14/);
    assert.match(result[keys[1]], /import type \{ RuntimeHelpers \} from '\.\.\/core\/BrowserRuntime';/);
    assert.match(result[keys[4]], /import type \{ RuntimeHelpers \} from '\.\/core\/BrowserRuntime';/);
    assert.doesNotMatch(Object.values(result).join('\n'), /interface RuntimeHelpers/);
    assert.deepEqual(transform(result, groups), result);
});

test('use the packet word pair for matching high/low contracts and retain non-identical structures and value literals', () => {
    const words = `// 831 mapped synthetic interface
interface Int64Parts { high: number; low: number; }`;
    const result = transform({
        'Packet.ts': `${words}
export class Packet {
    g8(): { high: number; low: number } { return { high: 2, low: 3 }; }
    p8(input: Int64Parts): void {}
}`,
        'User.ts': `import { Packet } from './Packet';
${words.replace('high: number; low: number;', 'low: number; high: number;')}
export function write(p: Packet, val: Int64Parts) { p.p8(val); }`,
        'Types.ts': `import type { Packet } from './Packet';
export type Value = { high: number; low: number };
export type Optional = { high: number; low?: number };
export type Immutable = { readonly high: number; low: number };`
    });
    assert.match(result['Packet.ts'], /export type Int64Parts = \{ high: number; low: number; \};/);
    assert.match(result['Packet.ts'], /g8\(\): Int64Parts \{ return \{ high: 2, low: 3 \};/);
    assert.match(result['User.ts'], /import \{ Packet, type Int64Parts \} from '\.\/Packet';/);
    assert.match(result['Types.ts'], /import type \{ Packet, Int64Parts \} from '\.\/Packet';/);
    assert.match(result['Types.ts'], /type Value = Int64Parts;/);
    assert.match(result['Types.ts'], /low\?: number/);
    assert.match(result['Types.ts'], /readonly high: number/);
});

test('do not move incompatible, module-dependent or declaration-merged records', () => {
    const local = runtime.replace('self: T', 'self: Scope');
    for (const files of [
        { 'A.ts': runtime, 'B.ts': runtime.replace('method_14:', 'method_14?:') },
        { 'A.ts': runtime, 'B.ts': runtime.replace('bootstrap._abc', 'bootstrap._other') },
        { 'A.ts': 'type Scope = string;\n' + local, 'B.ts': 'type Scope = boolean;\n' + local },
        { 'A.ts': runtime, 'B.ts': runtime + '\ninterface RuntimeHelpers { extra: string; }' }
    ]) {
        const sources = { 'BrowserRuntime.ts': owner, ...files };
        assert.deepEqual(transform(sources), sources);
    }
});
