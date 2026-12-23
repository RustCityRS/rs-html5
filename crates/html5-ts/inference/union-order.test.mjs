import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { orderUnions } = await import('./union-order.mjs');

function check(input, expected) {
    const result = orderUnions(input);
    assert.equal(result, expected);
    assert.equal(orderUnions(result), result);
}

test('null precedes undefined at the end while other members keep their order', () => {
    check('type Value = undefined | Z | null | number | A | string;', 'type Value = Z | number | A | string | null | undefined;');
    check('type Missing = undefined | null;', 'type Missing = null | undefined;');
    check('type Result = null | Model;', 'type Result = Model | null;');
    check('type Result = undefined | Packet;', 'type Result = Packet | undefined;');
    const ordered = 'type Ordered = Z | A | string | null | undefined;';
    check(ordered, ordered);
});

test('nested generics and array elements order each union independently', () => {
    check(
        'type Cache = null | Map<number, undefined | Array<null | Model>> | (undefined | string | null)[];',
        'type Cache = Map<number, Array<Model | null> | undefined> | (string | null | undefined)[] | null;'
    );
});

test('callable members keep their grouping while parameter, return and object field unions are ordered', () => {
    check(
        'type Load = undefined | ((id: null | number) => null | { data: undefined | Packet }) | { error: null | string };',
        'type Load = ((id: number | null) => { data: Packet | undefined } | null) | { error: string | null } | undefined;'
    );
});

test('nested parenthesized unions contribute just one null and one undefined', () => {
    check(
        'type Result = undefined | (null | Model | (undefined | Packet | null)) | null | undefined;',
        'type Result = Model | Packet | null | undefined;'
    );
    check('type Empty = null | (undefined | null) | undefined;', 'type Empty = null | undefined;');
});

test('mapping comments, strings, literal types and runtime operators keep their original text', () => {
    const prefix = `// 858 obf: bootstrap.bov._lel
const note = 'undefined | null | Model';
const flags = left | right;
/* null | string */
`;
    check(prefix + "type Tag = undefined | 'null' | null | 'undefined';", prefix + "type Tag = 'null' | 'undefined' | null | undefined;");
    const result = orderUnions('type Item = null | /* keep this note */ Model | undefined;');
    assert.equal(result.match(/\/\* keep this note \*\//g)?.length, 1);
    assert.equal(orderUnions(result), result);
});
