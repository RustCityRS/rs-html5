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
const { assigned } = await import('./assigned.mjs');

const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ES2022, types: [], lib: ['lib.esnext.d.ts'] };

function check(text) {
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file.endsWith('fixture.ts') ? text : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    const sf = program.getSourceFile('fixture.ts');
    const diagnostics = ts.getPreEmitDiagnostics(program);
    const edits = [];
    const changes = {
        sf,
        checker: program.getTypeChecker(),
        touched: new Set(),
        replace(node, value) {
            edits.push([node.getStart(), node.end, value]);
        },
        insert(pos, value) {
            edits.push([pos, pos, value]);
        }
    };
    for (const d of diagnostics) {
        if (d.code === 2454) assigned(d, ts.getTokenAtPosition(sf, d.start), changes);
    }
    return { result: applyEdits(text, edits), diagnostics };
}

function recover(text) {
    const { result, diagnostics } = check(text);
    assert.ok(diagnostics.some((d) => d.code === 2454));
    assert.deepEqual(
        check(result).diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    const strip = (source) => ts.transpileModule(source, { compilerOptions: options }).outputText;
    assert.deepEqual(runInNewContext(strip(result)), runInNewContext(strip(text)));
    return result;
}

test('the declaration accumulates all writes without a casted assignment or recursive type query', () => {
    const result = recover(`
        let calls = 0;
        function read(value: string) { calls++; return value; }
        function value(index: number) {
            let x: number;
            if (index === 1) (x as typeof x | string) = read('one');
            else if (index === 2) (x as number | boolean) = true;
            else x = 42;
            return x;
        }
        JSON.stringify([value(0), value(1), value(2), calls]);
    `);
    assert.match(result, /let x: number \| string \| boolean;/);
    assert.match(result, /x = read\('one'\)/);
    assert.doesNotMatch(result, /\bas\b|typeof x|!/);
});

test('a branch-local var retains its private factory return type and reset sentinel', () => {
    const result = recover(`
        const manager = { get() { return { priority: 7 }; } };
        function load(active: boolean) {
            if (active) {
                var item = manager.get();
            } else {
                (item as typeof item | undefined) = undefined;
            }
            return item === undefined ? 0 : item.priority;
        }
        JSON.stringify([load(true), load(false)]);
    `);
    assert.match(result, /var item: ReturnType<typeof manager.get> \| undefined = manager.get\(\);/);
    assert.doesNotMatch(result, /\bas\b|!/);
});

test('function types remain grouped and an inner binding with the same name stays untouched', () => {
    const result = recover(`
        function get(flag: boolean) {
            let fn: () => number;
            function other() {
                let fn = 1;
                (fn as number | string) = 5;
                return fn;
            }
            if (flag) fn = () => 3;
            else (fn as (() => number) | boolean) = false;
            return typeof fn === 'function' ? fn() : other();
        }
        JSON.stringify([get(true), get(false)]);
    `);
    assert.match(result, /let fn: \(\(\) => number\) \| boolean;/);
    assert.match(result, /\(fn as number \| string\) = 5;/);
});

test('do not hide missing writes, expose block-local types, or alter a compound write', () => {
    for (const text of [
        'function read(ok: boolean) { let x: number; if (ok) x = 1; return x; }',
        'function local() { let x: number; { type Row = string; (x as number | Row) = "a"; } return x; }',
        'function add() { let x: number; (x as number) += 1; return x; }'
    ]) {
        const { result, diagnostics } = check(text);
        assert.ok(diagnostics.some((d) => d.code === 2454));
        assert.equal(result, text);
    }
});
