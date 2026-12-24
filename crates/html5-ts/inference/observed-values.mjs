import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

// A lifted getter may still have an opaque return annotation even though its
// body now returns fully typed instances. Collect every exit, excluding nested
// functions. Let the checker handle fallthrough and any extra instance members.
export function resultOwners(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const changes = [];
    for (const file of files)
        walk(file, (fn) => {
            if (
                !ts.isMethodDeclaration(fn) ||
                !fn.body ||
                fn.asteriskToken ||
                fn.type?.kind !== K.UnknownKeyword ||
                ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Async
            )
                return;
            const results = new Set();
            function visit(n) {
                if (ts.isFunctionLike(n) || ts.isClassLike(n)) return;
                if (!ts.isReturnStatement(n)) return ts.forEachChild(n, visit);
                const type = n.expression ? checker.getTypeAtLocation(n.expression) : checker.getUndefinedType();
                for (const part of type.isUnion() ? type.types : [type]) results.add(part);
            }
            visit(fn.body);
            const owners = new Set();
            let nullable = false,
                optional = false,
                extended = false;
            for (const part of results) {
                if (part.flags & ts.TypeFlags.Null) nullable = true;
                else if (part.flags & ts.TypeFlags.Undefined) optional = true;
                else if (part.isIntersection()) {
                    const known = part.types.map((t) => index.byType.get(t)).filter(Boolean);
                    if (known.length !== 1) return;
                    owners.add(known[0]);
                    extended = true;
                } else owners.add(index.byType.get(part));
            }
            const [candidate] = owners;
            if (!candidate || owners.size !== 1 || candidate.kind === 'factory') return;
            if (extended) {
                // Avoid discarding extra methods provided by a factory. TypeScript
                // can preserve the exact inferred intersection for the caller.
                const colon = fn.getChildren().find((n) => n.kind === K.ColonToken);
                if (colon && !/\/[*\/]/.test(file.text.slice(colon.pos, fn.type.end)))
                    changes.push({ file, edits: [[colon.getStart(), fn.type.end, '']] });
                return;
            }
            const edit = replacement({ node: fn.type, candidate }, checker);
            if (!edit) return;
            if (nullable) edit.edits[0][2] += ' | null';
            if (optional) edit.edits[0][2] += ' | undefined';
            changes.push(edit);
        });
    return changes;
}

// A local often holds a property or a return value from an inline contract.
// Follow the binding to the exact declaration, never other objects with the
// same spelling. Only use explicit, single-assignment aliases as evidence.
function source(checker, value, file) {
    value = ts.skipParentheses(value);
    if (ts.isNonNullExpression(value)) value = ts.skipParentheses(value.expression);
    let decl;
    if (ts.isCallExpression(value)) {
        decl = checker.getResolvedSignature(value)?.declaration;
        if (!decl || !ts.isFunctionTypeNode(decl) || decl.typeParameters) return;
    } else if (ts.isPropertyAccessExpression(value) || ts.isIdentifier(value)) {
        const symbol = checker.getSymbolAtLocation(ts.isIdentifier(value) ? value : value.name);
        if (symbol?.declarations?.length !== 1) return;
        decl = symbol.valueDeclaration;
    } else return;
    if (!decl || decl.getSourceFile() !== file) return;
    if (decl.type) {
        if (
            ts.isParameter(decl) ||
            ts.isPropertyDeclaration(decl) ||
            ts.isPropertySignature(decl) ||
            ts.isFunctionTypeNode(decl) ||
            ts.isVariableDeclaration(decl)
        )
            return decl.type;
        return;
    }
    if (ts.isVariableDeclaration(decl) && decl.initializer && decl.parent.flags & ts.NodeFlags.Const && decl.initializer.end < value.pos)
        return source(checker, decl.initializer, file);
}

// Gather partial assertions by symbol. An unrelated object accessed in a
// different scope cannot contribute members or select an implementation.
export function observedValues(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const changes = [];
    for (const file of files) {
        const uses = new Map();
        walk(file, (n) => {
            if (!ts.isAsExpression(n)) return;
            const parts = ts.isIntersectionTypeNode(n.type) ? n.type.types : [n.type];
            const records = parts.filter(ts.isTypeLiteralNode);
            if (!records.length) return;
            const target = source(checker, n.expression, file);
            if (!target || (target.kind !== K.UnknownKeyword && !ts.isTypeLiteralNode(target))) return;
            if (!uses.has(target)) uses.set(target, []);
            uses.get(target).push(...records);
        });
        for (const [node, records] of uses) {
            if (ts.isTypeLiteralNode(node)) records.push(node);
            const members = records.flatMap((record) => [...record.members]);
            if (members.some((m) => !m.name || !ts.isIdentifier(m.name) || m.questionToken)) continue;
            const keys = new Set(members.map((m) => m.name.text));
            if (keys.size < 2 || !members.some((m) => ts.isMethodSignature(m) || (m.type && ts.isFunctionTypeNode(m.type)))) continue;
            const options = index.byMember.get(members[0].name.text);
            if (!options) continue;
            const [candidate, extra] = [...options].filter(
                (c) => c.kind !== 'factory' && [...keys].every((k) => c.members.has(k)) && records.every((r) => compatibleOrigins(r, c))
            );
            if (!candidate || extra) continue;
            const group = replacement({ node, candidate }, checker);
            if (group) changes.push(group);
        }
    }
    return changes;
}

// A partial receiver need not be assignable to the whole export. Its mapped
// method can still report the exported result without copying that result's
// members into every local signature.
export function memberResults(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const changes = [];
    const covered = new Map();
    for (const file of files)
        walk(file, (node) => {
            if (!ts.isTypeLiteralNode(node) || !node.members.length) return;
            const candidates = new Set();
            for (const m of node.members) {
                if (!m.name || !ts.isIdentifier(m.name)) return;
                const leading = file.text.slice(m.pos, m.getStart());
                if (!/\/\/ \d+ obf: [\w$]+\.[\w$]+\s*$/m.test(leading)) continue;
                for (const c of index.byMember.get(m.name.text) ?? [])
                    if (c.kind !== 'factory' && compatibleOrigins(node, c)) candidates.add(c);
                break;
            }
            if (candidates.size !== 1) return;
            const [owner] = candidates;
            for (const m of node.members) {
                if (!ts.isPropertySignature(m) || !m.type || !ts.isFunctionTypeNode(m.type)) continue;
                const result = m.type.type;
                if (result.kind !== K.UnknownKeyword && !ts.isTypeLiteralNode(result)) continue;
                const method = checker.getTypeOfPropertyOfType(owner.type, m.name.text);
                if (!method) continue;
                const [sig, extra] = method.getCallSignatures();
                if (
                    !sig ||
                    extra ||
                    sig.typeParameters ||
                    sig.minArgumentCount > m.type.parameters.length ||
                    sig.parameters.length < m.type.parameters.length
                )
                    continue;
                const declared = sig.getReturnType();
                const candidate = index.byType.get(declared.getNonNullableType());
                if (!candidate || candidate.kind === 'factory' || candidate === owner) continue;
                if (
                    ts.isTypeLiteralNode(result) &&
                    (!result.members.length ||
                        !result.members.every((x) => x.name && candidate.members.has(x.name.text)) ||
                        !compatibleOrigins(result, candidate))
                )
                    continue;
                const group = replacement({ node: result, candidate }, checker);
                if (!group) continue;
                if (declared.isUnion()) {
                    if (declared.types.some((t) => t.flags & ts.TypeFlags.Null)) group.edits[0][2] += ' | null';
                    if (declared.types.some((t) => t.flags & ts.TypeFlags.Undefined)) group.edits[0][2] += ' | undefined';
                }
                const ranges = covered.get(file) ?? [];
                if (ranges.some(([a, b]) => a < result.end && result.pos < b)) continue;
                ranges.push([result.pos, result.end]);
                covered.set(file, ranges);
                changes.push(group);
            }
        });
    return changes;
}

// Recover a function installed on a static field whose original assertion
// kept only one alternative of the return type. The implementation and the
// destination must share the same module and the implementation must be stable.
export function installedMethods(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        const writes = new Map();
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
            const target = ts.skipOuterExpressions(n.left);
            if (!ts.isPropertyAccessExpression(target)) return;
            const decl = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
            if (
                !decl ||
                decl.getSourceFile() !== file ||
                !ts.isPropertyDeclaration(decl) ||
                !(ts.getCombinedModifierFlags(decl) & ts.ModifierFlags.Static) ||
                !decl.type ||
                !ts.isFunctionTypeNode(decl.type) ||
                decl.initializer
            )
                return;
            writes.set(decl, writes.has(decl) ? undefined : n.right);
        });
        for (const [decl, rhs] of writes) {
            if (!rhs || !ts.isAsExpression(rhs) || !ts.isFunctionTypeNode(rhs.type) || !ts.isIdentifier(rhs.expression)) continue;
            const symbol = checker.getSymbolAtLocation(rhs.expression);
            const value = symbol?.valueDeclaration;
            if (
                !value ||
                value.getSourceFile() !== file ||
                !ts.isVariableDeclaration(value) ||
                !(value.parent.flags & ts.NodeFlags.Const) ||
                !value.initializer ||
                !ts.isFunctionLike(value.initializer)
            )
                continue;
            if (checker.resolveName(rhs.expression.text, decl, ts.SymbolFlags.Value, false) !== symbol) continue;
            const [sig, extra] = checker.getTypeAtLocation(rhs.expression).getCallSignatures();
            if (!sig || extra || sig.typeParameters || sig.thisParameter || sig.parameters.length !== decl.type.parameters.length) continue;
            const actual = sig.getReturnType();
            const asserted = checker.getTypeFromTypeNode(decl.type.type);
            if (!actual.isUnion() || !actual.types.includes(asserted) || checker.getTypeFromTypeNode(rhs.type.type) !== asserted) continue;
            changes.push({
                file,
                edits: [
                    [decl.type.getStart(), decl.type.end, 'typeof ' + rhs.expression.text],
                    [rhs.expression.end, rhs.end, '']
                ]
            });
        }
    }
    return changes;
}
