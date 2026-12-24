import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { applyEdits, ts } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { constructorDefaults } = await import('./constructor-defaults.mjs');

function transform(source, caller = '') {
    const inputs = new Map([
        ['Record.ts', source],
        ['Caller.ts', caller]
    ]);
    const inspect = compiler(inputs);
    const { program, files } = inspect();
    const changes = constructorDefaults(program, files);
    inputs.set(
        'Record.ts',
        applyEdits(
            source,
            changes.flatMap((c) => c.edits)
        )
    );
    const result = inspect();
    assert.deepEqual(
        result.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return inputs.get('Record.ts');
}

const settings = `export class Settings {
    readonly #size;
    readonly #data;
    readonly #label;
    constructor(options: { flag: boolean; label: string | null | undefined; count:number }) {
        let ignored = null;
        let name: string | null = null;
        this.#size = 0;
        this.#data = new Map<number, string>();
        if (options.label !== undefined) {
            ignored = options.flag;
            name = options.label;
            this.#size = options.count + this.#data.size;
            this.#label = name;
        } else {
            throw new Error('required');
        }
    }
}`;
const caller = `import {Settings as Options} from './Record'; new Options({flag:true,label:'ok',count: 1});`;

test('removes primitive defaults only when overwritten before observation across a guard', () => {
    const text = transform(settings, caller);
    assert.doesNotMatch(text, /ignored|#size = 0|let name/);
    assert.match(text, /const name = options.label/);
    assert.ok(text.indexOf('new Map') < text.indexOf('const name'));
    assert.match(text, /throw new Error/);
});

test('does not drop reads through a getter or an unverified constructor call', () => {
    for (const code of [
        '',
        caller + ' new Options({get flag():boolean { throw new Error(); }, label:null,count:1});',
        caller + ' const escaped = Options;',
        caller + ' const other={flag:false,label:null,count:0}; new Options(other);'
    ]) {
        assert.match(transform(settings, code), /ignored = options.flag/);
    }
});

test('handles class initializers, consecutive stores, guarded stores and callbacks held on the instance', () => {
    const source = `export class Counter {
        amount = 0;
        enabled:boolean;
        reset:()=>void;
        constructor(value:number, ok:boolean) {
            if (value === undefined) throw new Error();
            this.reset = () => {this.amount = 0;};
            this.amount = -1;
            this.enabled = false;
            if(ok) { this.enabled = true; } else { this.enabled = value > 0; }
            this.amount = value;
        }
    }`;
    const text = transform(source);
    assert.doesNotMatch(text, /amount = -1|enabled = false/);
    assert.match(text, /amount;/);
    assert.match(text, /this.reset = \(\) => \{this.amount = 0;/);
});

test('retains defaults reachable through branches, escaping receivers, callbacks and captured locals', () => {
    for (const body of [
        'if (ok) this.value = 1;',
        'this.value = this.value + 1;',
        'const initial = this.value; this.value = initial + 1;',
        'const instance = this; instance.read(); this.value = 1;',
        'this.read(); this.value = 1;',
        'if (ok) return; this.value = 1;',
        'const callback = () => this.value; callback(); this.value = 1;',
        'const object = { value: this.value }; this.value = 1;',
        'if (ok) throw new Error(String(this.value)); this.value = 1;'
    ]) {
        const source = `export class Counter { value:number; read(){return this.value;} constructor(ok:boolean) {this.value = 0; ${body}} }`;
        assert.equal(transform(source), source);
    }
    const source = `export class State { constructor() { let captured=0; const read=()=>captured; read(); captured=1; } }`;
    assert.equal(transform(source), source);
});
