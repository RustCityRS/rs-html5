import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

const raw = ts.skipOuterExpressions;
const F = ts.TypeFlags;
function element(type) {
    if (!type) return;
    const parts = ts.isUnionTypeNode(type) ? type.types : [type];
    const [a, other] = parts.filter(ts.isArrayTypeNode);
    if (!a || other || !ts.isTypeLiteralNode(a.elementType)) return;
    const shape = a.elementType;
    if (shape.members.length && shape.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type)) return shape;
}

function sameKeys(node, shape) {
    return (
        ts.isTypeLiteralNode(node) &&
        node.members.length === shape.members.length &&
        node.members.every((m) => ts.isPropertySignature(m) && shape.members.some((p) => p.name.text === m.name.text))
    );
}

// Use each property's producer, including the return type of calls on
// the source instance. A stored projection is not the instance itself.
function propertyType(values, checker, byType) {
    const kinds = new Set();
    let nullable = false,
        optional = false;
    for (const value of values) {
        const t = checker.getTypeAtLocation(raw(value));
        for (const part of t.isUnion() ? t.types : [t]) {
            if (part.flags & F.Null) nullable = true;
            else if (part.flags & F.Undefined) optional = true;
            else if (part.flags & F.StringLike) kinds.add('string');
            else if (part.flags & F.NumberLike) kinds.add('number');
            else if (part.flags & F.BooleanLike) kinds.add('boolean');
            else kinds.add(byType.get(part));
        }
    }
    const [kind] = kinds;
    if (kinds.size !== 1 || !kind || kind.kind === 'factory') return;
    return { kind, suffix: (nullable ? ' | null' : '') + (optional ? ' | undefined' : '') };
}

function refineRows(slot, checker, byType, replacement) {
    if (slot.invalid || !slot.items.length) return;
    const { shape, items, allocations, reads } = slot;
    const file = shape.getSourceFile();
    const edits = [],
        dependencies = [];
    const owners = new Set(items.map((item) => byType.get(checker.getTypeAtLocation(item))));
    const [owner] = owners;
    if (
        owners.size === 1 &&
        owner &&
        owner.kind !== 'factory' &&
        shape.members.every((m) => owner.members.has(m.name.text)) &&
        compatibleOrigins(shape, owner)
    ) {
        const group = replacement({ node: shape, candidate: owner }, checker);
        if (!group) return;
        edits.push(...group.edits);
        if (group.dependency) dependencies.push(group.dependency);
    } else {
        if (
            !items.every(
                (n) =>
                    ts.isObjectLiteralExpression(n) &&
                    n.properties.every((p) => ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p))
            )
        )
            return;
        for (const m of shape.members) {
            if (m.type.kind !== K.UnknownKeyword) continue;
            const writes = items.map((n) => n.properties.find((p) => p.name.text === m.name.text));
            if (writes.some((p) => !p)) continue;
            const type = propertyType(
                writes.map((p) => p.initializer ?? p.name),
                checker,
                byType
            );
            if (!type) continue;
            let text = type.kind;
            if (typeof text !== 'string') {
                const group = replacement({ node: m.type, candidate: text }, checker);
                if (!group) continue;
                text = group.edits[0][2];
                if (group.dependency) dependencies.push(group.dependency);
            }
            edits.push([m.type.getStart(), m.type.end, text + type.suffix]);
        }
    }
    if (!edits.length) return;
    // Keep a single source of truth. No alias, helper class or duplicate
    // shape is needed on a length-only array allocation or direct getter.
    for (const expr of allocations) {
        if (!expr.typeArguments?.length || !sameKeys(expr.typeArguments[0], shape)) continue;
        const end = expr.typeArguments.end + 1;
        if (file.text[end - 1] === '>' && !/\/[*\/]/.test(file.text.slice(expr.expression.end, end)))
            edits.push([expr.expression.end, end, '']);
    }
    for (const fn of reads) {
        if (!fn.type || !sameKeys(fn.type, shape) || /\/[*\/]/.test(fn.type.getFullText())) continue;
        const colon = file.text.lastIndexOf(':', fn.type.getStart());
        if (colon >= fn.parameters.end) edits.push([colon, fn.type.end, '']);
    }
    return { file, edits, dependencies };
}

export function storedRows(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('[]') || file.fileName.includes('/host/')) continue;
        const slots = new Map();
        const resolve = (n) => checker.getSymbolAtLocation(raw(n))?.valueDeclaration;
        function slot(d) {
            if (!d || d.getSourceFile() !== file || !(ts.isVariableDeclaration(d) || ts.isPropertyDeclaration(d))) return;
            if (!slots.has(d)) {
                const shape = element(d.type);
                const data = shape ? { shape, items: [], allocations: [], reads: [] } : undefined;
                slots.set(d, data);
                if (data && d.initializer) array(data, raw(d.initializer));
            }
            return slots.get(d);
        }
        function array(data, n) {
            if (n.kind === K.NullKeyword || checker.getTypeAtLocation(n).flags & F.Undefined) return;
            if (ts.isArrayLiteralExpression(n)) data.items.push(...n.elements.map((e) => raw(e)));
            else if (
                ts.isNewExpression(n) &&
                ts.isIdentifier(n.expression) &&
                n.expression.text === 'Array' &&
                checker.isArrayType(checker.getTypeAtLocation(n)) &&
                (!n.arguments?.length || (n.arguments.length === 1 && checker.getTypeAtLocation(n.arguments[0]).flags & F.NumberLike))
            )
                data.allocations.push(n);
            else data.invalid = true;
        }
        walk(file, (n) => {
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const lhs = raw(n.left);
                if (ts.isElementAccessExpression(lhs)) slot(resolve(lhs.expression))?.items.push(raw(n.right));
                else {
                    const data = slot(resolve(lhs));
                    if (data) array(data, raw(n.right));
                }
            } else if (
                ts.isCallExpression(n) &&
                ts.isPropertyAccessExpression(n.expression) &&
                ['push', 'unshift'].includes(n.expression.name.text)
            ) {
                slot(resolve(n.expression.expression))?.items.push(...n.arguments.map((e) => raw(e)));
            } else if (ts.isReturnStatement(n) && n.expression && ts.isElementAccessExpression(raw(n.expression))) {
                const fn = n.parent.parent;
                if (ts.isMethodDeclaration(fn) && fn.body?.statements.length === 1)
                    slot(resolve(raw(n.expression).expression))?.reads.push(fn);
            }
        });
        for (const data of slots.values()) {
            const group = data && refineRows(data, checker, byType, replacement);
            if (group) groups.push(group);
        }
    }
    return groups;
}
