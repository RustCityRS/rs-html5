import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { ts, locals } = await import('./compiler.mjs');
process.chdir(cwd);
const { lexical } = await import('./locals.mjs');

function parse(text) {
    const source = ts.createSourceFile('fixture.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    assert.equal(source.parseDiagnostics.length, 0);
    return source;
}

function check(source, calls) {
    const result = lexical(parse(source));
    parse(result);
    const run = (text) => runInNewContext(text + '\nJSON.stringify([' + calls + '])');
    assert.equal(run(result), run(source));
    return result;
}

test('a var redeclaring a parameter keeps the same binding, assignment and arguments alias', () => {
    const source = `function write(j) {
        var view = new DataView(new ArrayBuffer(4));
        var j = view.setFloat32(0, j);
        return [view.getFloat32(0), j, arguments[0]];
    }`;
    const result = check(source, 'write(3.25), write(-6)');
    assert.match(result, /j = view\.setFloat32\(0, j\)/);
    assert.doesNotMatch(result, /(?:var|let|const) j\b/);
    const fn = parse(result).statements[0];
    assert.equal(locals(fn).get('j'), fn.parameters[0]);
});

test('repeated variables preserve comma order, bare redeclarations and closures over loop counters', () => {
    const source = `function sequence(limit) {
        'use strict';
        var actions = [];
        var a, b = actions.push('b'), c, a = actions.push('a');
        var a, c = a + b, b;
        var saves = [];
        for (var i = 0, stop = limit; i < stop; i++) {
            saves.push(function() { return i; });
        }
        var before = saves.map(function(read) { return read(); });
        for (var i in { one: 1, two: 2 }) actions.push(i);
        for (var i of [8, 9]) actions.push(i);
        var i;
        return [a, b, c, before, i, saves.map(function(read) { return read(); }), actions, this === undefined];
    }`;
    const result = check(source, 'sequence(0), sequence(2)');
    assert.equal(result.match(/\blet i\b/g)?.length, 1);
    assert.match(result, /'use strict';\s*let/);
    assert.match(result, /for \(i in /);
    assert.match(result, /for \(i of /);
});

test('branch variables start undefined once and keep their value when the branch is skipped on later iterations', () => {
    const source = `function read(flags) {
        var result = [];
        for (var i = 0; i < flags.length; i++) {
            if (flags[i]) {
                var value = i + 1;
            }
            result.push(value);
        }
        return result;
    }`;
    const result = check(source, 'read([false, true, false]), read([])');
    assert.equal(result.match(/let value = undefined;/g)?.length, 1);
    assert.ok(result.indexOf('let value') < result.indexOf('for ('));
});

test('nested frames, comments, directives and shadowed undefined keep their original behavior', () => {
    const source = `function outer(undefined) {
        var undefined;
        'use strict';
        var x = 5;
        var x /* retained */, y = 3;
        if (y) var x;
        function inner(x) {
            if (x) { var value = x; }
            var x = x + 2;
            return [value, x];
        }
        return [inner(0), inner(x), y, this === undefined];
    }`;
    const result = check(source, 'outer(7)');
    assert.match(result, /retained/);
    assert.doesNotMatch(result, /let value = undefined/);
});

test('dynamic scope and non-simple parameter lists retain original var bindings', () => {
    for (const source of [
        'function f(x) { var x = 2; return eval("x"); }',
        'function f(x) { with ({ x: 3 }) { var x = 5; } return x; }',
        'function f(x = 5) { var x = x + 1; return x; }'
    ]) {
        assert.equal(lexical(parse(source)), source);
    }
});

test('removing a bare redeclaration preserves statement boundaries without semicolons', () => {
    check(
        `function count(n) {
        var log = []
        log.push(n)
        var n
        (function() { log.push(n + 1); })()
        return log
    }`,
        'count(1)'
    );
});

test('repeated object literals keep one dictionary binding and create a fresh record at each initializer', () => {
    const result = check(
        `function tables(first) {
        if (first) {
            var record = {};
            record[1] = 4;
        }
        var previous = record;
        var record = {};
        record[2] = 7;
        return [previous, record];
    }`,
        'tables(false), tables(true)'
    );
    assert.equal(result.match(/var record = \{\}/g)?.length, 1);
    assert.equal(result.match(/record = \{\}/g)?.length, 2);
});
