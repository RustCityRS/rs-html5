import { applyEdits, K, ts, walk } from './compiler.mjs';
import { lookupResult, lookupSignature, lookups, literalKey, importResult } from './lookup-results.mjs';

const raw = ts.skipOuterExpressions;
const replace = (n, text) => [n.getStart(), n.end, text];

// Keep the table's real key values as literals. One const assertion on the
// existing immutable descriptor table replaces all the per-key assertions.
function descriptor(field) {
    let table = field.parent;
    while (ts.isPropertyAssignment(table.parent) && ts.isObjectLiteralExpression(table.parent.parent)) table = table.parent.parent;
    const binding = table.parent;
    if (!ts.isVariableDeclaration(binding) || binding.type || !(binding.parent.flags & ts.NodeFlags.Const)) return;
    const edits = [];
    walk(table, (n) => {
        if (
            ts.isAsExpression(n) &&
            ts.isTypeReferenceNode(n.type) &&
            n.type.typeName.getText() === 'const' &&
            (ts.isNumericLiteral(n.expression) || ts.isStringLiteral(n.expression))
        )
            edits.push([n.expression.end, n.end, '']);
    });
    if (!edits.length) return;
    return { table, edits: [...edits, [table.end, table.end, ' as const']] };
}

function pending(target, checker, add, imports, allowed) {
    const { method, file } = target;
    const signatures = checker.getSymbolAtLocation(method.name)?.declarations?.filter((d) => ts.isMethodDeclaration(d) && !d.body);
    if (!signatures?.length) return;
    const fallback = signatures.at(-1);
    if (
        fallback.type?.kind !== K.UnknownKeyword ||
        fallback.parameters.length !== method.parameters.length ||
        !fallback.parameters.every((p, i) => p.type?.getText() === method.parameters[i].type.getText())
    )
        return;
    const index = method.parameters.indexOf(target.key);
    const existing = new Set();
    for (const other of signatures.slice(0, -1)) {
        const key = other.parameters[index]?.type;
        if (!key) return;
        const type = checker.getTypeFromTypeNode(key);
        if (!type.isNumberLiteral() && !type.isStringLiteral()) return;
        existing.add(String(type.value));
    }
    const entries = new Map();
    const lines = [];
    const tables = new Map();
    const comments = (ts.getLeadingCommentRanges(file.text, fallback.pos) ?? [])
        .map(({ pos, end }) => file.text.slice(pos, end) + '\n')
        .join('');
    for (const entry of target.entries) {
        if (existing.has(entry.id) || !allowed.has(entry.id)) continue;
        const row = lookupResult(entry.source, target, checker);
        if (!row) continue;
        const info = entry.field && descriptor(entry.field);
        if (entry.field && !info) continue;
        const name = importResult(row.definition, target, checker, imports(file));
        if (!name) continue;
        if (info) tables.set(info.table, info.edits);
        lines.push(lookupSignature(target, entry, row, name, checker) + '\n\n' + comments);
        entries.set(entry.id, {
            ...row,
            id: entry.id,
            type: checker.getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(row.definition.name))
        });
    }
    if (!lines.length) return;
    for (const [table, edits] of tables) for (const edit of edits) add(table.getSourceFile(), edit);
    add(file, [fallback.getStart(), fallback.getStart(), lines.join('')]);
    return { fallback, index, entries };
}

// The old result was unknown, so callers sometimes supplied their own
// signature. A broad real implementation must not take precedence over a
// narrower existing signature when that caller still needs it.
function receiver(cast, row, checker, add, reject) {
    if (!ts.isIntersectionTypeNode(cast.type)) return;
    const [query, shape, extra] = cast.type.types;
    if (
        extra ||
        !ts.isTypeQueryNode(query) ||
        !ts.isTypeLiteralNode(shape) ||
        shape.members.length !== 1 ||
        query.exprName.getText() !== cast.expression.getText()
    )
        return;
    const key = shape.members[0].name?.getText();
    if (!key) return;
    const [actual, more] = checker.getTypeOfPropertyOfType(row.type, key)?.getCallSignatures() ?? [];
    const [expected] = checker.getTypeOfPropertyOfType(checker.getTypeFromTypeNode(shape), key)?.getCallSignatures() ?? [];
    if (!actual || more || !expected || checker.isTypeAssignableTo(actual.getReturnType(), expected.getReturnType())) return;
    const overlap =
        checker.isTypeAssignableTo(expected.getReturnType(), actual.getReturnType()) ||
        checker.isTypeAssignableTo(actual.getReturnType().getNonNullableType(), expected.getReturnType());
    if (!overlap && !(actual.getReturnType().flags & ts.TypeFlags.Object && expected.getReturnType().flags & ts.TypeFlags.Object)) {
        reject(row.id);
        return;
    }
    add(cast.getSourceFile(), replace(cast.type, shape.getText() + (overlap ? '' : ' & ' + query.getText())));
}

function callers(file, info, checker, add, reject) {
    const { fallback, index, entries } = info;
    function resolve(n) {
        if (
            !ts.isCallExpression(n) ||
            !ts.isPropertyAccessExpression(n.expression) ||
            n.expression.name.text !== fallback.name.text ||
            checker.getResolvedSignature(n)?.declaration !== fallback
        )
            return;
        const key = n.arguments[index];
        if (key) return entries.get(literalKey(key, checker)?.id);
    }
    walk(file, (n) => {
        if (!ts.isAsExpression(n)) return;
        const expr = raw(n.expression);
        if (ts.isIdentifier(expr)) {
            const d = checker.getSymbolAtLocation(expr)?.valueDeclaration;
            if (!d || !ts.isVariableDeclaration(d) || !d.initializer || d.type || !(d.parent.flags & ts.NodeFlags.Const)) return;
            const row = resolve(raw(d.initializer));
            if (row) receiver(n, row, checker, add, reject);
        } else {
            const row = resolve(expr);
            if (row && ts.isTypeLiteralNode(n.type)) {
                const expected = checker.getTypeFromTypeNode(n.type);
                for (const property of expected.getProperties()) {
                    const real = checker.getTypeOfPropertyOfType(row.type, property.name)?.getCallSignatures()[0];
                    const requested = checker.getTypeOfPropertyOfType(expected, property.name)?.getCallSignatures()[0];
                    if (!real || !requested) continue;
                    if (
                        requested.minArgumentCount > real.parameters.length ||
                        requested.parameters.some((p, i) => {
                            if (!real.parameters[i]) return false;
                            const a = checker.getTypeOfSymbolAtLocation(real.parameters[i], n);
                            const b = checker.getTypeOfSymbolAtLocation(p, n);
                            return !checker.isTypeAssignableTo(a, b) && !checker.isTypeAssignableTo(b, a);
                        })
                    )
                        reject(row.id);
                }
            }
        }
    });
}

export function lookupCallers(sources, inspect, base) {
    const { program, files } = base;
    const keys = [...sources.keys()];
    const checker = program.getTypeChecker();
    const paths = new Map(files.map((file, i) => [file, keys[i]]));
    for (const target of lookups(files, checker, true)) {
        const blocked = new Set();
        const accepted = new Set();
        let best = base;
        function apply(allowed) {
            const edits = new Map(),
                dependencies = new Map();
            function add(file, edit) {
                if (!edits.has(file)) edits.set(file, []);
                edits.get(file).push(edit);
            }
            function imports(file) {
                if (!dependencies.has(file)) dependencies.set(file, new Map());
                return dependencies.get(file);
            }
            const info = pending(target, checker, add, imports, allowed);
            if (!info) return;
            for (const file of files)
                if (file.text.includes(target.method.name.text) && file.text.includes(' as '))
                    callers(file, info, checker, add, (id) => blocked.add(id));
            if ([...info.entries.keys()].some((k) => blocked.has(k)))
                return apply(new Set([...info.entries.keys()].filter((k) => !blocked.has(k))));
            for (const [file, names] of dependencies)
                for (const { name, path } of names.values()) add(file, [0, 0, 'import type { ' + name + " } from '" + path + "';\n"]);
            const before = new Map();
            for (const [file, changes] of edits) {
                before.set(file, sources.get(paths.get(file)));
                sources.set(paths.get(file), applyEdits(file.text, changes));
            }
            const result = inspect();
            if (!result.diagnostics.length) {
                for (const id of info.entries.keys()) accepted.add(id);
                best = result;
                return;
            }
            for (const [file, text] of before) sources.set(paths.get(file), text);
            const remaining = [...info.entries.keys()].filter((k) => !accepted.has(k));
            if (remaining.length < 2) return;
            const half = Math.floor(remaining.length / 2);
            apply(new Set([...accepted, ...remaining.slice(0, half)]));
            apply(new Set([...accepted, ...remaining.slice(half)]));
        }
        apply(new Set(target.entries.map((e) => e.id)));
        if (best !== base) return lookupCallers(sources, inspect, best);
    }
    return base;
}

export { lookupStorage } from './lookup-storage.mjs';
