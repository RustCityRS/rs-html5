import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { origin, compatibleOrigins } from './member-owners.mjs';
import { importResult } from './lookup-results.mjs';

const methodField = (m) =>
    ts.isPropertySignature(m) && ts.isIdentifier(m.name) && !m.questionToken && m.type && ts.isFunctionTypeNode(m.type);
const serviceShape = (node) => ts.isTypeLiteralNode(node) && node.members.length && node.members.every(methodField);

// A setup callback stores its options unchanged for later use. Retain the
// named service types the callback already receives, including overloads.
export function forwardedServices(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes('typeof ')) continue;
        const targets = new Map();
        for (const stmt of file.statements) {
            if (!ts.isVariableStatement(stmt)) continue;
            for (const d of stmt.declarationList.declarations) {
                if (!d.initializer && ts.isIdentifier(d.name) && d.type && ts.isTypeLiteralNode(d.type)) targets.set(d, []);
            }
        }
        if (!targets.size) continue;
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(n.left)) return;
            const target = targets.get(checker.getSymbolAtLocation(n.left)?.valueDeclaration);
            if (target) target.push(n.right);
        });
        for (const [d, inputs] of targets) {
            if (
                !inputs.length ||
                !inputs.every((n) => ts.isIdentifier(n) && ts.isParameter(checker.getSymbolAtLocation(n)?.valueDeclaration ?? n))
            )
                continue;
            for (const field of d.type.members) {
                if (
                    !ts.isPropertySignature(field) ||
                    !ts.isIdentifier(field.name) ||
                    field.questionToken ||
                    !field.type ||
                    !serviceShape(field.type)
                )
                    continue;
                const sources = inputs.map((n) => checker.getTypeAtLocation(n).getProperty(field.name.text)?.valueDeclaration);
                const first = sources[0];
                if (
                    !first?.type ||
                    !ts.isTypeQueryNode(first.type) ||
                    !ts.isIdentifier(first.type.exprName) ||
                    first.getSourceFile() !== file
                )
                    continue;
                const ref = first.type.exprName;
                if (
                    checker.resolveName(ref.text, field, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false) !==
                    checker.getSymbolAtLocation(ref)
                )
                    continue;
                const type = checker.getTypeFromTypeNode(first.type);
                if (!sources.every((s) => s?.type && !s.questionToken && checker.getTypeFromTypeNode(s.type) === type)) continue;
                if (!field.type.members.every((m) => type.getProperty(m.name.text))) continue;
                groups.push({ file, edits: [[field.type.getStart(), field.type.end, first.type.getText()]] });
            }
        }
    }
    return groups;
}

// Multiple concrete receivers can own the same mapped method names via
// inheritance. Require every key on the original owner, plus a declaration
// shared with each derived candidate. Unrelated lookalikes remain ambiguous.
function original(node, index) {
    const methods = node.members;
    if (methods.filter((m) => origin(m)).length < 2) return;
    const matches = [...(index.byMember.get(methods[0].name.text) ?? [])].filter(
        (o) => o.kind === 'instance' && methods.every((m) => o.members.has(m.name.text)) && compatibleOrigins(node, o)
    );
    if (matches.length < 2) return;
    const [base, other] = matches.filter((o) =>
        methods.every((m) =>
            o.type.getProperty(m.name.text)?.declarations?.some((d) => o.type.getSymbol()?.declarations?.includes(d.parent))
        )
    );
    if (!base || other) return;
    if (
        !matches.every((o) =>
            methods.some((m) =>
                o.type.getProperty(m.name.text)?.declarations?.some((d) => base.type.getProperty(m.name.text)?.declarations?.includes(d))
            )
        )
    )
        return;
    return base;
}

// Partial callbacks in the same module may forward just a subset of the
// mapped methods. Update those signatures together, collapsing equivalent
// union alternatives only when every alternative belongs to the same owner.
export function inheritedInputs(program, files) {
    const checker = program.getTypeChecker(),
        index = identities(checker, files),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' obf: ')) continue;
        const params = [],
            anchors = [];
        walk(file, (n) => {
            if (!ts.isParameter(n) || !n.type || ts.findAncestor(n, ts.isAsExpression)) return;
            const parts = ts.isUnionTypeNode(n.type) ? n.type.types : [n.type];
            if (!parts.every((t) => serviceShape(t) && t.members.length >= 2)) return;
            params.push({ node: n.type, parts });
            for (const t of parts) {
                const owner = original(t, index);
                if (owner) anchors.push({ owner, keys: new Set(t.members.map((m) => m.name.text)) });
            }
        });
        if (!anchors.length) continue;
        const grouped = new Map();
        // walk() visits the outermost signature first. A nested parameter
        // disappears with its enclosing type when that type is replaced.
        let covered = 0;
        for (const { node, parts } of params) {
            if (node.pos < covered) continue;
            const [owner, other] = new Set(
                anchors
                    .filter(({ keys, owner }) =>
                        parts.every((p) => p.members.every((m) => keys.has(m.name.text)) && compatibleOrigins(p, owner))
                    )
                    .map((a) => a.owner)
            );
            if (!owner || other) continue;
            const decl = owner.type.getSymbol()?.declarations?.find((d) => ts.isInterfaceDeclaration(d) || ts.isClassDeclaration(d));
            if (!decl?.name || decl.typeParameters) continue;
            if (!grouped.has(decl)) grouped.set(decl, { edits: [], deps: new Map() });
            const { edits, deps } = grouped.get(decl);
            const name = importResult(decl, { file, method: node }, checker, deps);
            if (name) {
                edits.push([node.getStart(), node.end, name]);
                covered = node.end;
            }
        }
        for (const { edits, deps } of grouped.values()) if (edits.length) groups.push({ file, edits, dependencies: [...deps.values()] });
    }
    return groups;
}
