import { applyEdits, K, ts, walk } from './compiler.mjs';

const tightAfter = new Set([K.OpenParenToken, K.OpenBracketToken, K.DotToken, K.QuestionDotToken, K.DotDotDotToken]);
const tightBefore = new Set([K.CloseParenToken, K.CloseBracketToken, K.DotToken, K.QuestionDotToken, K.CommaToken, K.SemicolonToken]);

// Join only trivia between syntax tokens. A condition can itself contain a
// callback, multiline literal or mapped record whose line breaks must survive.
function header(file, statement) {
    const edits = [];
    let previous;
    function visit(node) {
        if (ts.isBlock(node) || ts.isClassExpression(node)) return false;
        if (ts.isTypeLiteralNode(node) && node.members.some((m, i) => i + 1 < node.members.length && !/[;,]/.test(file.text[m.end - 1])))
            return false;
        if (!ts.isToken(node)) return node.getChildren(file).every(visit);
        const start = node.getStart(file);
        if (previous) {
            const gap = file.text.slice(previous.end, start);
            if (/[\r\n]/.test(gap)) {
                if (/\S/.test(gap)) return false;
                // A dot adjoining an integer would become its decimal point.
                const decimal = previous.kind === K.NumericLiteral && node.kind === K.DotToken;
                const tight = !decimal && (tightAfter.has(previous.kind) || tightBefore.has(node.kind));
                edits.push([previous.end, start, tight ? '' : ' ']);
            }
        }
        previous = node;
        return true;
    }
    for (const node of statement.getChildren(file)) {
        if (node === statement.thenStatement) break;
        if (!visit(node)) return [];
    }
    return edits;
}

export function conditionLines(text, path = 'client.ts') {
    if (!text.includes('if')) return text;
    const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const edits = [];
    walk(file, (node) => {
        if (!ts.isIfStatement(node)) return;
        if (!/[\r\n]/.test(text.slice(node.getStart(file), node.thenStatement.pos))) return;
        edits.push(...header(file, node));
    });
    return edits.length ? applyEdits(text, edits) : text;
}
