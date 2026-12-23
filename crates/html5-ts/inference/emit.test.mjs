import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { recover } = await import('./emit.mjs');
const { ts } = await import('./compiler.mjs');
process.chdir(cwd);

function typed(name, source) {
    const path = name + '.js';
    return recover(path, source, new Map([[name, path]])).source;
}

test('the same packet fields share one interface in first-use order', () => {
    const source = typed(
        'Decode',
        `var Decode = function() {
    var first = function(packet) { return packet.g1() + packet.g2() + packet.g4(); };
    var second = function(packet) { return packet.g4() + packet.g1() + packet.g2(); };
    var third = function(packet) { return packet.g2() + packet.g1() + packet.gjstr(); };
    return { first: first, second: second, third: third };
}();`
    );
    assert.equal(source.match(/interface DecodeOptions/g)?.length, 2);
    assert.equal(source.match(/packet: DecodeOptions\)/g)?.length, 2);
    assert.match(source, /interface DecodeOptions \{\s+g1: .*;\s+g2: .*;\s+g4: .*;/);
    assert.match(source, /third = function\(packet: DecodeOptions2\)/);
});

test('nested fields can be reordered but callback parameters cannot', () => {
    const source = typed(
        'Reader',
        `var Reader = function() {
    var first = function(input) { return input.packet.g2() + input.packet.g1(); };
    var second = function(input) { return input.packet.g1() + input.packet.g2(); };
    var third = function(input) { return input.select(2, 'x'); };
    var fourth = function(input) { return input.select('x', 2); };
    return { first: first, second: second, third: third, fourth: fourth };
}();`
    );
    assert.equal(source.match(/interface ReaderOptions/g)?.length, 3);
    assert.equal(source.match(/input: ReaderOptions\)/g)?.length, 2);
    assert.match(source, /third = function\(input: ReaderOptions2\)/);
    assert.match(source, /fourth = function\(input: ReaderOptions3\)/);
});

const voice = `var Voice = function() {
    var api = {};
    var flag = false;
    api.initialize = function() { flag = true; };
    var flag = function() { return flag; };
    api.read = flag;
    return api;
};`;

test('a getter returning its own mutable flag stays callable after the flag is overwritten', () => {
    const source = typed('Voice', voice);
    assert.match(source, /type VoiceFlag = boolean \| \(\(\) => VoiceFlag\);/);
    assert.match(source, /read: \(\) => VoiceFlag;/);
    assert.match(source, /flag = function\(\): VoiceFlag/);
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
    const result = ts.createProgram(['fixture.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(result).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    const js = ts.transpileModule(source, { compilerOptions: options }).outputText;
    for (const code of [voice + '\nVoice()', js + '\nexports.Voice()']) {
        const api = runInNewContext(code, { exports: {} });
        assert.equal(api.read(), api.read);
        api.initialize();
        assert.equal(api.read(), true);
    }
});

test('a different return value or a later reassignment does not establish the recursive getter pattern', () => {
    for (const text of [
        voice.replace('return flag;', 'return true;'),
        voice.replace('flag = true;', 'flag = 7;'),
        voice.replace('api.read = flag;', 'flag = false; api.read = flag;')
    ]) {
        assert.doesNotMatch(typed('Voice', text), /type VoiceFlag/);
    }
});

test('array factories and storage reads keep typed results', () => {
    const source = typed(
        'Tables',
        `var Tables = function() {
        var version = localStorage['version'];
        var table = Array(16);
        var second = new Array(16);
        table[2] = 45;
        second[4] = 11;
        return [version, table, second];
    }();`
    );
    assert.match(source, /version: string \| undefined = localStorage/);
    assert.match(source, /table = Array<number>\(16\)/);
    assert.match(source, /second = new Array<number>\(16\)/);
});

test('a constructor explicitly returning this retains a typed receiver', () => {
    const source = typed(
        'Queue',
        `var Queue = function() {
        var b = function() { this.count = 0; return this; };
        b.prototype.read = function() { return this.count; };
        return function() { return new b(); };
    }();`
    );
    assert.match(source, /read\(\): number/);
    assert.match(source, /b\.prototype\.read = function\(this: Queue\)/);
    assert.match(source, /return this;/);
});
