import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

function elementType(d) {
    if (!d.type || !ts.isPrivateIdentifier(d.name)) return;
    const options = ts.isUnionTypeNode(d.type) ? d.type.types : [d.type];
    const [array, other] = options.filter(
        (t) => t.kind !== K.UndefinedKeyword && !(ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword)
    );
    if (!other && array && ts.isArrayTypeNode(array) && array.elementType.kind === K.UnknownKeyword) return array.elementType;
}

const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;

function receiver(ref) {
    let n = ref;
    while (ts.isParenthesizedExpression(n.parent) || ts.isNonNullExpression(n.parent)) n = n.parent;
    return n;
}

function empty(n, checker) {
    if (n.kind === K.NullKeyword || checker.getTypeAtLocation(n).flags & ts.TypeFlags.Undefined) return true;
    if (ts.isArrayLiteralExpression(n) && !n.elements.length) return true;
    if (!ts.isNewExpression(n) || !checker.isArrayType(checker.getTypeAtLocation(n)) || n.arguments?.length !== 1) return false;
    const symbol = checker.getSymbolAtLocation(n.expression);
    return (
        symbol?.name === 'Array' &&
        symbol.declarations?.every((d) => d.getSourceFile().isDeclarationFile) &&
        !!(checker.getTypeAtLocation(n.arguments[0]).flags & ts.TypeFlags.NumberLike) &&
        (!n.typeArguments || n.typeArguments[0].kind === K.UndefinedKeyword)
    );
}

// Sparse private arrays can be initialized empty and cleared slot by
// slot. The useful type comes from the class actually inserted. Keep
// holes visible to the checker and reject aliases or array mutations
// that bypass the observed element writes.
export function sparseStorage(program, files, replacement) {
    const checker = program.getTypeChecker();
    const result = [];
    let index;
    for (const file of files) {
        if (!file.text.includes('unknown[]') || file.fileName.includes('/host/')) continue;
        const fields = new Map();
        walk(file, (d) => {
            if (!ts.isPropertyDeclaration(d)) return;
            const node = elementType(d);
            if (!node || (d.initializer && !empty(d.initializer, checker))) return;
            fields.set(d, { node, values: new Set() });
        });
        if (!fields.size) continue;
        walk(file, (n) => {
            if (!ts.isPropertyAccessExpression(n) || !ts.isPrivateIdentifier(n.name)) return;
            const d = checker.getSymbolAtLocation(n.name)?.valueDeclaration;
            const slot = fields.get(d);
            if (!slot) return;
            const ref = receiver(n);
            const p = ref.parent;
            if (assignment(p) && p.left === ref && empty(p.right, checker)) return;
            if (ts.isPropertyAccessExpression(p) && p.name.text === 'length' && !ts.isAssignmentTarget(p)) return;
            if (ts.isBinaryExpression(p) && [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(p.operatorToken.kind))
                return;
            if (!ts.isElementAccessExpression(p) || p.expression !== ref) {
                fields.delete(d);
                return;
            }
            const store = receiver(p);
            const s = store.parent;
            if (!ts.isAssignmentTarget(store)) return;
            if (!assignment(s) || s.left !== store || ts.isAsExpression(ts.skipParentheses(s.right))) {
                fields.delete(d);
                return;
            }
            const value = checker.getTypeAtLocation(s.right);
            if (value.flags & ts.TypeFlags.Undefined) return;
            slot.values.add(value);
        });
        for (const { node, values } of fields.values()) {
            if (values.size !== 1) continue;
            const [value] = values;
            index ??= identities(checker, files, true);
            const candidate = index.byType.get(value);
            if (!candidate || candidate.kind !== 'instance') continue;
            const group = replacement({ node, candidate }, checker);
            if (!group) continue;
            group.edits[0][2] = '(' + group.edits[0][2] + ' | undefined)';
            result.push(group);
        }
    }
    return result;
}
