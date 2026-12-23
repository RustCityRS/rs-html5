import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createContext } from 'node:vm';
import { registrationSource, runFixture } from './classic.mjs';

test('original and lexical registrations stop at the same bootstrap boundary', () => {
    for (const kind of ['var', 'const', 'let']) {
        const script = kind + ' Factory = () => 1;\n' + kind + ' API = { first: Factory(), run: () => Factory() };';
        const source = registrationSource(script + kind + ' Bootstrap=launch();');
        assert.equal(source, script);
        const context = createContext({});
        const { API } = runFixture(source, context, 'API', { Factory: () => 2 });
        assert.equal(API.first, 1);
        assert.equal(API.run(), 2);
        if (kind !== 'var') assert.equal(context.API, undefined);
        assert.equal(runFixture(source, createContext({}), 'API').API.run(), 1);
    }
    assert.throws(() => registrationSource('const BootstrapHelper = 1;'), /one bootstrap entry/);
    assert.throws(() => registrationSource('var A = 1;var Bootstrap = 1;var Bootstrap = 2;'), /one bootstrap entry/);
});
