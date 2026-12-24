import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';

const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function refine(files) {
    const sources = new Map(Object.entries(files));
    finishValues(sources);
    const emit = (t) =>
        ts.transpileModule(t, {
            compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, verbatimModuleSyntax: true }
        }).outputText;
    for (const [name, text] of sources) assert.equal(emit(text), emit(files[name]), name);
    return Object.fromEntries(sources);
}

const hub = `export class Output { static write(s: string) {} }
    export class Archive { static read() {return undefined;} }
    export class Hub {
        // 314 obf: worker.m.o
        static output=Output;
        // 314 obf: worker.m.a
        static archive=Archive;
    }`;

test('a failed property refinement preserves a valid sibling and the copy used by the installer', () => {
    const shape = `{
        // 314 obf: worker.o
        output: { write: (s: unknown) => void };
        // 314 obf: worker.a
        archive: { read: () => string };
        seed: number;
    }`;
    const out = refine({
        'registry.ts': hub,
        'use.ts': `let current: ${shape};
        export function init(arg: ${shape}) { current=arg; }
        export function use() { current.output.write('ready'); return current.archive.read().length; }`
    });
    assert.equal(out['use.ts'].match(/output: typeof Output/g)?.length, 2);
    assert.equal(out['use.ts'].match(/archive: \{ read:/g)?.length, 2);
    assert.match(out['use.ts'], /import type \{ Output \}/);
    assert.doesNotMatch(out['use.ts'], /import type \{ Archive/);
});

test('require agreement between all real declarations of a mapped field', () => {
    const source = `export function use(a:{
        // 314 obf: worker.o
        output:{write:(s:string)=>void};
        seed:number;
    }) {a.output.write("x");}`;
    const other = `export class Console {static write(s:string){}}
        export class Printer {
            // 314 obf: worker.b.o
            static output=Console;
        }`;
    assert.equal(refine({ 'registry.ts': hub, 'printer.ts': other, 'use.ts': source })['use.ts'], source);
    const isolated = source.replace('worker.o', 'different.o');
    assert.equal(refine({ 'registry.ts': hub, 'use.ts': isolated })['use.ts'], isolated);
});

test('propagate a concrete input from a mapped module field to a method installed on the class', () => {
    const shape = `{
        // 45 obf: backend.t
        read:()=>number;
    }`;
    const out = refine({
        'types.ts': `export class Source {
            // 45 obf: backend.b.t
            read(){return 1;}
            reset(){}
        }
        export class Other {
            // 45 obf: backend.c.t
            read(){return 2;}
            clear(){}
        }`,
        'handlers.ts': `export class Handlers {
            // 45 obf: backend.h.a
            static consume:(a:${shape})=>void;
        }
        Object.assign(Handlers,{
            // 45 obf: backend.h.a
            consume(a:${shape}) {a.read();}
        });
        export class App {
            // 45 obf: backend.p.u
            static handlers=Handlers;
        }`,
        'use.ts': `import type {Source} from './types';
            export function read(services: {
                // 45 obf: backend.u
                handlers:{ consume:(a:unknown)=>void };
                ctx:string;
            }, input:Source){services.handlers.consume(input);}`
    });
    assert.match(out['use.ts'], /handlers:typeof Handlers/);
    assert.equal(out['handlers.ts'].match(/a:Source/g)?.length, 2);
});
