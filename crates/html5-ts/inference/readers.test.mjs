import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { analyze, emit } = await import('./emit.mjs');
const { link } = await import('./link.mjs');
process.chdir(cwd);

function project(files) {
    const names = new Map(Object.keys(files).map((key) => [key, key + '.js']));
    const modules = Object.entries(files).map(([key, source]) => analyze(names.get(key), source, names));
    link(modules);
    return Object.fromEntries(modules.map((module) => [module.label, emit(module).source]));
}

test('a global dependency lends its actual field and method types only to lexical references', () => {
    const { Consumer } = project({
        Values: 'var Values = function() { const api = {}; api.count = 7; api._read = function() { return new Uint8Array(2); }; return api; }();',
        Consumer: [
            'var Consumer = function() {',
            '    const api = {};',
            '    api.bytes = Values._read();',
            '    api.size = Values.count;',
            '    api.other = function(Values) { return Values._read(); };',
            '    return api;',
            '}();'
        ].join('\n')
    });
    assert.match(Consumer, /bytes: Uint8Array;/);
    assert.match(Consumer, /size: number;/);
    assert.match(Consumer, /_read: \(\) => unknown;/);
});

test('array views and DataView use different numeric read signatures', () => {
    const { Views } = project({
        Views: [
            'var Views = function() {',
            '    const api = {};',
            '    api.part = function(begin) { const a = new Float32Array(4); return a.subarray(begin); };',
            '    api.read = function(bytes, at) { const d = new DataView(bytes); return d.getFloat32(at); };',
            '    api.foreign = function(other) { return other.getFloat32(1); };',
            '    return api;',
            '}();'
        ].join('\n')
    });
    assert.match(Views, /part: \(begin: number\) => Float32Array/);
    assert.match(Views, /at: number\) => number/);
    assert.match(Views, /getFloat32: \(arg0: number\) => unknown/);
});

test('the WebGL member must implement a known graphics API and contain no renderer extensions', () => {
    const { Draw, Wrapper, Other } = project({
        Draw: 'var Draw = function(ctx,loc,n) { ctx.gl.uniform1f(loc,n); return ctx.gl.TEXTURE_2D; };',
        Wrapper: 'var Wrapper = function(ctx) { ctx.gl.flushCache(); return ctx.gl.TEXTURE_2D; };',
        Other: 'var Other = function(ctx) { return ctx.gl.clear(); };'
    });
    assert.match(Draw, /gl: WebGLRenderingContext;/);
    assert.match(Draw, /n: number\): number/);
    assert.doesNotMatch(Wrapper + Other, /WebGLRenderingContext/);
});

test('prototype-owned contexts combine reads on the same instance, including the constructor options', () => {
    const source = [
        'var Surface = function() {',
        '    const R = function(env) { this.gl = env.gl; };',
        '    R.prototype.clear = function() { this.gl.clear(this.gl.COLOR_BUFFER_BIT); };',
        '    R.prototype.release = function() { this.gl.flush(); };',
        '    return R;',
        '}();'
    ].join('\n');
    const surface = project({ Surface: source }).Surface;
    assert.equal(surface.match(/gl: WebGLRenderingContext;/g)?.length, 2);
    const wrapper = project({ Surface: source.replace('this.gl.flush()', 'this.gl.customFlush()') }).Surface;
    assert.doesNotMatch(wrapper, /WebGLRenderingContext/);
});

test('a WebGL lookup and its legacy fallback retain the nullable context and real extension overloads', () => {
    const source = [
        'var Canvas = function(canvas) {',
        '    var api = null;',
        "    api = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');",
        "    if (api) return api.getExtension('OES_vertex_array_object') || api.getParameter(api.MAX_TEXTURE_SIZE);",
        '};'
    ].join('\n');
    const typed = project({ Canvas: source }).Canvas;
    assert.match(typed, /api: WebGLRenderingContext \| null/);
    assert.doesNotMatch(typed, /getExtension: /);
    assert.doesNotMatch(project({ Canvas: source.replace(/(?:experimental-)?webgl/g, '2d') }).Canvas, /WebGLRenderingContext/);
});

test('packet cursor and obfuscated reader types need the packet implementation and matching receiver evidence', () => {
    const Packet = [
        'var Packet = function() {',
        '    const P = function() { this.pos = 0; };',
        '    P.prototype.getPos = function() { return this.pos; };',
        '    P.prototype.setPos = function(pos) { this.pos = pos; };',
        '    P.prototype.g1 = function() { return 1; };',
        '    P.prototype.g2 = function() { return 2; };',
        '    P.prototype._read = function() { return true; };',
        '    return P;',
        '}();'
    ].join('\n');
    const Reader = 'var Reader = function(p) { p.setPos(0); p.g2(); p.getPos(); return p._read(); };';
    const linked = project({ Packet, Reader }).Reader;
    assert.match(linked, /setPos: \(arg0: number\) => void/);
    assert.match(linked, /getPos: \(\) => number/);
    assert.match(linked, /_read: \(\) => boolean/);
    assert.doesNotMatch(project({ Reader }).Reader, /_read: \(\) => boolean/);
    assert.doesNotMatch(project({ Packet, Reader: Reader.replace('p.g2();', '') }).Reader, /_read: \(\) => boolean/);
});
