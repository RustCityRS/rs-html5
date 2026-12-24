import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { conditionLines } = await import('./condition-lines.mjs');

test('compact long if and else-if headers without touching the body or a neighboring expression', () => {
    const input = `const value = first &&
    second;
if (
    ready &&
    (
        source
            ?.items?.[i] === 'two  spaces' ||
        /a  b/.test(text)
    )
) {
    run(
        value
    );
} else if (
    fallback &&
    other
) stop();`;
    const expected = `const value = first &&
    second;
if (ready && (source?.items?.[i] === 'two  spaces' || /a  b/.test(text))) {
    run(
        value
    );
} else if (fallback && other) stop();`;
    assert.equal(conditionLines(input), expected);
    assert.equal(conditionLines(expected), expected);
});

test('keep mapped comments, literal newlines and semicolon-free type boundaries', () => {
    const input = `if (
    (value as {
        // mapping
        key: string;
    }).key !== undefined
) return;
if (
    first && // checked
    second
) return;
if ((value as { a: number
    b: number }).b) return;`;
    assert.equal(conditionLines(input), input);
    const multiline = 'if (\n    text === `a\n  b` &&\n    done\n) return;';
    assert.equal(conditionLines(multiline), 'if (text === `a\n  b` && done) return;');
});

test('preserve multiline callback bodies while compacting the nested condition', () => {
    const input = `if (
    items.some((item) => {
        if (
            item.live &&
            item.ready
        ) return true;
        return false;
    })
) use(items);`;
    assert.equal(conditionLines(input), input.replace(/if \(\s*item.live &&\s*item.ready\s*\)/, 'if (item.live && item.ready)'));
});

test('preserve token boundaries with CRLF, unary operators and numeric literals', () => {
    assert.equal(
        conditionLines('if (\r\n    a +\r\n    +b && 1\r\n    .toString()\r\n) run();\r\n'),
        'if (a + +b && 1 .toString()) run();\r\n'
    );
});
