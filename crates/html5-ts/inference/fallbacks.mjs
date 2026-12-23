import { K, ts, walk } from './compiler.mjs';
import { accessor } from './dead-statements.mjs';

function returned(node) {
    if (!node) return;
    if (ts.isBlock(node) && node.statements.length === 1) node = node.statements[0];
    if (ts.isReturnStatement(node)) return node.expression;
}

function testOf(node, checker) {
    if (!ts.isBinaryExpression(node)) return;
    const { left, right, operatorToken } = node;
    const inverted = operatorToken.kind === K.ExclamationEqualsEqualsToken;
    if (!inverted && operatorToken.kind !== K.EqualsEqualsEqualsToken) return;
    if (right.kind === K.NullKeyword) return { left, inverted, other: checker.getUndefinedType() };
    if (ts.isIdentifier(right) && right.text === 'undefined' && checker.getTypeAtLocation(right).flags === ts.TypeFlags.Undefined)
        return { left, inverted, other: checker.getNullType() };
}

// Strict equality checks only one sentinel. Coalescing would also replace
// the other, so use the type at the test, before the branch narrows it.
function excludes(checker, test) {
    const type = checker.getTypeAtLocation(test.left);
    return !(type.flags & ts.TypeFlags.TypeParameter) && !checker.isTypeAssignableTo(test.other, type);
}

function stable(node, checker, accessors) {
    if (ts.isIdentifier(node)) return !!checker.getSymbolAtLocation(node);
    if (
        !ts.isPropertyAccessExpression(node) ||
        node.expression.kind !== K.ThisKeyword ||
        accessors.has(undefined) ||
        accessors.has(node.name.text)
    )
        return false;
    return checker.getSymbolAtLocation(node.name)?.declarations?.every((d) => ts.isPropertyDeclaration(d) || ts.isPropertySignature(d));
}

function same(a, b) {
    return a && b && a.getText() === b.getText();
}

function fallbackExpression(condition, yes, no, checker, accessors) {
    const test = testOf(condition, checker);
    if (!test || !yes || !no || !stable(test.left, checker, accessors) || !excludes(checker, test)) return;
    const [value, fallback] = test.inverted ? [yes, no] : [no, yes];
    if (same(test.left, value)) return value.getText() + ' ?? (' + fallback.getText() + ')';
    if (!ts.isIdentifier(fallback) || fallback.text !== 'undefined' || checker.getTypeAtLocation(fallback).flags !== ts.TypeFlags.Undefined)
        return;
    // Short-circuit only the guarded receiver. A missing array element
    // followed by a field access must still fail as it did before.
    let next = value;
    while (ts.isPropertyAccessExpression(next) || ts.isElementAccessExpression(next) || ts.isCallExpression(next)) {
        if (next.questionDotToken) return;
        if (same(next.expression, test.left)) {
            if (ts.isCallExpression(next)) return;
            const tail = value.getSourceFile().text.slice(next.expression.end, value.end);
            return test.left.getText() + (ts.isElementAccessExpression(next) ? '?.' : '?') + tail;
        }
        next = next.expression;
    }
}

// Match the two forms emitted for sparse tables: a guarded local holding
// the indexed value, or one disjunction guarding the table and its entry.
function indexed(statements, checker, accessors) {
    const [guard, local, branch, last] = statements;
    if (!guard || !ts.isIfStatement(guard)) return;
    const fallback = returned(guard.thenStatement);
    if (!fallback || !ts.isIdentifier(fallback)) return;
    const test = guard.expression;
    let table, entry, read;
    if (ts.isBinaryExpression(test) && test.operatorToken.kind === K.BarBarToken) {
        table = testOf(test.left, checker);
        entry = testOf(test.right, checker);
        read = entry?.left;
        if (statements.length !== (guard.elseStatement ? 1 : 2) || !same(read, returned(guard.elseStatement ?? local))) return;
    } else {
        if (
            guard.elseStatement ||
            !local ||
            !ts.isVariableStatement(local) ||
            !(local.declarationList.flags & ts.NodeFlags.Const) ||
            !branch ||
            !ts.isIfStatement(branch) ||
            statements.length !== (branch.elseStatement ? 3 : 4)
        )
            return;
        const [decl, extra] = local.declarationList.declarations;
        if (
            extra ||
            !ts.isIdentifier(decl.name) ||
            !same(fallback, returned(branch.thenStatement)) ||
            !same(decl.name, returned(branch.elseStatement ?? last))
        )
            return;
        table = testOf(test, checker);
        entry = testOf(branch.expression, checker);
        read = decl.initializer;
        if (!same(decl.name, entry?.left) || same(decl.name, fallback)) return;
    }
    if (
        !table ||
        table.inverted ||
        !entry ||
        entry.inverted ||
        entry.other !== checker.getNullType() ||
        !read ||
        !ts.isElementAccessExpression(read) ||
        !same(table.left, read.expression) ||
        !stable(table.left, checker, accessors) ||
        !excludes(checker, table) ||
        !excludes(checker, entry)
    )
        return;
    const key = read.argumentExpression;
    if (!ts.isIdentifier(key) && !ts.isNumericLiteral(key) && !ts.isStringLiteralLike(key)) return;
    if (checker.isTypeAssignableTo(checker.getNullType(), checker.getTypeAtLocation(read))) return;
    return table.left.getText() + '?.[' + key.getText() + '] ?? ' + fallback.getText();
}

export function fallbackReturns(program, files) {
    const checker = program.getTypeChecker();
    const accessors = new Set();
    for (const file of files) walk(file, (node) => accessor(node, accessors));
    const groups = [];
    for (const file of files) {
        let covered = 0;
        walk(file, (node) => {
            if (node.pos < covered) return;
            let start, end, text;
            if (ts.isBlock(node) && node.statements.length && node.statements.length <= 4) {
                const statements = node.statements;
                const result = indexed(statements, checker, accessors);
                if (!result) return;
                start = statements[0].getStart();
                end = statements.at(-1).end;
                text = 'return ' + result + ';';
            } else if (ts.isIfStatement(node) && ts.isBlock(node.parent)) {
                const list = node.parent.statements;
                const alternate = node.elseStatement ?? list[list.indexOf(node) + 1];
                const result = fallbackExpression(node.expression, returned(node.thenStatement), returned(alternate), checker, accessors);
                if (!result) return;
                start = node.getStart();
                end = (node.elseStatement ? node : alternate).end;
                text = 'return ' + result + ';';
            } else if (ts.isConditionalExpression(node)) {
                const result = fallbackExpression(node.condition, node.whenTrue, node.whenFalse, checker, accessors);
                if (!result) return;
                start = node.getStart();
                end = node.end;
                text = '(' + result + ')';
            } else return;
            if (/\/[*\/]/.test(file.text.slice(start, end))) return;
            groups.push({ file, name: 'nullish fallback', edits: [[start, end, text]] });
            covered = end;
        });
    }
    return groups;
}
