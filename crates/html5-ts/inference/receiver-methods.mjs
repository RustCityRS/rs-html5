import { K, ts, walk, parameters } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
function fieldOf(node, checker) {
    const target = raw(node);
    if (!ts.isPropertyAccessExpression(target) || target.expression.kind !== K.ThisKeyword) return;
    const field = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
    if (field && ts.isPropertyDeclaration(field) && field.type) return field;
}

function nullableArray(node) {
    if (!node || !ts.isUnionTypeNode(node) || node.types.length !== 2) return;
    const array = node.types.find(ts.isArrayTypeNode);
    if (array && node.types.some((t) => ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword)) return array;
}

// A setter can be used to clear an optional field. Use the backing field's
// complete contract only for the direct one-argument store.
function setter(method, param, checker) {
    const [stmt, extra] = method.body.statements;
    if (extra || !stmt || !ts.isExpressionStatement(stmt) || parameters(method).length !== 1) return;
    const expr = stmt.expression;
    if (
        !ts.isBinaryExpression(expr) ||
        expr.operatorToken.kind !== K.EqualsToken ||
        !ts.isIdentifier(expr.right) ||
        checker.getSymbolAtLocation(expr.right)?.valueDeclaration !== param
    )
        return;
    const field = fieldOf(expr.left, checker);
    if (!field || field.parent !== method.parent) return;
    const type = checker.getTypeAtLocation(field);
    const original = checker.getTypeAtLocation(param);
    const present = type.getNonNullableType();
    if (
        !(type.flags & ts.TypeFlags.Union) ||
        !type.types.some((t) => t.flags & ts.TypeFlags.Null) ||
        !checker.isTypeAssignableTo(original, present) ||
        !checker.isTypeAssignableTo(present, original)
    )
        return;
    return [param.type.getStart(), param.type.end, field.type.getText()];
}

// A structural refinement can erroneously make an array's elements
// non-null. Keep the actual element type. Only remove outer nullability
// when all inputs to its constructor and mutators are known to be present.
function arrayInputs(field, checker, edits, required) {
    const array = nullableArray(field.type);
    if (!array || field.initializer || field.questionToken) return false;
    const inputs = [];
    let conflict = false;
    walk(field.parent, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || fieldOf(n.left, checker) !== field) return;
        const value = raw(n.right);
        const decl = ts.isIdentifier(value) && checker.getSymbolAtLocation(value)?.valueDeclaration;
        if (decl && ts.isParameter(decl) && nullableArray(decl.type) && decl.parent.parent === field.parent) {
            if (decl.questionToken || decl.initializer || decl.dotDotDotToken) conflict = true;
            inputs.push(decl);
        } else {
            const type = checker.getTypeAtLocation(value);
            if (type !== type.getNonNullableType() || !checker.isArrayType(type)) conflict = true;
        }
    });
    if (conflict || !inputs.some((p) => ts.isConstructorDeclaration(p.parent))) return false;
    edits.set(field.type, array.getText());
    for (const input of inputs) {
        required.add(input);
        edits.set(input.type, nullableArray(input.type).getText());
    }
    return true;
}

function refinement(checker, param, actual) {
    const [base, shape, extra] = param.type.types;
    if (extra || !ts.isTypeReferenceNode(base) || !ts.isTypeLiteralNode(shape) || !shape.members.length) return;
    const type = checker.getTypeFromTypeNode(base);
    if (!checker.isTypeAssignableTo(actual, type) || !type.isClass()) return;
    const edits = new Map([[param.type, base.getText()]]);
    const required = new Set();
    for (const property of shape.members) {
        if (!ts.isPropertySignature(property) || !ts.isIdentifier(property.name)) return;
        const field = type.getProperty(property.name.text)?.valueDeclaration;
        if (!field || !ts.isPropertyDeclaration(field) || field.getSourceFile() !== param.getSourceFile()) return;
        const original = checker.getTypeAtLocation(field);
        if (original !== original.getNonNullableType() && !arrayInputs(field, checker, edits, required)) return;
    }
    return { edits, required };
}

export function receiverMethods(program, files) {
    const checker = program.getTypeChecker();
    const changes = [],
        groups = new Map(),
        methods = new Set();
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
            const receiver = ts.skipParentheses(n.expression.expression);
            if (!ts.isAsExpression(receiver)) return;
            const type = checker.getTypeAtLocation(raw(receiver)).getNonNullableType();
            const fn = type.getProperty(n.expression.name.text)?.valueDeclaration;
            if (!fn || !ts.isMethodDeclaration(fn) || !fn.body || !files.includes(fn.getSourceFile())) return;
            const params = parameters(fn);
            for (const [i, arg] of n.arguments.entries()) {
                const param = params[i];
                if (!param?.type || groups.has(param)) continue;
                const actual = checker.getTypeAtLocation(raw(arg));
                if (checker.isTypeAssignableTo(actual, checker.getTypeAtLocation(param))) continue;
                if (arg.kind === K.NullKeyword) {
                    const edit = setter(fn, param, checker);
                    if (edit) {
                        groups.set(param, null);
                        changes.push({ file: fn.getSourceFile(), edits: [edit] });
                    }
                } else if (ts.isIntersectionTypeNode(param.type)) {
                    const group = refinement(checker, param, actual);
                    if (!group) continue;
                    groups.set(param, group);
                    for (const p of group.required) methods.add(p.parent);
                }
            }
        });
    }
    const seen = new Set(),
        invalid = new Set();
    if (methods.size)
        for (const file of files)
            walk(file, (n) => {
                if (!ts.isCallExpression(n) && !ts.isNewExpression(n)) return;
                const fn = checker.getResolvedSignature(n)?.declaration;
                if (!methods.has(fn)) return;
                for (const [i, p] of parameters(fn).entries()) {
                    const arg = n.arguments?.[i];
                    const t = arg && checker.getTypeAtLocation(raw(arg));
                    if (!t || t !== t.getNonNullableType() || !checker.isArrayType(t)) invalid.add(p);
                    seen.add(p);
                }
            });
    const used = new Set();
    for (const [param, group] of groups) {
        // A clearing call behind a receiver assertion resolves against the
        // assertion, so also exclude parameters being widened above.
        if (!group || [...group.required].some((p) => groups.has(p) || !seen.has(p) || invalid.has(p))) continue;
        const edits = [];
        for (const [node, text] of group.edits)
            if (!used.has(node)) {
                used.add(node);
                edits.push([node.getStart(), node.end, text]);
            }
        changes.push({ file: param.getSourceFile(), edits });
    }
    return changes;
}
