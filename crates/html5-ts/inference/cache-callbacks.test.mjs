import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { cacheCallbacks } = await import('./cache-callbacks.mjs');

const source = `export class Store<Item extends {} = {}> {
    readonly first: unknown;
    readonly second: unknown;
    readonly other: unknown;
    table: Record<number, Item | null> = {};
    constructor(options: {
        // original option
        before?: unknown;
        after?: unknown;
        unrelated?: unknown;
    }) {
        this.first = null;
        this.second = null;
        this.other = options.unrelated;
        if (options.before !== undefined && options.before !== null) this.first = options.before;
        if (options.after !== undefined && options.after !== null) this.second = options.after;
    }
    add(value: Item & { location?: number }, slot: number) {
        value.location = slot;
        this.table[slot] = value;
        if (this.first !== null) (this.first! as ((item: typeof value) => void) & typeof this.first)(value);
    }
    drop(entry: { location: number }) {
        this.table[entry.location] = null;
        if(this.second !== null) (this.second! as ((item: typeof entry) => void) & typeof this.second)(entry);
        if(this.other !== null) (this.other! as (n: number) => void)(entry.location);
    }
}`;

function rewrite(code, caller = '') {
    const inputs = new Map([
        ['Store.ts', code],
        ['Client.ts', caller]
    ]);
    const inspect = compiler(inputs);
    const { program, files } = inspect();
    const changes = cacheCallbacks(program, files);
    inputs.set(
        'Store.ts',
        applyEdits(
            code,
            changes.flatMap((c) => c.edits)
        )
    );
    const result = inspect();
    assert.deepEqual(
        result.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    assert.deepEqual(cacheCallbacks(result.program, result.files), []);
    return { text: inputs.get('Store.ts'), ...result };
}

test('infers constructor callback methods from stored items and matching removals', () => {
    const { text, program, files } = rewrite(
        source,
        `import {Store} from './Store';
class Model { activate() {} release() {} }
const typed = new Store<Model>({
    before(item) { item.activate(); },
    after(item) { item.release(); }
});
const wider: Store = typed;
const old = new Store({
    before(item: { activate(): void }) { item.activate(); },
    after(item: { release(): void }) { item.release(); }
});`
    );
    assert.match(text, /original option\s+before\?\(arg0: NoInfer<Item>\): void;/);
    assert.match(text, /after\?\(arg0: NoInfer<Item>\): void;/);
    assert.match(text, /this.first\(value\)/);
    assert.doesNotMatch(text, /this.first! as/);
    assert.match(text, /unrelated\?: unknown/);
    const checker = program.getTypeChecker();
    const typed = files[1].statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
    const context = checker.getContextualType(typed.arguments[0]);
    const model = checker.getTypeFromTypeNode(typed.typeArguments[0]);
    for (const method of typed.arguments[0].properties) {
        assert.ok(ts.isMethodSignature(context.getProperty(method.name.text).valueDeclaration));
        const actual = checker.getTypeAtLocation(method.parameters[0]);
        assert.ok(checker.isTypeAssignableTo(model, actual) && checker.isTypeAssignableTo(actual, model));
        assert.ok(actual.getProperty('activate') && actual.getProperty('release'));
    }
});

test('does not pair unrelated tables or mixed callback argument types', () => {
    const code = source
        .replace('constructor(options:', 'extra: Record<number, Item | null> = {}; constructor(options:')
        .replace('this.table[entry.location]', 'this.extra[entry.location]')
        .replace('this.table[slot] = value;', 'this.table[slot] = value; (this.first as (arg: number) => void)(slot);');
    assert.equal(rewrite(code).text, code);
});
