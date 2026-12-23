import { K, ts, walk } from './compiler.mjs';

// The compiler emits a check followed by copies of all supplied options,
// even for entries never used by the implementation. Only fold reads of
// already checked data properties on the same options record.
export function constructorOptions({ fn, slots }, checker) {
    const skipped = new Set(),
        guards = new Map();
    if (fn.parameters.length !== 1) return { skipped, guards };
    const [options] = fn.parameters;
    const shape = checker.getTypeAtLocation(options);
    const option = (n) =>
        ts.isPropertyAccessExpression(n) &&
        ts.isIdentifier(n.expression) &&
        checker.getSymbolAtLocation(n.expression)?.valueDeclaration === options &&
        shape.getProperty(n.name.text)?.declarations?.every(ts.isPropertySignature);
    const tests = (n) => {
        if (!ts.isBinaryExpression(n)) return;
        if (n.operatorToken.kind === K.ExclamationEqualsEqualsToken && option(n.left) && n.right.getText() === 'undefined')
            return [n.left.getText()];
        if (n.operatorToken.kind !== K.AmpersandAmpersandToken) return;
        const a = tests(n.left),
            b = tests(n.right);
        if (a && b) return [...a, ...b];
    };
    for (const step of fn.body.statements) {
        if (
            !ts.isIfStatement(step) ||
            !ts.isBlock(step.thenStatement) ||
            !step.elseStatement ||
            !ts.isBlock(step.elseStatement) ||
            step.elseStatement.statements.length !== 1 ||
            !ts.isThrowStatement(step.elseStatement.statements[0])
        )
            continue;
        const keys = tests(step.expression);
        if (!keys) continue;
        const drop = new Set();
        for (const s of step.thenStatement.statements) {
            if (ts.isVariableStatement(s) && s.declarationList.declarations.length === 1) {
                const [d] = s.declarationList.declarations;
                if (!ts.isIdentifier(d.name) || !d.initializer || !option(d.initializer) || !keys.includes(d.initializer.getText()))
                    continue;
                let used = false;
                walk(step.thenStatement, (n) => {
                    if (!ts.isIdentifier(n) || n === d.name) return;
                    const sym = ts.isShorthandPropertyAssignment(n.parent)
                        ? checker.getShorthandAssignmentValueSymbol(n.parent)
                        : checker.getSymbolAtLocation(n);
                    if (sym?.valueDeclaration === d) used = true;
                });
                if (!used) drop.add(s);
            }
            if (!ts.isExpressionStatement(s) || !ts.isBinaryExpression(s.expression)) continue;
            const { left, right, operatorToken } = s.expression;
            if (operatorToken.kind !== K.EqualsToken || !option(right) || !keys.includes(right.getText())) continue;
            const slot = slots.find((t) => t.uses.length === 1 && t.uses[0] === left);
            if (!slot || slot.label || !ts.isVariableDeclaration(slot.d) || slot.d.parent.declarations.length !== 1) continue;
            const initial = slot.d.initializer;
            if (
                initial &&
                !ts.isLiteralExpression(initial) &&
                initial.kind !== K.NullKeyword &&
                !(ts.isPrefixUnaryExpression(initial) && ts.isNumericLiteral(initial.operand))
            )
                continue;
            skipped.add(slot.d.parent.parent);
            drop.add(s);
        }
        guards.set(step, { keys, drop });
    }
    return { skipped, guards };
}
