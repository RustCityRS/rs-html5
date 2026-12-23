import { applyEdits, identifier, K, ts, walk } from './compiler.mjs';

function transparent(node) {
    return (
        ts.isParenthesizedExpression(node) ||
        ts.isAsExpression(node) ||
        ts.isTypeAssertionExpression(node) ||
        ts.isSatisfiesExpression(node) ||
        ts.isNonNullExpression(node)
    );
}

function unwrap(node) {
    while (transparent(node)) node = node.expression;
    return node;
}

function outer(node) {
    while (transparent(node.parent) && node.parent.expression === node) node = node.parent;
    return node;
}

function property(node) {
    if (ts.isPropertyAccessExpression(node)) return node.name.text;
    if (ts.isElementAccessExpression(node) && ts.isStringLiteralLike(node.argumentExpression)) return node.argumentExpression.text;
}

function destination(fn) {
    const value = outer(fn);
    const p = value.parent;
    if (ts.isVariableDeclaration(p) && p.initializer === value) return p.name;
    if (ts.isPropertyAssignment(p)) return p.name;
    if (ts.isBinaryExpression(p) && p.operatorToken.kind === K.EqualsToken && p.right === value) return unwrap(p.left);
}

// An arrow inside the callback still reads the callback's arguments and
// receiver. A nested ordinary function has its own bindings for both.
function needsReceiver(fn) {
    function visit(node) {
        if ((ts.isFunctionLike(node) && !ts.isArrowFunction(node)) || ts.isClassLike(node)) return false;
        if (node.kind === K.ThisKeyword || node.kind === K.SuperKeyword || ts.isMetaProperty(node)) return true;
        if (identifier(node) && (node.text === 'arguments' || node.text === 'eval')) return true;
        return ts.forEachChild(node, visit);
    }
    return fn.parameters.some((p) => p.name.getText() === 'this') || ts.forEachChild(fn, visit);
}

// Follow constructor and prototype uses across aliases. Generated modules
// share names for imports and their definitions. Short local names remain
// scoped to their file so a worker's constructors cannot affect a client.
function uses(files) {
    const sensitive = new Set();
    const aliases = new Map();
    const exposed = new Map();
    for (const file of files) {
        const names = new Map();
        for (const step of file.statements) {
            if (ts.isImportDeclaration(step)) {
                const list = step.importClause?.namedBindings;
                if (list && ts.isNamedImports(list)) {
                    for (const spec of list.elements) names.set(spec.name.text, (spec.propertyName ?? spec.name).text);
                }
            }
            if (ts.isExportDeclaration(step) && step.exportClause && ts.isNamedExports(step.exportClause)) {
                for (const spec of step.exportClause.elements) names.set((spec.propertyName ?? spec.name).text, spec.name.text);
            }
            if (ts.isVariableStatement(step) && step.modifiers?.some((m) => m.kind === K.ExportKeyword)) {
                for (const decl of step.declarationList.declarations) names.set(decl.name.text, decl.name.text);
            }
        }
        exposed.set(file, names);
    }
    function key(node) {
        if (!node) return;
        node = unwrap(node);
        if (ts.isPropertyAssignment(node.parent) && node.parent.name === node) return '.' + node.text;
        if (ts.isIdentifier(node)) {
            const file = node.getSourceFile();
            return exposed.get(file).get(node.text) ?? file.fileName + ':' + node.text;
        }
        const name = property(node);
        if (name) return '.' + name;
        if (ts.isFunctionExpression(node)) return node;
    }
    function alias(target, value) {
        const left = key(target);
        const right = key(value);
        if (!left || !right || left === right) return;
        if (!aliases.has(left)) aliases.set(left, new Set());
        aliases.get(left).add(right);
    }
    for (const file of files) {
        walk(file, (node) => {
            if (ts.isVariableDeclaration(node) && node.initializer) alias(node.name, node.initializer);
            if (ts.isPropertyAssignment(node)) alias(node.name, node.initializer);
            if (ts.isBinaryExpression(node)) {
                if (node.operatorToken.kind === K.EqualsToken) alias(node.left, node.right);
                if (node.operatorToken.kind === K.InstanceOfKeyword) sensitive.add(key(node.right));
            }
            if (ts.isNewExpression(node)) sensitive.add(key(node.expression));
            // The runtime also accepts ordinary constructor functions as
            // arguments. It reads the base prototype and applies the base to
            // an existing receiver, neither of which appears as a new call.
            if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
                const target = node.expression.expression;
                if (unwrap(target).getText() === 'globalThis' && target.getText().includes('RuntimeHelpers')) {
                    for (const arg of node.arguments) sensitive.add(key(arg));
                }
            }
            const member = property(node);
            if (member === 'prototype' || member === 'caller' || member === 'arguments') sensitive.add(key(node.expression));
            if (
                ts.isCallExpression(node) &&
                node.arguments.length &&
                ['construct', 'getOwnPropertyDescriptor', 'getOwnPropertyNames', 'ownKeys'].includes(property(node.expression))
            ) {
                sensitive.add(key(node.arguments[0]));
            }
        });
    }
    for (const id of sensitive) for (const value of aliases.get(id) ?? []) sensitive.add(value);
    return (fn) => sensitive.has(fn);
}

function constructedType(fn) {
    for (let p = fn.parent; transparent(p); p = p.parent) {
        if (p.type && (/\bnew\s*[(<]/.test(p.type.getText()) || /\w+Constructor\b/.test(p.type.getText()))) return true;
    }
    return false;
}

function arrow(fn, token, edits) {
    const close = fn.type ?? fn.getChildren().find((n) => n.kind === K.CloseParenToken);
    if (!close) return;
    // Assertions after a block and member accesses bind differently to arrows.
    const parent = fn.parent;
    const wrap =
        !ts.isParenthesizedExpression(parent) &&
        (transparent(parent) ||
            ts.isPropertyAccessExpression(parent) ||
            ts.isElementAccessExpression(parent) ||
            ts.isPrefixUnaryExpression(parent) ||
            ts.isConditionalExpression(parent));
    edits.push([token.getStart(), token.end, wrap ? '(' : ''], [close.end, close.end, ' =>']);
    if (wrap) edits.push([fn.end, fn.end, ')']);
}

function ordinary(fn, token, dest, edits) {
    const value = outer(fn);
    const owner = value.parent;
    const binding = dest && (ts.isIdentifier(dest) ? dest.text : property(dest));
    const receiver = fn.parameters[0];
    const type =
        receiver?.name.getText() === 'this' && receiver.type && ts.isTypeReferenceNode(receiver.type)
            ? receiver.type.typeName.getText()
            : undefined;
    const names = [];
    if (binding && binding.length > 1) names.push(binding);
    if (type) names.push('initialize' + type);
    if (binding) names.push(binding);
    if (ts.isNewExpression(owner) && unwrap(owner.expression).getText() === 'FastPool') {
        names.push(['create', 'release', 'reset'][owner.arguments.indexOf(value)]);
    }
    if (binding) names.push('on' + binding[0].toUpperCase() + binding.slice(1));
    const used = new Set();
    walk(fn, (n) => {
        if (identifier(n)) used.add(n.text);
    });
    const name = names.find(
        (n) =>
            n &&
            ts.isIdentifierText(n, ts.ScriptTarget.Latest) &&
            !used.has(n) &&
            !['arguments', 'eval'].includes(n) &&
            !(ts.stringToToken(n) <= K.LastFutureReservedWord)
    );
    if (name) edits.push([token.end, token.end, ' ' + name]);
}

// The old loop idiom immediately calls a one-argument closure to capture a
// record for asynchronous callbacks. Keep a fresh lexical binding on each
// pass and extend the type of that same record without copying the object.
function captureBlock(statement, edits) {
    const call = statement.expression;
    if (!ts.isCallExpression(call) || call.questionDotToken || call.typeArguments || call.arguments.length !== 1) return;
    const [argument] = call.arguments;
    const cast = ts.skipParentheses(call.expression);
    if (!ts.isIdentifier(argument) || !ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
    const fn = ts.skipParentheses(cast.expression);
    if (!ts.isArrowFunction(fn) || fn.modifiers || fn.typeParameters || fn.parameters.length !== 1 || !ts.isBlock(fn.body)) return;
    const [parameter] = fn.parameters;
    if (
        !ts.isIdentifier(parameter.name) ||
        parameter.name.text === argument.text ||
        !parameter.type ||
        parameter.initializer ||
        parameter.dotDotDotToken ||
        parameter.questionToken
    )
        return;
    const [step, extra] = fn.body.statements;
    if (extra || !step || !ts.isExpressionStatement(step) || !ts.isCallExpression(step.expression)) return;
    const signatures = cast.type.types.map((type) => (ts.isParenthesizedTypeNode(type) ? type.type : type));
    if (
        signatures.length !== 2 ||
        !signatures.every((type) => ts.isFunctionTypeNode(type) && type.type.kind === K.VoidKeyword && type.parameters.length === 1)
    )
        return;
    const [original, inferred] = signatures.map((type) => type.parameters[0].type);
    if (
        original?.getText() !== parameter.type.getText() ||
        !inferred ||
        !ts.isTypeQueryNode(inferred) ||
        inferred.exprName.getText() !== argument.text
    )
        return;
    let unsafe = false;
    walk(step, (node) => {
        if (identifier(node) && (node.text === 'eval' || (node.text === parameter.name.text && ts.isAssignmentTarget(outer(node)))))
            unsafe = true;
    });
    if (unsafe) return;
    const value = argument.getText();
    const alias = 'const ' + parameter.name.getText() + ' = ' + value + ' as typeof ' + value + ' & (' + parameter.type.getText() + ');';
    // Leave the call and all its nested callbacks available for other edits.
    edits.push([statement.getStart(), fn.body.getStart() + 1, '{\n' + alias + '\n'], [fn.body.end - 1, statement.end, '}']);
}

export function convertCallbacks(sources) {
    const files = [];
    for (const [path, source] of sources) {
        files.push(ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true));
    }
    const requiresConstructor = uses(files);
    for (const file of files) {
        if (!file.text.includes('function') && !file.text.includes('=>')) continue;
        const edits = [];
        walk(file, (fn) => {
            if (ts.isExpressionStatement(fn)) captureBlock(fn, edits);
            if (!ts.isFunctionExpression(fn) || fn.name || fn.modifiers || fn.asteriskToken) return;
            const value = outer(fn);
            const parent = value.parent;
            if (ts.isCallExpression(parent) && parent.expression === value) return;
            const dest = destination(fn);
            const token = fn.getFirstToken();
            const preserve = requiresConstructor(fn) || constructedType(fn);
            if (!preserve && ts.isPropertyAssignment(fn.parent) && ts.isIdentifier(fn.parent.name) && fn.parent.name.text !== '__proto__') {
                const name = fn.parent.name;
                if (/^\s*:\s*$/.test(file.text.slice(name.end, token.getStart()))) {
                    edits.push([name.end, token.end, '']);
                    return;
                }
            }
            if (preserve || needsReceiver(fn)) ordinary(fn, token, dest, edits);
            else arrow(fn, token, edits);
        });
        if (edits.length) sources.set(file.fileName, applyEdits(file.text, edits));
    }
}
