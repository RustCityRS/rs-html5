import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler, finishCasts } = await import('./nominal.mjs');
const { nestedOwners } = await import('./nested-owners.mjs');

const source = `
export class Connection {
  build(id:number){return {body: new Uint8Array(id)}}
  send(message:{body:Uint8Array}){}
}`;
const client = `
export function run(env: { connection: () => {
  build: (id:unknown)=>{body:unknown};
  send: (message:{body:unknown})=>void;
}}) {
 const conn=env.connection();
 const msg=conn.build(12);
 (msg.body as {fill:(n:number)=>void}).fill(3);
 conn.send(msg);
}`;
test('use a nested service owner and its actual message, including the payload', () => {
    const files = new Map([
        ['Service.ts', source],
        ['Client.ts', client]
    ]);
    finishCasts(files);
    const result = files.get('Client.ts');
    assert.match(result, /import type \{ Connection \}/);
    assert.match(result, /connection: \(\) => Connection/);
    assert.doesNotMatch(result, / as |body:unknown/);
    assert.deepEqual(compiler(files)().diagnostics, []);
});
test('two implementations, or an incompatible member on the result, prevent guessing an owner', () => {
    for (const service of [source + source.replace('Connection', 'Other'), source.replace('body:', 'headers:')]) {
        const { program, files } = compiler(
            new Map([
                ['Service.ts', service],
                ['Client.ts', client]
            ])
        )();
        assert.equal(nestedOwners(program, files, (s) => s).length, 0);
    }
});
test('a conflicting message creation argument prevents the refinement', () => {
    const files = new Map([
        ['Service.ts', source],
        ['Client.ts', client.replace('build(12)', "build('abc')")]
    ]);
    finishCasts(files);
    assert.doesNotMatch(files.get('Client.ts'), /import type/);
    assert.deepEqual(compiler(files)().diagnostics, []);
});
