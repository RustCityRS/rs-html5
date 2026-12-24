import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { localReceivers } = await import('./local-receivers.mjs');

function transform(source) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        localReceivers(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext, removeComments: true } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}

const owner = `
export class Shape {
    // 212 obf: screen.xy._x
    width(rotation:number):number{return rotation;}
    // 212 obf: screen.xy._z
    depth(rotation:number):number{return rotation;}
    // 212 obf: screen.xy._m
    measure(other: {
        // 212 obf: screen._x
        width:(rotation:unknown)=>number;
        // 212 obf: screen._z
        depth:(rotation:unknown)=>number;
    }, angle:unknown, enabled:unknown) {
        return enabled ? other.width(angle) + other.depth(angle) : 0;
    }
}
`;
const call = 'const s=new Shape();(s.measure as (s:Shape,y:number,b:boolean)=>number)(s,1,true);';
test('bound receiver and primitive arguments follow the real caller', () => {
    assert.match(transform(owner + call), /measure\(other: Shape, angle:number, enabled:boolean\)/);
});
test('a partial or mismatched mapping is not a class identity', () => {
    for (const key of ['screen._other', 'elsewhere._z', '']) {
        const source = owner.replace('screen._z', key) + call;
        assert.equal(transform(source), source);
    }
    assert.equal(transform(owner), owner);
});
test('reject a distinct implementation whose method names happen to agree', () => {
    const source =
        owner +
        call +
        `
    class Separate {width(){return 1;}depth(){return 2;}}
    s.measure(new Separate(),2,false);`;
    assert.equal(transform(source), source);
});
test('structural callers can retain additional mapped members', () => {
    const source =
        owner +
        `
        function run(a:{width:(i:number)=>number;depth:(i:number)=>number;measure:(x:unknown,y:unknown,b:boolean)=>number}) {
            return a.measure(a, 1, true);
        }`;
    assert.match(transform(source), /measure\(other: Shape, angle:number, enabled:boolean\)/);
});
test('bind forwarded parameters and their public overload to the same declaration', () => {
    const source = owner.replace(
        '\n}\n',
        `
    forward(item:{
        // 212 obf: screen._x
        width:(rotation:unknown)=>number;
        // 212 obf: screen._z
        depth:(rotation:unknown)=>number;
    }):number;
    forward(this:Shape,item:{
        // 212 obf: screen._x
        width:(rotation:unknown)=>number;
        // 212 obf: screen._z
        depth:(rotation:unknown)=>number;
    }):number{return this.measure(item,2,true);}
}
`
    );
    assert.equal(transform(source).match(/item:Shape/g)?.length, 2);
});
test('structural callers must have compatible returns and an unambiguous owner', () => {
    const args =
        'function use(s:{width:(i:number)=>number;depth:(i:number)=>number;measure:(x:unknown,y:unknown,b:boolean)=>number}){s.measure(s,1,true);}';
    const ambiguous = owner + owner.replace('class Shape', 'class AlsoShape') + args;
    assert.equal(transform(ambiguous), ambiguous);
    const conflict = owner + args.replace('depth:(i:number)=>number', 'depth:(i:number)=>string');
    assert.equal(transform(conflict), conflict);
});
