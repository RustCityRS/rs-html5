import { K, ts } from './compiler.mjs';

// The exported constructor may be a const with a separate public signature.
// Follow the actual value, never the return type of a construct signature.
function implementation(target, checker) {
    const seen = new Set();
    for (;;) {
        target = ts.skipOuterExpressions(target);
        if (!ts.isIdentifier(target)) return;
        let symbol = checker.getSymbolAtLocation(target);
        if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        const decl = symbol?.valueDeclaration;
        if (!decl || seen.has(decl)) return;
        if (ts.isClassDeclaration(decl)) return decl;
        if (!ts.isVariableDeclaration(decl) || !(decl.parent.flags & ts.NodeFlags.Const) || !decl.initializer) return;
        seen.add(decl);
        target = decl.initializer;
    }
}

const owner = Symbol('owner');
const unknown = Symbol('unknown');

// constructors.mjs makes existing methods enumerable. Other static blocks
// could have installed a setter on the prototype before the first call.
function enumeratesMethods(block) {
    const [loop, extra] = block.statements;
    if (!loop || extra || !ts.isForOfStatement(loop) || !ts.isVariableDeclarationList(loop.initializer)) return false;
    const key = loop.initializer.declarations[0]?.name;
    if (!key || !ts.isIdentifier(key)) return false;
    const expected = `for(const ${key.text} of Object.getOwnPropertyNames(this.prototype)) {
        if (${key.text} !== 'constructor') Object.defineProperty(this.prototype, ${key.text}, { enumerable: true });
    }`;
    return loop.getText().replace(/\s/g, '').replaceAll('"', "'") === expected.replace(/\s/g, '');
}

// A known argument list may select one inert path through a constructor
// whose other overloads read the owner or run initialization callbacks.
export function passiveOwner(expression, ownerName, checker) {
    if (!ts.isNewExpression(expression) || !expression.arguments?.length) return false;
    const cls = implementation(expression.expression, checker);
    if (!cls || cls.heritageClauses?.some((h) => h.token === K.ExtendsKeyword) || ts.getDecorators(cls)?.length) return false;
    const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (!ctor || expression.arguments.length > ctor.parameters.length) return false;
    for (const m of cls.members) {
        if (ts.isAccessor(m) || ts.getDecorators(m)?.length || (m.name && ts.isComputedPropertyName(m.name))) return false;
        if (ts.isPropertyDeclaration(m) && (m.initializer || ts.isAutoAccessorPropertyDeclaration(m))) return false;
        if (ts.isClassStaticBlockDeclaration(m) && !enumeratesMethods(m.body)) return false;
    }

    const inputs = new Map();
    function value(node) {
        node = ts.skipOuterExpressions(node);
        if (ts.isIdentifier(node)) {
            const symbol = checker.getSymbolAtLocation(node);
            if (checker.isUndefinedSymbol(symbol)) return undefined;
            return inputs.has(symbol) ? inputs.get(symbol) : unknown;
        }
        if (node.kind === K.TrueKeyword || node.kind === K.FalseKeyword) return node.kind === K.TrueKeyword;
        if (node.kind === K.NullKeyword) return null;
        if (ts.isStringLiteral(node)) return node.text;
        if (ts.isNumericLiteral(node)) return Number(node.text);
        if (ts.isPrefixUnaryExpression(node) && node.operator === K.MinusToken && ts.isNumericLiteral(node.operand))
            return -Number(node.operand.text);
        if (!ts.isBinaryExpression(node)) return unknown;
        const left = value(node.left);
        if (left === unknown) return unknown;
        const op = node.operatorToken.kind;
        if (op === K.AmpersandAmpersandToken) return left && value(node.right);
        if (op === K.BarBarToken) return left || value(node.right);
        const right = value(node.right);
        if (right === unknown) return unknown;
        if (op === K.EqualsEqualsEqualsToken) return left === right;
        if (op === K.ExclamationEqualsEqualsToken) return left !== right;
        return unknown;
    }
    for (const [i, p] of ctor.parameters.entries()) {
        if (!ts.isIdentifier(p.name) || p.initializer || p.dotDotDotToken || p.modifiers) return false;
        const arg = expression.arguments[i];
        const input = arg && ts.skipOuterExpressions(arg);
        const actual = !input ? undefined : ts.isIdentifier(input) && input.text === ownerName ? owner : value(input);
        const symbol = checker.getSymbolAtLocation(p.name);
        if (!symbol || actual === unknown) return false;
        inputs.set(symbol, actual);
    }

    let stored = false;
    function passive(step) {
        if (ts.isBlock(step)) return step.statements.every(passive);
        if (ts.isIfStatement(step)) {
            const condition = value(step.expression);
            if (condition === unknown) return false;
            return condition ? passive(step.thenStatement) : !step.elseStatement || passive(step.elseStatement);
        }
        if (!ts.isExpressionStatement(step) || !ts.isBinaryExpression(step.expression)) return false;
        const { left, right, operatorToken } = step.expression;
        if (
            operatorToken.kind !== K.EqualsToken ||
            !ts.isPropertyAccessExpression(left) ||
            left.expression.kind !== K.ThisKeyword ||
            left.name.text === '__proto__'
        )
            return false;
        if (ts.isArrayLiteralExpression(right) && !right.elements.length) return true;
        const result = value(right);
        if (result === owner) stored = true;
        return result !== unknown;
    }
    return passive(ctor.body) && stored;
}
