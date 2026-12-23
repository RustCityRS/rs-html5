// node --test crates/html5-ts/inference/enumerations.test.mjs after generating 858.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { ts } = await import('./compiler.mjs');
process.chdir(cwd);
const { analyze } = await import('./emit.mjs');
const { enumerations } = await import('./enumerations.mjs');

function infer(label, source, imports = []) {
    const file = label + '.js';
    const names = new Map([label, ...imports].map((name) => [name, name + '.js']));
    const { graph } = analyze(file, source, names);
    graph.solve();
    return enumerations(file, graph, names);
}

function diagnostics(modules) {
    const options = {
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        target: ts.ScriptTarget.ESNext,
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        verbatimModuleSyntax: true,
        types: [],
        lib: ['lib.esnext.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    const entries = new Map(Object.entries(modules).map(([name, source]) => [resolve(name + '.ts'), source]));
    host.fileExists = (file) => entries.has(resolve(file)) || fileExists(file);
    host.readFile = (file) => entries.get(resolve(file)) ?? readFile(file);
    const program = ts.createProgram([...entries.keys()], options, host);
    return ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'));
}

const colors = `var Colors = function() {
    var a = {
        FIRST: { serialID: 7, code: "r", value: 9 },
        SECOND: { serialID: 7, code: "s", value: 10 }
    };
    var b = function(e) {
        for (var k in a) {
            var d = a[k];
            if (d.serialID === e) { return d; }
        }
        return null;
    };
    a.getByID = b;
    a.getByCode = function(text) {
        for (var k in a) {
            var d = a[k];
            if (text === d.code) return d;
        }
        return null;
    };
    var alias = a.getByCode;
    return a;
}();`;

test('direct and aliased lookups preserve enumeration order, captures and call shape', () => {
    const { source, dependencies } = infer('Colors', colors);
    assert.deepEqual(dependencies, []);
    assert.doesNotMatch(source, /\b(?:any|unknown|declare)\b|@ts-/);
    assert.deepEqual(
        diagnostics({
            Colors:
                source +
                `
        const red: Colors | null = Colors.getByID(7);
        const blue: Colors | null = Colors.getByCode("s");
        const value: number = Colors.FIRST.value;`
        }),
        []
    );
    assert.equal(diagnostics({ Colors: source + '\nColors.getByID("7"); Colors.getByCode(7);' }).length, 2);
    const js = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const original = runInNewContext(colors + '\nColors');
    const rebuilt = runInNewContext(js + '\nexports.Colors', { exports: {} });
    for (const table of [original, rebuilt]) {
        assert.deepEqual(Object.keys(table), ['FIRST', 'SECOND', 'getByID', 'getByCode']);
        assert.equal(table.getByID.length, 1);
        assert.equal(table.getByCode.length, 1);
        assert.equal(table.getByID(7), table.FIRST);
        assert.equal(table.getByCode('s'), table.SECOND);
        assert.equal(table.getByID(0), null);
        // Untyped callers still encounter the enumerable method on undefined.
        assert.equal(table.getByID(undefined), table.getByID);
        const detached = table.getByID;
        table.FIRST.serialID = 12;
        assert.equal(detached(7), table.SECOND);
    }
});

const lookup = `var b = function(e) {
        for (var k in a) {
            var d = a[k];
            if (d.serialID === e) { return d; }
        }
        return null;
    };
    a.getByID = b;
    return a;
}();`;

test('forwarded packet reads, option fields and script defaults retain strict types', () => {
    const base = infer(
        'Base',
        `var Base = function() {
        var a = {
            INTEGER: { serialID: 0, decode: function(c) { return c.g4s(); } },
            LONG: { serialID: 1, decode: function(c) { return c._ab(); } },
            STRING: { serialID: 2, decode: function(c) { return c.gjstr(true); } },
            COORD: { serialID: 3, decode: function(c) { return Coord({ _kb: c }); } }
        };
        ${lookup}`,
        ['Coord']
    );
    const script = infer(
        'Script',
        `var Script = function() {
        var a = {
            INT: { serialID: 0, base: Base.INTEGER, defaultValue: 0 },
            BOOLEAN: { serialID: 1, base: Base.INTEGER, defaultValue: -1 },
            NAME: { serialID: 2, base: Base.STRING, defaultValue: '' },
            LONG: { serialID: 3, base: Base.LONG, defaultValue: { high: -1, low: -1 } },
            COORD: { serialID: 4, base: Base.COORD, defaultValue: undefined }
        };
        ${lookup}`,
        ['Base']
    );
    const domain = infer(
        'Domain',
        `var Domain = function() {
        var a = {
            CLIENT: {
                serialID: 1,
                read: function(c) {
                    if (c.flag && (c.kind === Script.INT || c.kind === Script.BOOLEAN)) {
                        return -1;
                    } else {
                        return c.kind.defaultValue;
                    }
                }
            },
            CLAN: { serialID: 2, read: function(c) { return c.kind.defaultValue; } }
        };
        ${lookup}`,
        ['Script']
    );
    assert.deepEqual(base.dependencies, ['Coord.js']);
    assert.deepEqual(script.dependencies, ['Base.js']);
    assert.deepEqual(domain.dependencies, ['Script.js']);
    const modules = {
        Coord: `export function Coord(options: number | { x: number; y: number } | { _kb?: { g1(): number; g4s(): number } }) {
            return { x: 0, y: 0 };
        }`,
        Base: base.source,
        Script: script.source,
        Domain: domain.source,
        Consumer: `import { Base } from './Base';
import { Script } from './Script';
import { Domain } from './Domain';
const reader = { g1: () => 5, g4s: () => 2, _ab: () => ({ high: 0, low: 12 }), gjstr: (prefix: boolean) => 'v' };
const numberValue: number = Base.INTEGER.decode(reader);
const longValue: { high: number; low: number } = Base.LONG.decode(reader);
const stringValue: string = Base.STRING.decode(reader);
const coordValue: { x: number; y: number } = Base.COORD.decode(reader);
const kind: Script | null = Script.getByID(2);
const fallback: number | string | { high: number; low: number } | undefined = Domain.CLIENT.read({ kind: Script.NAME, flag: true });`
    };
    assert.deepEqual(diagnostics(modules), []);
    modules.Consumer += '\nBase.COORD.decode({ g4s: () => 2 });';
    assert.match(diagnostics(modules).join('\n'), /g1/);
});

test('fixed for..of lookups need no string indexing', () => {
    const { source } = infer(
        'Flags',
        `var Flags = function() {
        var a = { FIRST: { serialID: 1 }, SECOND: { serialID: 2 } };
        var b = function(e) {
            for (const row of [a.FIRST, a.SECOND]) {
                if (row.serialID === e) { return row; }
            }
            return null;
        };
        a.getByID = b;
        return a;
    }();`
    );
    assert.doesNotMatch(source, /Record<string|type Member/);
    assert.deepEqual(diagnostics({ Flags: source }), []);
});

test('guarded Object.values lookups infer actual rows, excluding metadata and methods', () => {
    const input = `var Trigger = function() {
        var a = { DEFAULT: 10, OPEN: { name: 'open', id: 10 }, CLOSE: { name: 'close', id: 12 } };
        var find = function(key) {
            for (const row of Object.values(a)) {
                if (typeof row === 'object' && row.id === key) { return row; }
            }
            return null;
        };
        a.find = find;
        return a;
    }();`;
    const { source, dependencies } = infer('Trigger', input);
    assert.deepEqual(dependencies, []);
    assert.deepEqual(
        diagnostics({
            Trigger:
                source +
                `
        const id: number = Trigger.DEFAULT;
        const value: { name: string; id: number } | null = Trigger.find(id);`
        }),
        []
    );
    // An untyped Object.values overload silently accepts invalid row fields.
    assert.match(diagnostics({ Trigger: source.replace('row.id', 'row.missing') }).join('\n'), /missing/);
    const script = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const trigger = runInNewContext(script + '\nexports.Trigger', { exports: {} });
    assert.equal(trigger.find(10), trigger.OPEN);
    assert.equal(trigger.find(undefined), null);
    assert.equal(infer('Trigger', input.replace("typeof row === 'object' && ", '')), undefined);
    assert.equal(infer('Trigger', input.replace('Object.values(a)', 'Object.values(other)')), undefined);
    assert.equal(infer('Trigger', input.replace('DEFAULT: 10', 'DEFAULT: null')), undefined);
    assert.equal(infer('Trigger', input, ['Object']), undefined);
});

test('rejects invalid or ambiguous table and registration shapes', () => {
    for (const invalid of [
        colors.replace('d.serialID ===', 'd.serialID =='),
        colors.replace('d.serialID ===', 'k.serialID ==='),
        colors.replace('var d = a[k]', 'var d = a[e]'),
        colors.replace('var d = a[k]', 'var d = other[k]'),
        colors.replace('return d;', 'return type;'),
        colors.replace('FIRST:', '__proto__:'),
        colors.replaceAll('serialID', 'length'),
        colors.replace('serialID: 7', 'serialID: "7"'),
        colors.replace('serialID: 7', 'serialID: null'),
        colors.replace('a.getByID = b;', 'a.FIRST = b;'),
        colors.replace('a.getByID = b;', 'a.getByID = b; a.getByID = b;'),
        colors.replace('a.getByID = b;', 'a.getByID = b; register(a);'),
        colors.replace('var k in a', 'var k in other'),
        colors.replace('var k in a', 'var e in a'),
        colors.replace('return a;', 'return b;')
    ]) {
        assert.equal(infer('Colors', invalid), undefined, invalid);
    }
});
