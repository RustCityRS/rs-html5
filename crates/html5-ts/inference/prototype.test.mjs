// node --test crates/html5-ts/inference/prototype.test.mjs after generating 858.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

// compiler.mjs resolves the TypeScript package in a generated project.
const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { ts } = await import('./compiler.mjs');
process.chdir(cwd);
const { Constraints } = await import('./constraints.mjs');
const { analyze: analyzeModule, emit, recover } = await import('./emit.mjs');
const { link } = await import('./link.mjs');
const { analyzePrototypes, prototypeHelpers } = await import('./prototype.mjs');

function compile(source) {
    const options = {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        strict: true,
        skipLibCheck: true,
        types: [],
        lib: ['lib.esnext.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file.endsWith('fixture.ts') ? source : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    const errors = ts.getPreEmitDiagnostics(program);
    assert.deepEqual(
        errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return ts.transpileModule(source, { compilerOptions: options }).outputText;
}

test('constructor, decoder.call and method receivers agree without replacing prototypes', () => {
    const source = `var Counter = function() {
    var a = function(value) {
        this.value = value * 2;
        init.call(this, value);
    };
    var init = function(offset) { this.value += offset | 0; };
    a.prototype.get = function() { return this.value; };
    a.prototype.add = function(delta) { this.value += delta * 2; };
    return function(seed) { return new a(seed); };
}();`;
    const emitted = recover('Counter.js', source, new Map([['Counter', 'Counter.js']])).source;
    assert.match(emitted, /new \(value: number\): Counter/);
    assert.match(emitted, /function\(this: Counter, offset: number\)/);
    assert.match(emitted, /a\.prototype\.add = function\(this: Counter, delta: number\)/);
    assert.match(emitted, /new a\(seed\)/);
    assert.doesNotMatch(emitted, /\b(?:class|unknown|any|declare)\b/);
    const result = compile(emitted + '\nconst value: number = Counter(1).get();');
    const before = runInNewContext(source + '\nCounter');
    const after = runInNewContext(result + '\nexports.Counter', { exports: {} });
    for (const factory of [before, after]) {
        const counter = factory(4);
        assert.equal(counter.get(), 12);
        counter.add(3);
        assert.equal(counter.get(), 18);
        assert.equal(counter.constructor.name, 'a');
        assert.equal(counter.constructor.length, 1);
        assert.equal(counter.add.length, 1);
        assert.deepEqual(Object.keys(Object.getPrototypeOf(counter)), ['get', 'add']);
    }
});

test('public constructor keeps static values and an alias can initialize an existing receiver', () => {
    const source = `var Meter = function() {
        var m = function(length) { this.length = length * 2; };
        m.zero = 0;
        m.prototype.read = function() { return this.length; };
        return m;
    }();`;
    const emitted = recover('Meter.js', source, new Map([['Meter', 'Meter.js']])).source;
    const script = compile(
        emitted +
            `
        const alias = Meter;
        const measurement: Meter = new alias(Meter.zero);
        alias.call(measurement, 8);
        const value: number = measurement.read();
    `
    );
    assert.equal(runInNewContext(script + '\nvalue', { exports: {} }), 16);
});

const runtime = `var Runtime = function(global) {
    global._inherits = function(parent, child) {
        var temp = function() {};
        temp.prototype = parent.prototype;
        child.prototype = new temp();
        child.prototype._constructor = child;
    };
    global._initialize = function(receiver, ctor) {
        ctor.apply(receiver, Array.prototype.slice.call(arguments, 2));
    };
}();`;

test('renamed helper discovery checks both implementations and receiver', () => {
    assert.deepEqual(prototypeHelpers(runtime), {
        inherit: '_inherits',
        initialize: '_initialize',
        constructorKey: '_constructor'
    });
    assert.equal(prototypeHelpers(runtime.replace('arguments, 2', 'arguments, 1')), undefined);
    assert.equal(prototypeHelpers(runtime.replace('global._initialize', 'other._initialize')), undefined);
});

function analyze(name, source) {
    const unit = ts.createSourceFile(name + '.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const graph = new Constraints(unit);
    const pass = analyzePrototypes(graph, name, prototypeHelpers(runtime));
    const binding = graph.bindings.get(unit.statements[0].declarationList.declarations[0]);
    return { graph, pass, binding };
}

test('cross-module initialization links constructor arguments, inherited methods and new results', () => {
    const base = analyze(
        'Base',
        `var Base = function() {
        var b = function(v) { this.id = v * 2; };
        b.prototype.get = function() { return this.id; };
        return b;
    }();`
    );
    const child = analyze(
        'Child',
        `var Child = function() {
        var c = function(x) { _initialize(this, Base, x); };
        _inherits(Base, c);
        c.prototype.read = function() { return this.get(); };
        return c;
    }();`
    );
    const other = analyze('Other', 'var Other = new Child(3);');
    child.graph.globals.get('Base').assign(base.binding);
    other.graph.globals.get('Child').assign(child.binding);
    child.pass.link();
    other.pass.link();
    base.graph.solve();
    child.graph.solve();
    other.graph.solve();
    const { fn, methods } = child.binding.instance.prototypeInfo;
    assert.equal(fn.params[0].primitive(), 'number');
    assert.equal(methods.get('read').returned.primitive(), 'number');
    assert.equal(other.binding.primitive(), 'Child');
    assert.ok(other.graph.calls[0].result.inputs.has(child.binding.instance));
});

test('ordinary closures and explicit replacement objects do not receive constructor annotations', () => {
    const { pass } = analyze('X', 'var X = function(){ var a = function(){ return { value: 1 }; }; return new a(); }();');
    assert.equal(pass.instances.size, 0);
});

test('constructor factories preserve omitted arguments, guarded packet options, typed arrays and copies', () => {
    const source = `var Position = function() {
    var point = function(p, detail) {
        this.level = -1;
        this.data = new Float32Array(1);
        this.init(p, detail);
    };
    point.prototype.init = function(p, detail) {
        if (p !== undefined) {
            if (typeof p === 'number') {
                this.level = p;
                if (typeof detail === 'number') this.data[0] = detail;
                else if (detail instanceof Float32Array && detail.length === 1) this.data[0] = detail[0];
            } else if (p instanceof point || p.level !== undefined && p.data !== undefined) {
                this.level = p.level;
                this.data[0] = p.data[0];
            } else if (p._kb !== undefined) {
                this.level = p._kb.g1();
                this.data[0] = p._kb.g4s();
            }
        }
    };
    point.prototype.ctor = function() { return point; };
    return function(level, value) { return new point(level, value); };
}();`;
    const names = new Map([
        ['Position', 'Position.js'],
        ['Read', 'Read.js']
    ]);
    const factory = analyzeModule('Position.js', source, names);
    const reader = analyzeModule('Read.js', 'var Read = function() { return Position(); };', names);
    link([factory, reader]);
    const emitted = emit(factory).source;
    assert.match(emitted, /_kb\?: \{ g1: \(\) => number; g4s: \(\) => number \}/);
    assert.match(emitted, /detail\?: number \| Float32Array/);
    const script = compile(
        emitted +
            `
        const empty = Position();
        const read = Position({ _kb: { g1: () => 3, g4s: () => -7 } });
        const copy = Position(read);
        const plain = Position({ level: 1, data: new Float32Array([4]) });
        const scalar = Position(2, 8);
        const typed = Position(4, new Float32Array([5]));
        const fromCtor = new (read.ctor())(6, 7);
        const result: number[] = [empty.level, read.level, copy.data[0], plain.data[0], scalar.data[0],
            typed.data[0], fromCtor.level, Position.length];
    `
    );
    const values = runInNewContext(script + '\nresult', { exports: {} });
    assert.deepEqual([...values], [-1, 3, -7, 4, 8, 5, 6, 2]);
});

test('receiver aliases retain payload types through pooled resets without discarding legitimate nulls', () => {
    const source = `var Pool = function() {
    var box = function() {
        this.data = new Array(1);
        this.count = null;
    };
    var take = function(owner) {
        var list = owner.data;
        var previous = list[0];
        list[0] = null;
        return previous;
    };
    box.prototype.put = function(item) { this.data[0] = item; };
    box.prototype.get = function() { return take(this); };
    box.prototype.set = function(count) { this.count = count * 2; };
    return function() { return new box(); };
}();`;
    for (const sentinel of ['null', 'undefined']) {
        const emitted = recover(
            'Pool.js',
            source.replace('list[0] = null', 'list[0] = ' + sentinel),
            new Map([['Pool', 'Pool.js']])
        ).source;
        assert.match(emitted, /get\(\): unknown;/);
        assert.match(emitted, /count: null \| number;/);
        const script = compile(
            emitted +
                `
            const pool = Pool();
            pool.put(42);
            const value = pool.get();
            const result = [value, pool.get(), pool.count];
        `
        );
        const values = runInNewContext(script + '\nresult', { exports: {} });
        assert.deepEqual([...values], [42, sentinel === 'null' ? null : undefined, null]);
    }
});

test('array reads constrain inserted objects and required validation fields stay required', () => {
    const source = `var Group = function() {
    var list = function(options) {
        if (options.first !== undefined && options.values !== undefined) {
            this.first = options.first * 2;
            this.values = new Uint8Array(options.values);
        } else throw new Error('missing input');
        this.children = new Array();
    };
    list.prototype.add = function(item) { this.children.push(item); };
    list.prototype.close = function() { this.children[0].close(); };
    return function(options) { return new list(options); };
}();`;
    const emitted = recover('Group.js', source, new Map([['Group', 'Group.js']])).source;
    assert.match(emitted, /first: number;/);
    assert.match(emitted, /values: ArrayBuffer \| ArrayLike<number>;/);
    assert.match(emitted, /close: \(\) => void;/);
    const script = compile(
        emitted +
            `
        const group = Group({ first: 2, values: [3, 4] });
        let count = 0;
        group.add({ close() { count++; } });
        group.close();
    `
    );
    assert.equal(runInNewContext(script + '\ncount', { exports: {} }), 1);
});

test('packet word pairs come from the registered implementation and stay separate from string operands', () => {
    const packet = `var Packet = function(){
        var p = function() { this.pos = 0; };
        p.prototype._word = function(){ this.pos += 4; return 0; };
        p.prototype._pair = function(){ return { high: this._word(), low: this._word() }; };
        return p;
    }();`;
    const decoder = `var Decoder = function(input, services) {
        var values = new Array(4);
        values[0] = input.gjstr();
        values[1] = input._pair();
        values[2] = services.lookup();
        values[3] = input.g8();
        return values;
    };`;
    const names = new Map([
        ['Packet', 'Packet.js'],
        ['Decoder', 'Decoder.js']
    ]);
    const check = (source) => {
        const reader = analyzeModule('Packet.js', source, names);
        const consumer = analyzeModule('Decoder.js', decoder, names);
        link([reader, consumer]);
        consumer.graph.solve();
        return Object.fromEntries(consumer.graph.calls.map((call) => [call.callee.key, call.result.primitive()]));
    };
    const types = check(packet);
    assert.equal(types._pair, '{ high: number; low: number }');
    assert.equal(types.gjstr, 'string');
    assert.equal(types.lookup, undefined);
    assert.equal(types.g8, undefined);
    assert.equal(check(packet.replace('+= 4', '+= 2'))._pair, undefined);
});

test('CS2 lookups carry the exported entry type through indexed reads', () => {
    const names = new Map([
        ['Codes', 'Codes.ts'],
        ['Decode', 'Decode.js']
    ]);
    const table = `export interface Codes { readonly id: number; }
        export const Codes = function() {
            const commands = { _push: { id: 0 } };
            const result = commands as Record<keyof typeof commands, Codes> & { ids: Codes[]; names: string[]; limit: number };
            result.ids = [commands._push]; result.names = ['_push']; result.limit = 0;
            return result;
        }();`;
    const decode = analyzeModule(
        'Decode.js',
        'var Decode = function(id) { var commands = new Array(1); commands[0] = Codes.ids[id]; return commands; };',
        names
    );
    link([decode], new Map([['Codes.ts', table]]));
    const output = emit(decode);
    assert.match(output.source, /new Array<Codes>\(1\)/);
    compile(table + '\n' + output.source.replace(/^import .*$/m, '') + '\nconst result: Codes[] = Decode(0);');
});
