import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

const devices = `
    export class Sensor { axis() { return 1; } angle() { return 2; } calibrate() {} }
    export class Dial { axis() { return 3; } angle() { return 4; } turn() {} }
`;
const shape = '{ axis: () => number; angle: () => number }';

function recover(files) {
    const sources = new Map(Object.entries(files));
    finishValues(sources);
    const erase = (source) => ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, verbatimModuleSyntax: true }
    }).outputText;
    for (const [name, text] of sources) assert.equal(erase(text), erase(files[name]), 'runtime changed in ' + name);
    return Object.fromEntries(sources);
}

test('the factory result contract identifies the parameter through a private forwarding chain', () => {
    const result = recover({
        'device.ts': devices,
        'display.ts': `
            export class Display {
                render(input: ${shape}) { return this.#measure(input); }
                #measure(value: ${shape}) { return value.axis() + value.angle(); }
            }`,
        'main.ts': `
            import type { Sensor } from './device';
            import { Display } from './display';
            function register<T extends { render(arg: Sensor): number }>(opts: { create: () => T }) {}
            register({ create: () => new Display() });`
    });
    assert.match(result['display.ts'], /import type \{ Sensor \} from '\.\/device'/);
    assert.match(result['display.ts'], /render\(input: Sensor\)/);
    assert.match(result['display.ts'], /#measure\(value: Sensor\)/);
});

test('identical method names do not select an owner when producers disagree or are absent', () => {
    const text = devices + `
        export class Display {
            render(input: ${shape}) { return input.angle(); }
            unrelated(input: ${shape}) { return input.axis(); }
        }
        function observe(fn: () => { render(input: Sensor): number }) {}
        observe(() => new Display());
        new Display().render(new Dial());`;
    assert.equal(recover({ 'panel.ts': text })['panel.ts'], text);
});

test('dispatch on the base supplies the argument to both the public signature and the explicit receiver', () => {
    const output = recover({ 'panel.ts': devices + `
        export class Parent {
            run(device: Dial) { (this as this & { apply(value: Dial): void }).apply(device); }
        }
        export interface Child extends Parent { apply(value: ${shape}): void; }
        class Actions { apply(this: Child, value: ${shape}) { value.axis(); } }
        export class Other { apply(value: ${shape}) { value.angle(); } }`
    })['panel.ts'];
    assert.match(output, /Child extends Parent \{ apply\(value: Dial\)/);
    assert.match(output, /apply\(this: Child, value: Dial\)/);
    assert.match(output, /Other \{ apply\(value: \{/);
});
