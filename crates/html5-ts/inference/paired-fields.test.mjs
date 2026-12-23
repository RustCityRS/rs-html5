import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { pairedFields } = await import('./paired-fields.mjs');

const fixture = `
    class Painter { paint(x: ArrayLike<number>, y: ArrayLike<number>) {} }
    interface Entry { keys: number[] | null; colors: number[] | null; }
    class Entry {
        constructor() { this.keys = null; this.colors = null; }
        decode(n: number) {
            this.keys = new Array<number>(n);
            this.colors = new Array<number>(n);
            for (let i=0; i<n; i++) { this.keys[i] = i; this.colors[i] = i+1; }
        }
        copy(other: Entry) { this.keys = other.keys; this.colors = other.colors; }
        static {
            for (const key of Object.getOwnPropertyNames(this.prototype)) {
                if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
            }
        }
        draw(p: Painter) {
            if (this.keys !== null) {
                (p! as typeof p & { paint(a: number[], b: number[] | null): void }).paint(this.keys, this.colors);
            }
        }
    }
`;

function simplify(source) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    function check() {
        const host = ts.createCompilerHost(options, true);
        const read = host.readFile;
        host.readFile = (file) => (file === 'test.ts' ? source : read(file));
        const program = ts.createProgram(['test.ts'], options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            []
        );
        return program;
    }
    const program = check();
    const changes = pairedFields(program, [program.getSourceFile('test.ts')]);
    if (changes.length) {
        source = applyEdits(
            source,
            changes.flatMap((group) => group.edits)
        );
        check();
    }
    return source;
}

test('guard a correlated array at the direct call and keep the actual method signature', () => {
    const output = simplify(fixture);
    assert.match(output, /this.keys !== null && this.colors !== null/);
    assert.match(output, /p\.paint\(this.keys, this.colors\)/);
    assert.doesNotMatch(output, /p!| as typeof/);
});

test('preserve the earlier validation branch when guarding an else call', () => {
    const output = simplify(
        fixture.replace('(p!', 'if (this.keys.length > 3) { throw new Error(); } else { (p!').replace('this.colors);', 'this.colors); }')
    );
    assert.match(output, /throw new Error\(\); \} else if \(this.colors !== null\) \{ p.paint/);
});

test('reject independent assignments, incompatible lengths and computed mutations', () => {
    for (const input of [
        fixture.replace('other.colors;', 'null;'),
        fixture.replace('this.colors = new Array<number>(n)', 'this.colors = new Array<number>(n+1)'),
        fixture + 'declare const e: Entry; e.colors = null;',
        fixture + 'declare const e: Entry; e["colors"] = null;',
        fixture + 'declare const e: Entry; declare const k: "keys" | "colors"; e[k] = null;',
        fixture + 'declare const e: Entry; Object.assign(e, { colors: null });',
        fixture + 'declare const e: Entry; Object.defineProperty(e, "colors", { get() { return null; } });'
    ])
        assert.equal(simplify(input), input);
});
