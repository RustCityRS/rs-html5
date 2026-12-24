import { K, ts, walk } from './compiler.mjs';

function scalar(type) {
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
}

// Use only actual primitive records, not an assertion on the value being
// stored, or a subset of the properties read by one of its consumers.
function record(checker, value) {
    const type = checker.getTypeAtLocation(value);
    if (!(type.objectFlags & ts.ObjectFlags.Anonymous) || type.getCallSignatures().length || checker.getIndexInfosOfType(type).length)
        return;
    const fields = new Map();
    for (const property of type.getProperties()) {
        const name = property.name;
        const kind = scalar(checker.getTypeOfSymbolAtLocation(property, value));
        if (!kind || !ts.isIdentifierText(name, ts.ScriptTarget.Latest) || property.flags & ts.SymbolFlags.Optional) return;
        fields.set(name, kind);
    }
    if (fields.size) return fields;
}

function comparator(checker, sort) {
    if (sort.arguments.length !== 1) return;
    const arg = sort.arguments[0];
    if (ts.isArrowFunction(arg) || ts.isFunctionExpression(arg)) return arg;
    const decl = ts.isIdentifier(arg) && checker.getSymbolAtLocation(arg)?.valueDeclaration;
    if (!decl) return;
    if (ts.isFunctionDeclaration(decl)) return decl;
    if (
        ts.isVariableDeclaration(decl) &&
        decl.parent.flags & ts.NodeFlags.Const &&
        decl.initializer &&
        ts.isArrowFunction(decl.initializer)
    )
        return decl.initializer;
}

function editsFor(checker, file, sort, target, fn, element) {
    const edits = [];
    const locals = new Set();
    let fields,
        conflict = false;
    function add(input) {
        const value = ts.skipOuterExpressions(input);
        const next = record(checker, value);
        if (!next || (fields && (fields.size !== next.size || [...fields].some(([key, kind]) => next.get(key) !== kind)))) {
            conflict = true;
            return;
        }
        fields = next;
        if (ts.isIdentifier(value)) {
            locals.add(checker.getSymbolAtLocation(value));
            if (input !== value) edits.push([input.getStart(), input.end, value.text]);
        }
    }
    const same = (n) => ts.isIdentifier(n) && checker.getSymbolAtLocation(n) === target;
    walk(file, (n) => {
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
            const left = ts.skipOuterExpressions(n.left);
            if (ts.isElementAccessExpression(left) && same(ts.skipOuterExpressions(left.expression))) add(n.right);
            if (same(left) && !(ts.isArrayLiteralExpression(n.right) && !n.right.elements.length)) conflict = true;
        }
        if (!ts.isCallExpression(n)) return;
        const access = ts.skipOuterExpressions(n.expression);
        if (!ts.isPropertyAccessExpression(access) || !same(ts.skipOuterExpressions(access.expression))) return;
        const name = access.name.text;
        if (name === 'push' || name === 'unshift') n.arguments.forEach(add);
        else if (name === 'splice') n.arguments.slice(2).forEach(add);
        else if (name === 'fill' && n.arguments.length) add(n.arguments[0]);
    });
    if (!fields || conflict) return;
    const existing = new Set();
    for (const property of element.members) {
        if (!ts.isPropertySignature(property) || !ts.isIdentifier(property.name) || !property.type || !fields.has(property.name.text))
            return;
        existing.add(property.name.text);
        if (property.type.kind === K.UnknownKeyword)
            edits.push([property.type.getStart(), property.type.end, fields.get(property.name.text)]);
    }
    // Retain the original mapping comments and extend the storage type
    // with the other fields on the row that is actually inserted.
    const missing = [...fields].filter(([name]) => !existing.has(name)).map(([name, kind]) => name + ': ' + kind);
    if (missing.length) {
        const last = element.members.at(-1);
        const at = last?.end ?? element.getStart() + 1;
        const separator = last && !/[;,]$/.test(last.getText()) ? '; ' : ' ';
        edits.push([at, at, separator + missing.join('; ')]);
    }
    for (const param of fn.parameters) {
        if (!param.type || !ts.isTypeLiteralNode(param.type)) return;
        for (const property of param.type.members) {
            if (!ts.isPropertySignature(property) || !ts.isIdentifier(property.name) || !property.type) return;
            const kind = fields.get(property.name.text);
            if (!kind) return;
            if (kind !== property.type.getText()) edits.push([property.type.getStart(), property.type.end, kind]);
        }
    }
    walk(file, (n) => {
        if (!ts.isAsExpression(n) || !ts.isIdentifier(n.expression) || !locals.has(checker.getSymbolAtLocation(n.expression))) return;
        const use = ts.isParenthesizedExpression(n.parent) ? n.parent : n;
        if (!ts.isPropertyAccessExpression(use.parent) || use.parent.expression !== use) return;
        const actual = checker.getTypeAtLocation(n.expression);
        if (!/\/[*\/]/.test(use.getText()) && checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(n.type)))
            edits.push([use.getStart(), use.end, n.expression.text]);
    });
    const method = ts.skipOuterExpressions(sort.expression);
    edits.push([sort.expression.getStart(), sort.expression.end, method.getText()]);
    return edits;
}

export function rowConsumers(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('.sort')) continue;
        const covered = new Set();
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || !ts.isAsExpression(ts.skipParentheses(n.expression))) return;
            const method = ts.skipOuterExpressions(n.expression);
            if (!ts.isPropertyAccessExpression(method) || method.name.text !== 'sort' || !ts.isIdentifier(method.expression)) return;
            const target = checker.getSymbolAtLocation(method.expression);
            const decl = target?.valueDeclaration;
            if (
                !decl ||
                !ts.isVariableDeclaration(decl) ||
                decl.getSourceFile() !== file ||
                !decl.type ||
                !ts.isArrayTypeNode(decl.type) ||
                !ts.isTypeLiteralNode(decl.type.elementType) ||
                !decl.initializer ||
                !ts.isArrayLiteralExpression(decl.initializer) ||
                decl.initializer.elements.length
            )
                return;
            const fn = comparator(checker, n);
            if (!fn || fn.getSourceFile() !== file || fn.parameters.length !== 2) return;
            const edits = editsFor(checker, file, n, target, fn, decl.type.elementType);
            if (!edits || edits.some(([start]) => covered.has(start))) return;
            for (const [start] of edits) covered.add(start);
            groups.push({ file, edits });
        });
    }
    return groups;
}
