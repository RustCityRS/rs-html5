import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
const cwd = process.cwd();
process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
const { branches } = await import('./branches.mjs');
process.chdir(cwd);
const emit = (s) => branches('fixture.ts', s);

test('only a single nested if may lose its outer block', () => {
    const code = 'if(a){f()}else{/*one*/if(b){g()}else{if(c){h()}else{i()}}}';
    const output = emit(code);
    assert.match(output, /else\s*\/\*one\*\/if/);
    assert.match(output, /else\s+if\(c/);
    assert.equal(emit(output), output);
    for (const restricted of [
        'if(a){f()}else{if(b){g()}h()}',
        'if(a)if(b){f()}else{if(c){g()}}else h()',
        'if(a){f()}else{let x=1;if(x){g()}}'
    ])
        assert.equal(emit(restricted), restricted);
});

test('dispatch retains selector evaluation, adjacent labels and an early default', () => {
    const input = `function test(code) {
        let events=[];
        const next=()=>{events.push('selector');return code;};
        const value=n=>{events.push(n);return n;};
        switch(next()){
            case value(1):
            case value(2): events.push('first');break;
            default: events.push('other');break;
            case value(3): events.push('last');break;
        }
        return events.join(',');
    }`;
    const output = emit(input);
    assert.doesNotMatch(output, /switch/);
    assert.match(output, /else if/);
    for (const x of [0, 1, 2, 3, 4]) assert.equal(runInNewContext(output + 'test(' + x + ')'), runInNewContext(input + 'test(' + x + ')'));
});
test('preserve switch with fallthrough, lexical declarations or conditional exits', () => {
    for (const cases of ['case 1:a();case 2:b();break;', 'case 1:let a=3;break;', 'case 1:if(x)break;f();break;']) {
        const input = 'function test(x){switch(x){' + cases + '}}';
        assert.equal(emit(input), input);
    }
});
