// Run with node --test after installing the generated 858 project's toolchain.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { ts, applyEdits } = await import('./compiler.mjs');
process.chdir(cwd);
const { repairGlobals, recoverGlobals, unbound } = await import('./globals.mjs');
const { preloadQueues } = await import('./preloader.mjs');

function inspect(source) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.CommonJS,
        lib: ['lib.esnext.d.ts', 'lib.dom.d.ts'],
        types: [],
        skipLibCheck: true
    };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file.endsWith('fixture.ts') ? source : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    const errors = ts.getPreEmitDiagnostics(program);
    return { program, errors, options };
}

function strict(source) {
    const { errors, options } = inspect(source);
    assert.deepEqual(
        errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    assert.doesNotMatch(source, /\b(?:any|declare)\b|@ts-/);
    return ts.transpileModule(source, { compilerOptions: options }).outputText;
}

function runtime(key) {
    return `var BrowserRuntime = function() {
        var host;
        if (self !== undefined) { host = self; } else { host = window; }
        host._inherit = function(base, child) {
            var temp = function() {};
            temp.prototype = base.prototype;
            child.prototype = new temp();
            child.prototype._ctor = child;
        };
        host._call = function(receiver, init) {
            init.apply(receiver, Array.prototype.slice.call(arguments, 2));
        };
        host._enabled = true;
        host.${key} = function(target, key) {
            var value = target[key];
            if (value) { return value; }
            var suffix = key.charAt(0).toUpperCase() + key.slice(1);
            value = target['webkit' + suffix];
            if (value) { return value; }
            value = target['moz' + suffix];
            if (value) { return value; }
            value = target['ms' + suffix];
            if (value) { return value; }
            return undefined;
        };
        String.prototype._ends = function(suffix) {
            return this.indexOf(suffix, this.length - suffix.length) !== -1;
        };
    }();`;
}

function project(script, consumer, file = 'worker.js') {
    const input = new Map([
        ['BrowserRuntime.js', script],
        [file, consumer]
    ]);
    const names = new Map([['BrowserRuntime', 'BrowserRuntime.js']]);
    const recovered = new Map(Array.from(input, ([file, source]) => [file, { source, dependencies: [] }]));
    recoverGlobals([...input.keys()], input, names, recovered);
    return Array.from(recovered.values(), (entry) => entry.source);
}

test('classic host aliases, inheritance and prefixed browser lookups remain executable after erasure', () => {
    const [runtimeSource, consumer] = project(
        runtime('_lookup'),
        `
        export const active = _enabled;
        export const send = _lookup(self, 'postMessage');
        export const quota = _lookup(navigator, 'temporaryStorage');
        export const suffix = 'client.js'._ends('.js');
    `
    );
    assert.match(consumer, /interface LegacyFeatures/);
    assert.doesNotMatch(consumer, /persistentStorage/);
    const code = strict(runtimeSource + '\n' + consumer);
    const host = { exports: {}, navigator: { webkitTemporaryStorage: {} }, postMessage() {} };
    host.self = host;
    runInNewContext(code, host);
    assert.equal(host.exports.active, true);
    assert.equal(host.exports.suffix, true);
    assert.equal(host.exports.send, host.postMessage);
    assert.equal(host.exports.quota, host.navigator.webkitTemporaryStorage);
    assert.equal(host._lookup({ webkitTest: 1, mozTest: 2 }, 'test'), 1);
    assert.equal(host._lookup({ msTest: 3 }, 'test'), 3);
    assert.equal(host._lookup({}, 'unavailable'), undefined);
    function Base(value) {
        this.value = value;
    }
    function Child() {}
    host._inherit(Base, Child);
    const value = new Child();
    host._call(value, Base, 42);
    assert.equal(value.value, 42);
    assert.equal(value._ctor, Child);
    assert.ok(value instanceof Base);
});

test('helper aliases do not cross script boundaries or replace shadowed names', () => {
    const consumer = "const named = function(_lookup) { return _lookup(self, 'postMessage'); };";
    assert.equal(project(runtime('_lookup'), consumer)[1], consumer);
    const free = "const send = _lookup(self, 'postMessage');";
    assert.equal(project(runtime('_other'), free)[1], free);
    const changed = runtime('_lookup').replace("'moz'", "'bogus'");
    assert.deepEqual(project(changed, free), [changed, free]);
});

test('the response type follows the XMLHttpRequest parameter through GET into its public signature', () => {
    const original = [
        'interface RequestApi { get: (mode?: string) => XMLHttpRequest; }',
        'const send = function(arg?: unknown) {',
        '    const xhr = new XMLHttpRequest();',
        '    if (arg !== undefined) xhr.responseType = arg;',
        '    return xhr;',
        '};',
        'export const request = {} as RequestApi;',
        'request.get = function(mode?: string) { return send(mode); };'
    ].join('\n');
    const [, source] = project(runtime('_lookup'), original, 'HTTPRequest.js');
    assert.equal(source.match(/XMLHttpRequestResponseType/g)?.length, 3);
    const host = { exports: {}, XMLHttpRequest: class {} };
    runInNewContext(strict(source), host);
    assert.equal(host.exports.request.get('arraybuffer').responseType, 'arraybuffer');
    assert.equal('responseType' in host.exports.request.get(), false);
    const stale = original.replace('new XMLHttpRequest()', 'new CustomRequest()');
    assert.equal(project(runtime('_lookup'), stale, 'HTTPRequest.js')[1], stale);
});

test('filesystem probes remain optional and quota callbacks accept an omitted error handler', () => {
    const [script, source] = project(
        runtime('_lookup'),
        [
            "export const probe = _lookup(window, 'requestFileSystem');",
            'export function open() {',
            "    _lookup(navigator, 'persistentStorage')?.queryUsageAndQuota((used, quota) => {",
            "        _lookup(window, 'requestFileSystem')(1, quota - used, () => {}, () => {});",
            '    });',
            '}'
        ].join('\n'),
        'FileSystemFileAPI.js'
    );
    assert.match(source, /'requestFileSystem'\);/);
    const calls = [];
    const host = {
        exports: {},
        navigator: {
            webkitPersistentStorage: {
                queryUsageAndQuota(done) {
                    done(25, 100);
                }
            }
        }
    };
    host.window = host.self = host;
    runInNewContext(strict(script + '\n' + source), host);
    assert.equal(host.exports.probe, undefined);
    host.webkitRequestFileSystem = (mode, bytes) => calls.push([mode, bytes]);
    host.exports.open();
    assert.deepEqual(calls, [[1, 75]]);
});

test('preload entries retain their byte weight and late group IDs through pending references', () => {
    const source = [
        'interface Options { getIndex: (id: unknown) => unknown; }',
        'export function service(qInput: Options) {',
        '    const q: Options = qInput;',
        '    const r: unknown[] = [];',
        '    const plan: unknown[] = [];',
        '    const pending: unknown[] = [];',
        '    q._ubi();',
        '    for (const archive of r) {',
        '        const bytes = archive._njr();',
        '        plan.push({ archive, bytes, completed: 0 });',
        '    }',
        '    const entry = plan[0];',
        '    entry.groups ??= q.getIndex(entry.archive)?._nhy();',
        '    if (!entry.groups) return;',
        '    const group = entry.groups[0];',
        '    if (q._ubl(entry.archive, group) === null) pending.push({ entry, group });',
        '    for (const { entry, group } of pending) entry.completed++;',
        '    return entry.bytes;',
        '}'
    ].join('\n');
    const names = new Map(['Js5ArchiveSettings', 'Js5ResourceProvider'].map((key) => [key, key + '.js']));
    const entry = { source };
    preloadQueues('Js5Preloader.js', entry, names);
    assert.match(entry.source, /groups\?: Uint32Array \| null/);
    const fixture =
        entry.source.replace(/^import type .*$/gm, '') +
        [
            '\nfunction Js5ArchiveSettings() { return { _njr: () => 12 }; }',
            'const Js5ResourceProvider = {',
            '    _ubi: () => null, _ubl: (archive: object, group: number) => null,',
            '    getIndex: (archive: object) => ({ _nhy: () => new Uint32Array(4) })',
            '};'
        ].join('\n');
    strict(fixture);
    const erase = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(erase(entry.source), erase(source));
    const changed = source.replace('completed: 0', 'loaded: 0');
    const stale = { source: changed };
    preloadQueues('Js5Preloader.js', stale, names);
    assert.equal(stale.source, changed);
});

test('packet character writes use the existing local without leaking a browser global', () => {
    const source = `function write(input) {
        const bytes = [];
        var code;
        for (let i = 0; i < input.length; i++) {
            character = input.charCodeAt(i);
            bytes.push(character >> 8 & 255);
            bytes.push(character & 255);
        }
        return bytes;
    }`;
    const fixed = repairGlobals('src/Packet.js', source, new Map());
    const host = {};
    const bytes = runInNewContext(fixed + "\nwrite('A\\u20ac')", host);
    assert.deepEqual(Array.from(bytes), [0, 65, 32, 172]);
    assert.equal('character' in host, false);
    assert.equal(repairGlobals('src/Packet.js', fixed, new Map()), fixed);
    const shadowed = source.replace('var code;', 'let character;');
    assert.equal(repairGlobals('src/Packet.js', shadowed, new Map()), shadowed);
});

test('the model packet reader copies bytes into the allocated label array buffer', () => {
    const source = `function load(packet) {
        this.header = new Int32Array(0);
        packet.read(this.header.buffer, 0, this.header.buffer.byteLength);
        this.labels = [];
        for (let i = 0; i < 1; i++) {
            const index = packet.index();
            const size = packet.size();
            this.labels[index] = new Int32Array(size / 4);
            _stale.read(this.labels[index], 0, size);
        }
        return this.labels;
    }`;
    const fixed = repairGlobals('src/workers/f/Model.js', source, new Map());
    const packet = {
        index: () => 7,
        size: () => 4,
        read(buffer, start, size) {
            new Uint8Array(buffer, start, size).fill(23);
        }
    };
    const labels = runInNewContext(fixed + '\nload(packet)', { packet });
    assert.deepEqual(Array.from(new Uint8Array(labels[7].buffer)), [23, 23, 23, 23]);
    const stale = source.replace('packet.size()', 'other.size()');
    assert.equal(repairGlobals('Model.js', stale, new Map()), stale);
});

test('only unresolved value positions receive a typed host lookup', () => {
    const source = 'export function test(zap: string) { loggedout(); return { zap, unzap }; }';
    const { program, errors } = inspect(source);
    const edits = [];
    const ch = {
        sf: program.getSourceFile('fixture.ts'),
        checker: program.getTypeChecker(),
        replace(node, text) {
            edits.push([node.getStart(), node.end, text]);
        }
    };
    for (const d of errors) unbound(d, ts.getTokenAtPosition(d.file, d.start), ch);
    const fixed = applyEdits(source, edits);
    assert.match(fixed, /unzap: \(globalThis/);
    const calls = [];
    const env = {
        exports: {},
        loggedout() {
            calls.push(true);
        },
        unzap() {}
    };
    runInNewContext(strict(fixed), env);
    assert.equal(env.exports.test('local').zap, 'local');
    assert.deepEqual(calls, [true]);
    const types = inspect('type Test = loggedout;');
    const [diagnostic] = types.errors;
    assert.equal(unbound(diagnostic, ts.getTokenAtPosition(diagnostic.file, diagnostic.start), ch), false);
});

test('debug button helpers use the first stack operand for both lookup and dispatch', () => {
    const source = `ClientScriptOpCode._if_debug_button3.execute = function(state) {
        state.sp -= 2;
        const id = state.stack[state.sp];
        const slot = state.stack[state.sp + 1];
        const layer = ui.lookup(comID, slot);
        if (layer === null) { state.sp += 2; return true; }
        handler.invoke(layer, _stale * Math.pow(2, 16) | id, slot, 3, '');
    };`;
    const fixed = repairGlobals('ops/InterfaceComponents.js', source, new Map());
    const calls = [];
    const host = {
        ClientScriptOpCode: { _if_debug_button3: {} },
        ui: {
            lookup(id, slot) {
                calls.push([id, slot]);
                return 'layer';
            }
        },
        handler: {
            invoke(...args) {
                calls.push(args);
            }
        }
    };
    runInNewContext(fixed, host);
    const state = { stack: [75, 0x50123, 8], sp: 3 };
    host.ClientScriptOpCode._if_debug_button3.execute(state);
    assert.equal(state.sp, 1);
    assert.deepEqual(calls, [
        [0x50123, 8],
        ['layer', 0x50123, 8, 3, '']
    ]);
    const mismatch = source.replace('state.sp + 1', 'state.sp + 2');
    assert.equal(repairGlobals('ops/InterfaceComponents.js', mismatch, new Map()), mismatch);
});

test('a trigger lookup enumerates the registered command values and skips metadata', () => {
    const source = `var ClientTriggerType = function() {
        const table = { bitCount: 10, first: { id: 3 }, second: { id: 8 } };
        table.find = function(id) {
            for (const key in _oldTable) {
                if (key.id === id) { return key; }
            }
            return null;
        };
        return table;
    }();`;
    const fixed = repairGlobals('ClientTriggerType.js', source, new Map());
    const result = runInNewContext(fixed + '\nClientTriggerType');
    assert.equal(result.find(8), result.second);
    assert.equal(result.find(10), null);
});

test('named and obfuscated receivers resolve without changing local property keys', () => {
    const source = `var EffectState = function() {
        const effects = {};
        effects.reset = function() { _activate(7); };
        effects._activate = function(value) { effects.last = value; };
        return effects;
    }();`;
    const fixed = repairGlobals('EffectState.js', source, new Map());
    const effects = runInNewContext(fixed + '\nEffectState');
    effects.reset();
    assert.equal(effects.last, 7);
    const changed = source.replace('effects._activate =', 'unused._activate =');
    assert.equal(repairGlobals('EffectState.js', changed, new Map()), changed);
});
