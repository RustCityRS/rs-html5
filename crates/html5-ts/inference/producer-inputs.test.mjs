import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { producerInputs } = await import('./producer-inputs.mjs');

const providers = `export class Provider {
    // 14 obf: work.p.a
    static ready() { return false; }
    // 14 obf: work.p.b
    static next(): Source | null { return null; }
}`;

const peer = `let another: {
    // 14 obf: work.a
    ready: () => boolean;
    // 14 obf: work.b
    next: () => Source;
};`;

const source = `export class Source {
    // 14 obf: work.s.x
    read() { return 1; }
    close() {}
}
export class Alternative {
    // 14 obf: work.t.x
    read() { return 2; }
    reset() {}
}`;

const shape = `{
    // 14 obf: work.x
    read: () => number;
}`;

const consumer = `let init: (this: Target, input: ${shape}) => void;
export class Target {
    constructor(id: number, input: ${shape});
    constructor(id: number, input?: ${shape}) {
        if (input === undefined) throw new Error();
        init.call(this, input);
    }
}
init = function (this: Target, input: ${shape}) { input.read(); };
`;

const loader = `function load(provider: {
    // 14 obf: work.a
    ready: () => unknown;
    // 14 obf: work.b
    next: () => unknown;
}) {
    let item: unknown;
    item = provider.next();
    if (item === undefined) return;
    return new (Target as (new (id: number, obj: typeof item) => Target) & typeof Target)(1, item);
}`;

function run(producer, use = loader, target = consumer) {
    const text = [source, producer, target, use].join('\n');
    const options = { strict: true, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    const compile = (input) => {
        host.readFile = (f) => (f === 'fixture.ts' ? input : read(f));
        const program = ts.createProgram(['fixture.ts'], options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            []
        );
        return program;
    };
    const program = compile(text);
    const changes = producerInputs(program, [program.getSourceFile('fixture.ts')], ({ node, candidate }) => ({
        file: node.getSourceFile(),
        edits: [[node.getStart(), node.end, candidate.name]]
    }));
    if (!changes.length) return [];
    const result = applyEdits(
        text,
        changes.flatMap((c) => c.edits)
    );
    compile(result);
    assert.equal(
        ts.transpileModule(result, { compilerOptions: options }).outputText,
        ts.transpileModule(text, { compilerOptions: options }).outputText
    );
    return changes.map((c) => c.edits[0][2]);
}

test('an exported producer resolves ambiguous constructor inputs, overloads and forwarded initializers', () => {
    assert.deepEqual(run(providers), Array(4).fill('Source'));
});

test('only a guarded constructor with an actual null input receives a nullable type', () => {
    const use = loader + '\nnew (Target as (new (id: number, obj: null) => Target) & typeof Target)(0, null);';
    const guarded = consumer.replace('init.call(this, input);', 'if (input !== null) init.call(this, input);');
    assert.deepEqual(run(providers, use, guarded), ['Source | null', 'Source | null', 'Source', 'Source']);
    assert.deepEqual(run(providers, loader, guarded), Array(4).fill('Source'));
    assert.deepEqual(run(providers, use), Array(4).fill('Source'));
});

test('a worker can use a partial provider declaration with matching original sibling keys', () => {
    assert.deepEqual(run(peer), Array(4).fill('Source'));
    assert.deepEqual(run(peer.replace('work.a', 'work.z')), []);
    assert.deepEqual(run(peer.replaceAll('work.', 'other.')), []);
});

test('conflicting mapped results or local writes do not select a constructor input', () => {
    assert.deepEqual(run(peer + peer.replace('another', 'second').replace('Source', 'Alternative')), []);
    assert.deepEqual(
        run(providers, loader.replace('item = provider.next();', 'item = provider.next(); if(provider.ready()) item = new Alternative();')),
        []
    );
    assert.deepEqual(run(providers, loader, consumer.replaceAll('work.x', 'work.y')), []);
});
