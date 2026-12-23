import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { passiveOwner } = await import('./passive-owner.mjs');

const fixture = `
    class Entry {
        constructor(parent, data?, ready?, fallback?) {
            this.parent = undefined;
            this.id = -1;
            this.ready = false;
            if (parent !== undefined && data !== undefined && data.read()) {
                load(parent);
            } else if (parent !== undefined && ready === true) {
                this.parent = parent;
                this.items = [];
            } else if (fallback !== undefined) {
                this.items = fallback.get(parent);
            } else {
                throw new Error();
            }
        }
        static {
            for (const name of Object.getOwnPropertyNames(this.prototype)) {
                if (name !== 'constructor') Object.defineProperty(this.prototype, name, { enumerable: true });
            }
        }
    }
    export const PublicEntry = Entry as new (p: unknown, d?: unknown, ready?: boolean) => Entry;
`;

function check(source, args = 'table, undefined, true', prelude = '') {
    const options = {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        types: [],
        noLib: true
    };
    const files = new Map([
        [resolve('entries.ts'), source],
        [
            resolve('manager.ts'),
            `import { PublicEntry as Item } from './entries'; ${prelude} const table = {}; const first = new Item(${args});`
        ]
    ]);
    const host = ts.createCompilerHost(options, true);
    host.fileExists = (file) => files.has(resolve(file));
    host.readFile = (file) => files.get(resolve(file));
    const program = ts.createProgram(['manager.ts'], options, host);
    const expression = program.getSourceFile('manager.ts').statements.at(-1).declarationList.declarations[0].initializer;
    return passiveOwner(expression, 'table', program.getTypeChecker());
}

test('follow a public constructor alias across an import and evaluate only the executed path', () => {
    assert.equal(check(fixture), true);
    assert.equal(check(fixture, 'table, undefined, false'), false);
    assert.equal(check(fixture, 'table, null, true'), false);
    assert.equal(check(fixture, 'table, undefined, true', 'const undefined = 5;'), false);
    assert.equal(check(fixture, 'table, getData(), true'), false);
    assert.equal(check(fixture, 'table, undefined, flag'), false);
});

test('reject observation, escaping stores, and effects anywhere along the selected path', () => {
    for (const effect of [
        'this.count = parent.size;',
        'this.id = read(parent);',
        'this.__proto__ = parent;',
        'this[slot] = parent;',
        'other.entry = this;',
        'parent.ready = true;',
        'if (flag) read(parent);',
        'publish(this);'
    ]) {
        assert.equal(check(fixture.replace('this.items = [];', effect)), false, effect);
    }
    assert.equal(check(fixture.replace('this.parent = parent;', '')), false);
});

test('decline indirect construction and hidden code in initializers or setters', () => {
    for (const source of [
        fixture.replace('const PublicEntry', 'let PublicEntry'),
        fixture.replace('class Entry', 'class Entry extends Base'),
        fixture.replace('constructor(parent,', 'set parent(p) { read(p); } constructor(parent,'),
        fixture.replace('constructor(parent,', 'extra = publish(this); constructor(parent,'),
        fixture.replace('static {', 'static { installSetter(this.prototype);'),
        fixture.replace('fallback?)', 'fallback = publish())'),
        'export declare const PublicEntry: new (parent: unknown) => unknown;'
    ]) {
        assert.equal(check(source), false, source);
    }
});
