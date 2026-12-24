import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// Later assignments to a const scratch record can be made through a
// separate one-key view on every use. Only the original record acquires
// the property, and it remains optional until the corresponding store.
function collect(file, checker) {
    const records = new Map();
    walk(file, (node) => {
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken) return;
        const cast = ts.skipParentheses(node.expression);
        if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
        const [query, literal, extra] = cast.type.types;
        if (extra || !ts.isTypeQueryNode(query) || !ts.isTypeLiteralNode(literal) || literal.members.length !== 1) return;
        const member = literal.members[0],
            key = node.name.text;
        if (
            !ts.isPropertySignature(member) ||
            !member.type ||
            member.questionToken ||
            !ts.isIdentifier(member.name) ||
            member.name.text !== key
        )
            return;
        const symbol = checker.getSymbolAtLocation(cast.expression),
            decl = symbol?.valueDeclaration;
        if (
            !decl ||
            !ts.isVariableDeclaration(decl) ||
            decl.getSourceFile() !== file ||
            !decl.type ||
            !ts.isTypeLiteralNode(decl.type) ||
            !decl.initializer ||
            !ts.isObjectLiteralExpression(decl.initializer) ||
            !ts.isIdentifier(decl.name) ||
            !(decl.parent.flags & ts.NodeFlags.Const) ||
            checker.getSymbolAtLocation(query.exprName) !== symbol ||
            checker.getTypeAtLocation(decl).getProperty(key)
        )
            return;
        if (!records.has(decl)) records.set(decl, new Map());
        const fields = records.get(decl);
        if (!fields.has(key)) fields.set(key, { views: [], writes: [], methods: new Set() });
        const field = fields.get(key);
        const parent = node.parent;
        const write = ts.isBinaryExpression(parent) && parent.left === node && parent.operatorToken.kind === K.EqualsToken;
        const use = ts.isPropertyAccessExpression(parent) && parent.expression === node ? parent.name.text : undefined;
        if (use) field.methods.add(use);
        if (write) field.writes.push(parent.right);
        else if (ts.isAssignmentTarget(node)) field.blocked = true;
        field.views.push({ node, type: member.type, write, use });
    });
    return records;
}

function uniqueReceiver(methods, index) {
    if (methods.size < 2) return;
    const entries = [...methods].map((name) => index.byMember.get(name));
    if (entries.some((set) => !set)) return;
    entries.sort((a, b) => a.size - b.size);
    const [owner, other] = [...entries[0]].filter(
        (candidate) => candidate.kind === 'instance' && entries.every((set) => set.has(candidate))
    );
    if (owner && !other) return owner;
}

function scalar(type) {
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
}

function annotatedView(field, checker, index, replacement, results) {
    const owner = uniqueReceiver(field.methods, index);
    if (!owner) return;
    for (const view of field.views) {
        const { node, type, use } = view;
        if (
            !use ||
            !ts.isTypeLiteralNode(type) ||
            /\/[*/]/.test(node.getText()) ||
            !checker.isTypeAssignableTo(owner.type, checker.getTypeFromTypeNode(type))
        )
            continue;
        const call = node.parent.parent;
        if (!ts.isCallExpression(call) || call.expression !== node.parent) continue;
        const [sig, overload] = checker.getTypeOfPropertyOfType(owner.type, use)?.getCallSignatures() ?? [];
        if (
            !sig ||
            overload ||
            sig.typeParameters ||
            call.arguments.length < sig.minArgumentCount ||
            call.arguments.length > sig.parameters.length
        )
            continue;
        view.receiver = replacement({ node: type, candidate: owner }, checker);
        if (view.receiver) results.set(call, sig.getReturnType());
    }
}

function source(expr, checker) {
    const value = ts.skipParentheses(expr);
    if (ts.isAsExpression(value) && checker.getTypeAtLocation(value.expression).flags & ts.TypeFlags.Unknown) return value.expression;
    return value;
}

function storedType(field, checker, index, results) {
    const values = new Set();
    let nullable = false,
        opaque = false;
    for (const expr of field.writes) {
        const n = source(expr, checker);
        if (ts.isAsExpression(n)) return;
        const type = results.get(n) ?? checker.getTypeAtLocation(n);
        if (type.flags & ts.TypeFlags.Unknown) {
            opaque = true;
            continue;
        }
        for (const t of type.isUnion() ? type.types : [type]) {
            if (t.flags & ts.TypeFlags.Undefined) continue;
            if (t.flags & ts.TypeFlags.Null) {
                nullable = true;
                continue;
            }
            const value = scalar(t) ?? index.byType.get(t);
            if (!value || (typeof value !== 'string' && value.kind !== 'instance')) return;
            values.add(value);
        }
    }
    if (values.size > 1) return;
    if (opaque) return field.views.some((v) => v.type.kind === K.UnknownKeyword) ? { value: 'unknown' } : undefined;
    if (values.size === 1) return { value: [...values][0], nullable };
}

// A lookup returning unknown can also yield undefined. In that case
// remove the redundant assertions at stores and null checks, and limit
// existing method assertions to the actual member on its unique owner.
export function lateRecords(program, files, replacement) {
    const checker = program.getTypeChecker();
    let index;
    const groups = [];
    for (const file of files) {
        if (!file.text.includes(' as typeof ') || file.fileName.includes('/host/')) continue;
        for (const [decl, fields] of collect(file, checker)) {
            const results = new Map();
            const edits = [],
                dependencies = [],
                members = [];
            index ??= identities(checker, files, true);
            for (const field of fields.values()) {
                if (field.blocked || !field.writes.length || field.methods.size < 2) continue;
                annotatedView(field, checker, index, replacement, results);
            }
            for (const [key, field] of fields) {
                if (field.blocked || !field.writes.length) continue;
                const stored = storedType(field, checker, index, results);
                if (!stored) continue;
                let kind = stored.value;
                const instance = typeof kind !== 'string';
                if (instance) {
                    const group = replacement({ node: decl.type, candidate: kind }, checker);
                    if (!group) continue;
                    dependencies.push(group.dependency);
                    kind = group.edits[0][2];
                }
                const before = edits.length;
                for (const { node, type, write, receiver } of field.views) {
                    if (/\/[*/]/.test(node.getText())) continue;
                    if (!instance && !write && type.kind !== K.UnknownKeyword && type.getText() !== kind) {
                        if (receiver && kind === 'unknown') {
                            dependencies.push(receiver.dependency);
                            edits.push([node.getStart(), node.end, '(' + decl.name.text + '.' + key + ' as ' + receiver.edits[0][2] + ')']);
                        }
                        continue;
                    }
                    edits.push([node.expression.getStart(), node.expression.end, decl.name.text]);
                    if (!write || kind !== 'unknown') continue;
                    const rhs = node.parent.right;
                    if (ts.isAsExpression(rhs) && !/\/[*/]/.test(rhs.getText()) && source(rhs, checker) === rhs.expression)
                        edits.push([rhs.expression.end, rhs.end, '']);
                }
                if (edits.length > before) members.push(key + '?: ' + kind + (stored.nullable ? ' | null' : ''));
            }
            if (!members.length) continue;
            const position = decl.type.members.end;
            const separator = decl.type.members.length && !/[;,]/.test(file.text[position - 1]) ? '; ' : '';
            edits.push([position, position, separator + members.join('; ') + ';']);
            groups.push({ file, edits, dependencies });
        }
    }
    return groups;
}
