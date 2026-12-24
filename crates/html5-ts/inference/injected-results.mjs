import { K, ts, walk, parameters } from './compiler.mjs';
import { identities } from './identities.mjs';

const opaque = (type) => type && ts.isFunctionTypeNode(type) && type.type.kind === K.UnknownKeyword && !type.typeParameters;
const raw = ts.skipOuterExpressions;

// Follow the actual function in the options record, not an asserted
// parameter list on the call to the installation method.
function supplied(checker, index, arg, key) {
    if (
        !arg ||
        !ts.isObjectLiteralExpression(arg) ||
        arg.properties.some((p) => ts.isSpreadAssignment(p) || !p.name || ts.isComputedPropertyName(p.name))
    )
        return;
    const member = arg.properties.find((p) => p.name.text === key);
    if (!member || !(ts.isPropertyAssignment(member) || ts.isShorthandPropertyAssignment(member))) return;
    const value = raw(member.initializer ?? member.name);
    const [signature, extra] = checker.getTypeAtLocation(value).getCallSignatures();
    if (!signature || extra || signature.typeParameters) return;
    return index.byType.get(signature.getReturnType());
}

function registration(checker, write) {
    const assertion = ts.skipParentheses(write.right);
    if (!ts.isAsExpression(assertion) || !opaque(assertion.type)) return;
    const access = ts.skipParentheses(assertion.expression);
    if (!ts.isPropertyAccessExpression(access) || !ts.isIdentifier(access.expression) || access.questionDotToken) return;
    const param = checker.getSymbolAtLocation(access.expression)?.valueDeclaration;
    if (!param || !ts.isParameter(param) || param.initializer || param.dotDotDotToken) return;
    const owner = param.parent;
    if (!ts.isMethodDeclaration(owner) || owner.typeParameters || !ts.isIdentifier(owner.name)) return;
    return { owner, position: parameters(owner).indexOf(param), field: access.name.text };
}

function bindings(checker, file) {
    const slots = new Map();
    for (const stmt of file.statements) {
        if (!ts.isVariableStatement(stmt) || stmt.modifiers) continue;
        for (const d of stmt.declarationList.declarations) {
            if (!d.initializer && opaque(d.type) && ts.isIdentifier(d.name)) slots.set(d, { wrappers: [], inputs: new Set() });
        }
    }
    if (!slots.size) return [];
    walk(file, (node) => {
        if (ts.isBinaryExpression(node) && ts.isIdentifier(raw(node.left)) && ts.isAssignmentOperator(node.operatorToken.kind)) {
            const slot = slots.get(checker.getSymbolAtLocation(raw(node.left))?.valueDeclaration);
            if (!slot) return;
            if (slot.registration || node.operatorToken.kind !== K.EqualsToken) slot.invalid = true;
            else {
                slot.registration = registration(checker, node);
                if (!slot.registration) slot.invalid = true;
            }
        }
        if (
            !ts.isReturnStatement(node) ||
            !node.expression ||
            !ts.isCallExpression(node.expression) ||
            !ts.isIdentifier(node.expression.expression)
        )
            return;
        const slot = slots.get(checker.getSymbolAtLocation(node.expression.expression)?.valueDeclaration);
        if (!slot) return;
        const fn = ts.findAncestor(node, ts.isFunctionLike);
        if (
            !fn ||
            !ts.isMethodDeclaration(fn) ||
            fn.type?.kind !== K.UnknownKeyword ||
            fn.body !== node.parent ||
            fn.body.statements.at(-1) !== node ||
            fn.asteriskToken ||
            fn.modifiers?.some((m) => m.kind === K.AsyncKeyword)
        )
            return;
        let other = false;
        walk(fn.body, (n) => {
            if (ts.isReturnStatement(n) && n !== node && ts.findAncestor(n, ts.isFunctionLike) === fn) other = true;
        });
        if (!other) slot.wrappers.push(fn);
    });
    return [...slots.values()].filter((s) => s.registration && !s.invalid && s.wrappers.length);
}

// Keep the evidence separate from the source annotations. A different
// user of this binding may still rely on an incompatible local contract.
export function injectedReturnTypes(program, files, index) {
    const checker = program.getTypeChecker();
    const results = new Map();
    const slots = files.flatMap((file) => bindings(checker, file));
    if (!slots.length) return results;
    index ??= identities(checker, files);
    const owners = new Set(slots.map((s) => s.registration.owner.name.text));
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isCallExpression(n)) return;
            const target = raw(n.expression);
            // A detached installer can have any local alias.
            if (!ts.isIdentifier(target) && !(ts.isPropertyAccessExpression(target) && owners.has(target.name.text))) return;
            const [signature, extra] = checker.getTypeAtLocation(target).getCallSignatures();
            if (!signature || extra) return;
            for (const slot of slots) {
                const { owner, position, field } = slot.registration;
                if (signature.declaration === owner) slot.inputs.add(supplied(checker, index, n.arguments[position], field));
            }
        });
    for (const { inputs, wrappers } of slots) {
        if (inputs.size !== 1 || inputs.has(undefined)) continue;
        const [candidate] = inputs;
        for (const method of wrappers) results.set(method, candidate);
    }
    return results;
}
