import { dirname, relative } from 'node:path';
import { ts, walk } from './compiler.mjs';

// When the exported constructor has acquired a typed prototype its public
// parameters are construct signatures. Inspect the actual value passed by
// callers instead of trusting the overload inferred at the call site.
function published(checker, call) {
    const cast = ts.skipParentheses(call.expression);
    if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
    const target = checker.getSymbolAtLocation(cast.expression);
    if (!target || !cast.type.types.some((t) => ts.isTypeQueryNode(t) && checker.getSymbolAtLocation(t.exprName) === target)) return;
    if (!cast.type.types.some((t) => ts.isParenthesizedTypeNode(t) && ts.isConstructorTypeNode(t.type))) return;
    const [signature, other] = checker.getTypeAtLocation(cast.expression).getConstructSignatures();
    if (!signature || other || signature.typeParameters || checker.getReturnTypeOfSignature(signature) !== checker.getTypeAtLocation(call))
        return;
    const decl = signature.declaration;
    if (!decl || !ts.isConstructSignatureDeclaration(decl) || !ts.isTypeLiteralNode(decl.parent)) return;
    const owner = decl.parent.parent;
    if (!ts.isAsExpression(owner) || !ts.isVariableDeclaration(owner.parent)) return;
    return decl;
}

function similar(checker, expected, concrete, param) {
    const shape = expected.symbol?.declarations?.[0];
    if (!shape || !ts.isInterfaceDeclaration(shape) || shape.modifiers || shape.getSourceFile() !== param.getSourceFile()) return false;
    if (shape.heritageClauses || shape.typeParameters || shape.members.length < 2) return false;
    const compatible = (a, b) => checker.isTypeAssignableTo(a, b) || checker.isTypeAssignableTo(b, a);
    function sameInput(a, b) {
        if (compatible(a, b)) return true;
        // The upstream contract can describe a subset of an argument's
        // methods with unresolved results. Never accept disjoint records.
        if (!a.isClassOrInterface() && !b.isClassOrInterface()) return false;
        const required = b.getProperties();
        return (
            required.length > 0 &&
            required.every((key) => {
                const left = checker.getTypeOfPropertyOfType(a, key.name)?.getCallSignatures();
                const right = checker.getTypeOfPropertyOfType(b, key.name)?.getCallSignatures();
                if (left?.length !== 1 || right?.length !== 1 || left[0].parameters.length !== right[0].parameters.length) return false;
                const source = checker.getReturnTypeOfSignature(left[0]);
                const target = checker.getReturnTypeOfSignature(right[0]);
                return (
                    compatible(source, target) ||
                    (target.getProperties().length > 0 && target.getProperties().every((p) => source.getProperty(p.name)))
                );
            })
        );
    }
    return shape.members.every((m) => {
        if (!ts.isPropertySignature(m) || !m.type || !ts.isFunctionTypeNode(m.type) || !ts.isIdentifier(m.name)) return false;
        const method = checker.getTypeOfPropertyOfType(concrete, m.name.text);
        const [actual, extra] = method?.getCallSignatures() ?? [];
        const requested = checker.getSignatureFromDeclaration(m.type);
        if (!requested || !actual || extra || actual.typeParameters || requested.typeParameters) return false;
        if (actual.minArgumentCount > requested.parameters.length || actual.parameters.length < requested.parameters.length) return false;
        if (!compatible(checker.getReturnTypeOfSignature(actual), checker.getReturnTypeOfSignature(requested))) return false;
        return requested.parameters.every((p, i) =>
            sameInput(checker.getTypeOfSymbolAtLocation(p, m), checker.getTypeOfSymbolAtLocation(actual.parameters[i], m))
        );
    });
}

export function publishedInputs(program, files) {
    const checker = program.getTypeChecker();
    const editable = new Set(files);
    const slots = new Map();
    for (const file of files) {
        walk(file, (call) => {
            if (!ts.isNewExpression(call) || !call.arguments || call.arguments.some(ts.isSpreadElement)) return;
            const decl = published(checker, call);
            if (!decl || !editable.has(decl.getSourceFile())) return;
            for (const [i, arg] of call.arguments.entries()) {
                const p = decl.parameters[i];
                if (!p?.type || p.dotDotDotToken || !ts.isTypeReferenceNode(p.type) || ts.isAsExpression(ts.skipParentheses(arg))) continue;
                const actual = checker.getTypeAtLocation(arg);
                const source = actual.symbol?.declarations?.find((d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d));
                if (!source?.name || source.typeParameters || !editable.has(source.getSourceFile())) continue;
                const flags = ts.getCombinedModifierFlags(source);
                if (!(flags & ts.ModifierFlags.Export) || flags & ts.ModifierFlags.Default) continue;
                if (!slots.has(p)) slots.set(p, new Map());
                slots.get(p).set(actual, source);
            }
        });
    }
    const changes = [];
    for (const [p, candidates] of slots) {
        if (candidates.size !== 1) continue;
        const [[actual, source]] = candidates;
        const type = checker.getTypeFromTypeNode(p.type);
        if (checker.isTypeAssignableTo(actual, type) || !similar(checker, type, actual, p)) continue;
        const name = source.name.text;
        const file = p.getSourceFile();
        const existing = checker.resolveName(name, p, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false);
        let dependency;
        if (existing) {
            const symbol = existing.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing;
            if (symbol !== actual.symbol) continue;
        } else {
            let path = relative(dirname(file.fileName), source.getSourceFile().fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
            if (!path.startsWith('.')) path = './' + path;
            dependency = { name, path };
        }
        changes.push({ file, edits: [[p.type.getStart(), p.type.end, name]], dependency, name: 'published constructor input ' + name });
    }
    return changes;
}
