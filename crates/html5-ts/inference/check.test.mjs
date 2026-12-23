import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { inspect, verify, checkSources, recoverScripts } = await import('./check.mjs');
process.chdir(cwd);

function fixture(run) {
    const dir = mkdtempSync(join(tmpdir(), 'html5-check-'));
    try {
        process.chdir(dir);
        mkdirSync('src/workers', { recursive: true });
        writeFileSync(
            'tsconfig.json',
            JSON.stringify({
                include: ['src/**/*'],
                compilerOptions: {
                    strict: true,
                    skipLibCheck: true,
                    noEmit: true,
                    module: 'ESNext',
                    target: 'ESNext',
                    types: []
                }
            })
        );
        run();
    } finally {
        process.chdir(cwd);
        rmSync(dir, { recursive: true, force: true });
    }
}

test('rejects a stray JavaScript worker and missing sources even outside the compilation list', () =>
    fixture(() => {
        const scripts = [['src/Game.ts'], ['src/workers/Asset.ts']];
        writeFileSync('src/Game.ts', 'export const Game = true;');
        assert.throws(() => checkSources(scripts), /Missing source files/);
        writeFileSync('src/workers/Asset.ts', 'export const Asset = true;');
        checkSources(scripts);
        writeFileSync('src/workers/Old.js', '');
        assert.throws(() => checkSources(scripts), /Unexpected source file/);
    }));

test('an invalid type in a worker stops recovery and preserves the module', () =>
    fixture(() => {
        const files = new Map([['src/workers/Asset.js', { source: 'export type Bad = MissingType;' }]]);
        assert.throws(() => verify(files), /Asset.js:1 TS2304/);
        assert.ok(files.has('src/workers/Asset.js'));
    }));

test('incremental checking invalidates imports when the producer changes', () =>
    fixture(() => {
        const files = new Map([
            ['src/Game.js', { source: 'export const size: number = 1;' }],
            ['src/workers/Asset.js', { source: "import { size } from '../Game'; export const width: number = size;" }]
        ]);
        const before = inspect(files);
        assert.deepEqual(
            before.diagnostics.map((d) => d.code),
            []
        );
        files.get('src/Game.js').source = "export const size: string = 'large';";
        const after = inspect(files, before.builder);
        assert.deepEqual(
            after.diagnostics.map((d) => d.code),
            [2322]
        );
        assert.equal(after.lookup(after.diagnostics[0].file), 'src/workers/Asset.js');
    }));

test('explicit any and error suppressions cannot mask an unrecovered binding', () => {
    fixture(() => {
        const files = new Map([['src/Game.js', { source: 'export let foo: any;' }]]);
        assert.throws(() => verify(files), /Unexpected any/);
        files.get('src/Game.js').source = '// @ts-nocheck\nexport let foo: Missing;';
        assert.throws(() => verify(files), /Type checking disabled/);
        files.get('src/Game.js').source = "export const foo: string = 'any';";
        verify(files);
    });
});

test('an unrecognized worker stops the entire script set before emitting files', () => {
    fixture(() => {
        writeFileSync('src/Game.js', 'var Game = function() { return 1; };');
        writeFileSync('src/workers/Asset.js', 'var invalid = (');
        assert.throws(
            () => recoverScripts({ 'client.js': ['src/Game.js'], 'd.js': ['src/workers/Asset.js'] }),
            /Cannot analyze src\/workers\/Asset.js/
        );
        assert.equal(existsSync('src/Game.ts'), false);
    });
});
