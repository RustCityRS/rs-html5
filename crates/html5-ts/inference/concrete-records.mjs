import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { declarationStart } from './record-types.mjs';

function owner(ref) {
    let node = ref;
    while (ts.isParenthesizedTypeNode(node.parent) || ts.isUnionTypeNode(node.parent)) node = node.parent;
    const decl = node.parent;
    if (ts.isParameter(decl) || ts.isVariableDeclaration(decl) || ts.isPropertySignature(decl) || ts.isPropertyDeclaration(decl))
        return decl;
}

// Match the declared result symbol, not a similarity score on method names.
// The same index covers class instances and the published results of factories.
function producers(checker, files, index) {
    const slots = [];
    const bindings = new Map();
    for (const file of files) {
        if (!file.text.includes('mapped synthetic interface')) continue;
        const records = new Map();
        for (const node of file.statements) {
            if (
                !ts.isInterfaceDeclaration(node) ||
                node.modifiers ||
                node.heritageClauses ||
                node.typeParameters ||
                node.getStart() === declarationStart(node)
            )
                continue;
            const symbol = checker.getSymbolAtLocation(node.name);
            if (symbol?.declarations?.length !== 1) continue;
            const slot = { file, node, refs: [], type: checker.getDeclaredTypeOfSymbol(symbol), candidates: new Set() };
            records.set(symbol, slot);
            slots.push(slot);
        }
        if (!records.size) continue;
        walk(file, (node) => {
            if (!ts.isTypeReferenceNode(node) || !ts.isIdentifier(node.typeName)) return;
            const slot = records.get(checker.getSymbolAtLocation(node.typeName));
            if (!slot) return;
            const decl = owner(node);
            if (!decl || !ts.isIdentifier(decl.name)) {
                slot.invalid = true;
                return;
            }
            slot.refs.push(node);
            bindings.set(decl, slot);
        });
    }
    function feed(slot, expr) {
        if (!slot || !expr || slot.invalid) return;
        const raw = ts.skipOuterExpressions(expr);
        if (ts.isConditionalExpression(raw)) {
            feed(slot, raw.whenTrue);
            feed(slot, raw.whenFalse);
            return;
        }
        const type = checker.getTypeAtLocation(raw);
        for (const part of type.isUnion() ? type.types : [type]) {
            if (part === slot.type || part.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Never)) continue;
            const known = index.byType.get(part);
            if (known) slot.candidates.add(known);
            else slot.invalid = true;
        }
    }
    for (const [decl, slot] of bindings) feed(slot, decl.initializer);
    for (const file of files)
        walk(file, (node) => {
            if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken) {
                const left = ts.skipOuterExpressions(node.left);
                if (ts.isIdentifier(left) || ts.isPropertyAccessExpression(left)) {
                    feed(bindings.get(checker.getSymbolAtLocation(left)?.valueDeclaration), node.right);
                }
            }
            if ((!ts.isCallExpression(node) && !ts.isNewExpression(node)) || !node.arguments?.length) return;
            const params = checker.getResolvedSignature(node)?.parameters;
            if (!params) return;
            for (let i = 0; i < params.length; i++) feed(bindings.get(params[i].valueDeclaration), node.arguments[i]);
        });
    return slots;
}

// TypeScript allows some bivariant method assignments. A replacement still
// has to accept every arity and input admitted by the original declaration.
function acceptsInputs(checker, type, candidate) {
    for (const p of type.getProperties()) {
        const original = checker.getTypeOfPropertyOfType(type, p.name)?.getCallSignatures() ?? [];
        if (!original.length) continue;
        const choices = checker.getTypeOfPropertyOfType(candidate, p.name)?.getCallSignatures() ?? [];
        for (const sig of original) {
            if (
                !choices.some(
                    (other) =>
                        other.minArgumentCount <= sig.minArgumentCount &&
                        other.parameters.length >= sig.parameters.length &&
                        sig.parameters.every((s, i) =>
                            checker.isTypeAssignableTo(checker.getTypeOfSymbol(s), checker.getTypeOfSymbol(other.parameters[i]))
                        )
                )
            )
                return false;
        }
    }
    return true;
}

export function concreteRecords(program, files) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files);
    const changes = new Map();
    for (const slot of producers(checker, files, index)) {
        if (slot.invalid || !slot.refs.length || slot.candidates.size !== 1) continue;
        const [candidate] = slot.candidates;
        const { file, node, refs, type } = slot;
        if (
            candidate.kind !== 'instance' ||
            !checker.isTypeAssignableTo(candidate.type, type) ||
            !acceptsInputs(checker, type, candidate.type)
        )
            continue;
        if (refs.some((r) => ts.isParameter(owner(r))) && !checker.isTypeAssignableTo(type, candidate.type)) continue;
        const { name } = candidate;
        const existing = checker.resolveName(name, node, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
        const target = existing?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing;
        if (target && !target.declarations?.some((d) => d.getSourceFile() === candidate.file)) continue;
        if (!changes.has(file)) changes.set(file, { file, edits: [], imports: new Map() });
        const { edits, imports } = changes.get(file);
        if (!existing && file !== candidate.file) {
            if (imports.has(name) && imports.get(name) !== candidate.file) continue;
            imports.set(name, candidate.file);
        }
        edits.push([declarationStart(node), node.end, ''], ...refs.map((r) => [r.getStart(), r.end, name]));
    }
    for (const { file, edits, imports } of changes.values()) {
        for (const [name, target] of imports) {
            let path = relative(dirname(file.fileName), target.fileName).replaceAll('\\', '/').slice(0, -3);
            if (!path.startsWith('.')) path = './' + path;
            edits.push([0, 0, 'import type { ' + name + " } from '" + path + "';\n"]);
        }
    }
    return [...changes.values()].map(({ file, edits }) => ({ file, edits }));
}
