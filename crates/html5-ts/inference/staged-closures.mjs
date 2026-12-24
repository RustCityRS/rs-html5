import { K, ts } from './compiler.mjs';
import { closureClasses } from './closure-classes.mjs';

// A normal function expression keeps its own receiver when moved intact.
// Methods on the initial literal are converted to arrows by the renderer
// and therefore cannot use this exception.
function dynamicReceiver(n, fn) {
    const owner = ts.findAncestor(n, (scope) => scope === fn || (ts.isFunctionLike(scope) && !ts.isArrowFunction(scope)));
    return owner && ts.isFunctionExpression(owner);
}

function installedRead(n, fields) {
    const p = n.parent;
    if (!ts.isPropertyAccessExpression(p) || p.expression !== n || ts.isAssignmentTarget(p)) return false;
    const entry = fields.get(p.name.text);
    return entry && entry.end < n.pos && ts.isPropertyAssignment(entry) && ts.isLiteralExpression(entry.initializer);
}

// Only ordinary data descriptors have the same writable, enumerable and
// configurable attributes as a class instance field. Keep custom
// descriptors, accessors and side effects in their original factory.
function callableDescriptor(expr, checker, isSelf) {
    if (!ts.isCallExpression(expr) || expr.arguments.length !== 3 || !ts.isPropertyAccessExpression(expr.expression)) return;
    const { expression: target, name } = expr.expression;
    if (
        !ts.isIdentifier(target) ||
        target.text !== 'Object' ||
        name.text !== 'defineProperty' ||
        !checker.getSymbolAtLocation(target)?.declarations?.every((d) => d.getSourceFile().isDeclarationFile)
    )
        return;
    const [receiver, key, descriptor] = expr.arguments;
    if (!isSelf(receiver) || !ts.isStringLiteral(key) || !ts.isObjectLiteralExpression(descriptor) || descriptor.properties.length !== 4)
        return;
    const properties = new Map();
    for (const p of descriptor.properties) {
        if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name)) return;
        properties.set(p.name.text, p.initializer);
    }
    if (['enumerable', 'configurable', 'writable'].some((k) => properties.get(k)?.kind !== K.TrueKeyword)) return;
    const value = properties.get('value');
    if (!value || (!ts.isArrowFunction(value) && !ts.isFunctionExpression(value))) return;
    return { key: key.text, value };
}

// A callable exposed via a descriptor can have a more precise argument
// than a partial public interface. Let the class infer it from the actual
// assignment, checking the new signature at every original use.
function inferredMembers(checker, fields, members) {
    const result = new Set();
    for (const [key, entry] of fields) {
        const member = members.get(key);
        if (!ts.isFunctionTypeNode(member.type)) continue;
        const value = ts.isPropertyAccessExpression(entry) ? entry.parent.right : entry;
        if (!value) continue;
        const actual = checker.getTypeAtLocation(value);
        if (!actual.getCallSignatures().length || checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(member.type))) continue;
        result.add(key);
    }
    return result;
}

export function stagedClosures(sources, inspect, base) {
    return closureClasses(sources, inspect, base, true, { inferredMembers, dynamicReceiver, installedRead, callableDescriptor });
}
