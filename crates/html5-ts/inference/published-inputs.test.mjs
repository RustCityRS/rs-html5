import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { publishedInputs } = await import('./published-inputs.mjs');

function candidates(arg, extra = '') {
    const text = `
        export interface Mesh { count(): number; face(id: number): number | undefined }
        interface PartialMesh { count: () => number; face: (id: number) => number }
        export interface Rendered { ready(): boolean }
        class Impl { constructor(mesh?: PartialMesh) {} ready(){return true;} }
        export const Rendered = Impl as {new (input?: PartialMesh): Rendered; readonly prototype: Rendered};
        declare const mesh: ${arg};
        new (Rendered as (new (input: typeof mesh) => Rendered) & typeof Rendered)(mesh);
        ${extra}
    `;
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name === 'mesh.ts' ? text : read(name));
    const program = ts.createProgram(['mesh.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
        []
    );
    return publishedInputs(program, [program.getSourceFile('mesh.ts')]).map((g) => g.edits[0][2]);
}

test('existing prototype declarations can recover a unique concrete constructor input', () => {
    assert.deepEqual(candidates('Mesh'), ['Mesh']);
    assert.deepEqual(candidates('PartialMesh'), []);
    assert.deepEqual(
        candidates(
            'Mesh',
            `
        export interface Other { count(): number; face(id: number): string }
        declare const other: Other;
        new (Rendered as (new (input: typeof other) => Rendered) & typeof Rendered)(other);
    `
        ),
        []
    );
    assert.deepEqual(candidates('Other', 'export interface Other { count(): number; face(id: number): string }'), []);
});
