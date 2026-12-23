import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { pooledMessages } = await import('./pooled-messages.mjs');
const { moduleClasses } = await import('./module-classes.mjs');

function convert(name, source, pass = pooledMessages) {
    const options = { target: ts.ScriptTarget.ES2022, strict: true, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => (path === name ? source : undefined);
    const program = ts.createProgram([name], options, host);
    return applyEdits(source, pass(program.getSourceFile(name), program.getTypeChecker()));
}

const source = `
interface OutgoingMessage { packet: number; setup: (id: number) => void; }
function OutgoingMessage(): OutgoingMessage {
    const message = { packet: 0, setup(id: number) { message.packet = id } };
    return message;
}
interface TcpConnectionMessageApi {
    createClientMessage: (id: number) => { method_12: () => void; setup: (id: unknown) => void };
}
interface TcpConnectionMessageE {
    // 780 obf: bootstrap._tf
    method_12: () => void;
    setup: (id: unknown) => void;
}
const field_1 = new Array<unknown>(1);
let field_2 = 0;
const method_3 = (id: number) => {
    let message: OutgoingMessage | TcpConnectionMessageE;
    if (field_2 === 0) {
        message = OutgoingMessage();
        (message as typeof message & { method_12: () => void }).method_12 = (): void => {
            if (field_2 < field_1.length) field_1[field_2++] = message;
        };
    } else {
        message = field_1[--field_2] as TcpConnectionMessageE;
    }
    message.setup(id);
    return message;
};
export const TcpConnectionMessage = { createClientMessage: method_3 } as TcpConnectionMessageApi;`;

test('fresh messages and reused pool entries keep their identity, callback and setup through class conversion', () => {
    const name = 'TcpConnectionMessage.ts';
    const typed = convert(name, source);
    assert.match(typed, /interface PooledOutgoingMessage extends OutgoingMessage/);
    assert.match(typed, /bootstrap\._tf/);
    assert.match(typed, /new Array<PooledOutgoingMessage>/);
    assert.doesNotMatch(typed, /TcpConnectionMessageE| as /);
    const code = convert(name, typed, moduleClasses);
    assert.match(code, /export class TcpConnectionMessage/);
    for (const text of [source, code]) {
        const js = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
        const exports = {};
        runInNewContext(js.outputText, { exports });
        const create = exports.TcpConnectionMessage.createClientMessage;
        const first = create(1);
        const second = create(2);
        assert.notEqual(first, second);
        assert.equal(first.packet, 1);
        const recycle = first.method_12;
        recycle();
        second.method_12();
        const reused = create(3);
        assert.equal(reused, first);
        assert.equal(reused.method_12, recycle);
        assert.equal(reused.packet, 3);
        assert.equal(second.packet, 2);
        assert.notEqual(create(4), second);
    }
});

test('send contracts follow the actual message binding and ignore unrelated factory results', () => {
    const statement = `const outgoing = TcpConnectionMessage.createClientMessage(3);
        (client as typeof client & { method_8: (arg0: { method_12: () => void; setup: (id: unknown) => void }) => void }).method_8(outgoing);`;
    const name = 'AccountCreationManager.ts';
    const code = convert(name, statement);
    assert.match(code, /arg0: typeof outgoing/);
    assert.match(code, /\.method_8\(outgoing\)/);
    const other = statement.replace('TcpConnectionMessage', 'Other');
    assert.equal(convert(name, other), other);
});
