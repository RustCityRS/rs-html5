import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorArguments } = await import('./constructor-arguments.mjs');

function compile(text) {
    const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
    return ts.createProgram(['fixture.ts'], options, host);
}

function recover(text) {
    const program = compile(text);
    const file = program.getSourceFile('fixture.ts');
    const groups = constructorArguments(program, [file]);
    const result = applyEdits(
        text,
        groups.flatMap((group) => group.edits)
    );
    const diagnostics = ts.getPreEmitDiagnostics(compile(result));
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return result;
}

const subject = `
    export interface Item { value: unknown; }
    export class Item {
        constructor(id: unknown);
        constructor(id?: unknown) {
            if (id !== undefined) this.value = id;
            else throw new Error();
        }
        getValue(): unknown { return this.value; }
    }
`;

test('a cast on a constructor cannot hide the concrete argument from its overload, field and getter', () => {
    const result = recover(
        subject +
            `
        function make(id: number) { return new (Item as (new (arg: number) => Item) & typeof Item)(id); }
        function shadow(Item: new (key: string) => object) { return new Item('local'); }
    `
    );
    assert.match(result, /value: number/);
    assert.match(result, /constructor\(id: number\)/);
    assert.match(result, /constructor\(id\?: number\)/);
    assert.match(result, /getValue\(\): number/);
});

test('a forwarding factory links its public arguments to constructor assignments', () => {
    const result = recover(
        subject +
            `
        const factory = (id: unknown) => new Item(id);
        export const item = (factory as (key: string) => Item)('name');
    `
    );
    assert.match(result, /factory = \(id: string\)/);
    assert.match(result, /value: string/);
    assert.match(result, /getValue\(\): string/);
});

test('conflicting, opaque or escaped constructor inputs stay unspecialized', () => {
    for (const calls of [
        "new Item(2); new Item('x');",
        'function create(x: unknown) { return new Item(x as number); }',
        'new Item(2); const alias = Item; new alias(false);'
    ]) {
        const text = subject + calls;
        assert.equal(recover(text), text);
    }
});
