import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { identities } = await import('./identities.mjs');
const { callbackRecord } = await import('./callback-records.mjs');

function fields(source, path = ['item']) {
    const sources = new Map([
        [
            'classes.ts',
            `
            export class Asset { retain(){} release(){} }
            export class Backup { version=1; }
            export class Other { retain(){} release(){} }
            export class PartialAsset { retain(){} }
            export class Box { data=new Asset(); }
        `
        ],
        [
            'records.ts',
            `import {Asset,Backup,Other,PartialAsset,Box} from './classes';
            const condition = Math.random() > 0.5;
            ${source}`
        ]
    ]);
    const { program, files, diagnostics } = compiler(sources)();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const checker = program.getTypeChecker();
    const info = callbackRecord(checker, files, path, ['retain', 'release'], identities(checker, files, true));
    return info?.fields.map(({ name, candidate, optional }) => [name, candidate.name, optional]);
}

test('discover optional fields added to the same local after initialization', () => {
    const actual = fields(`
        const a = {item:new Asset()} as {item:Asset; backup:Backup};
        const flag=condition;
        if(flag){a.backup=new Backup();}
        let b: {item:Asset; backup:Backup}|undefined;
        const item=new Asset();
        (b as {item:Asset}|undefined)={item};
        if(condition)b!.backup=new Backup();
        const unrelated={item:null, backup:new Other()};
    `);
    assert.deepEqual(actual, [
        ['item', 'Asset', false],
        ['backup', 'Backup', true]
    ]);
});

test('keep only the common required field in unrelated producer layouts', () => {
    assert.deepEqual(
        fields(`
        const a={item:new Asset(), spare:new Backup()};
        const b={item:new Asset(), different:new Other()};
        const unsupported={item:new PartialAsset()};
    `),
        [['item', 'Asset', false]]
    );
    assert.deepEqual(fields('const a={item:new Asset(), spare:new Backup()};'), [
        ['item', 'Asset', false],
        ['spare', 'Backup', false]
    ]);
});

test('reject ambiguous or assertion-only producers and ignore writes after reassignment', () => {
    assert.equal(fields('const a={item:new Asset()}; const b={item:new Other()};'), undefined);
    assert.equal(fields('const a={item:{} as Asset};'), undefined);
    assert.equal(fields('const a={item:condition ? new Asset() : null};'), undefined);
    assert.deepEqual(
        fields(`
        let a:{item:Asset; extra?:Backup}={item:new Asset()};
        a={item:new Asset()};
        if(condition)a.extra=new Backup();
    `),
        [['item', 'Asset', false]]
    );
});

test('verify callback operations on the concrete member at the requested depth', () => {
    assert.deepEqual(fields('const a={box:new Box()};', ['box', 'data']), [['box', 'Box', false]]);
    assert.equal(fields('const a={box:new Box()};', ['box', 'missing']), undefined);
});
