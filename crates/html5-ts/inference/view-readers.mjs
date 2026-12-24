import { K, ts, walk } from './compiler.mjs';

function library(program, type, name) {
    const symbol = type.getSymbol();
    return symbol?.name === name && symbol.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()));
}

function view(program, type) {
    return (
        type.getProperty('BYTES_PER_ELEMENT') &&
        type.getNumberIndexType() &&
        type.getSymbol()?.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))
    );
}

// A reader allocating an ArrayBuffer and passing it to a supplied view
// constructor returns that exact view. Recover the generic relationship
// before removing any per-call return assertions.
export function viewReaders(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('new ArrayBuffer(')) continue;
        const calls = new Map();
        const readers = [];
        walk(file, (n) => {
            if (ts.isCallExpression(n)) {
                const callee = ts.skipOuterExpressions(n.expression);
                if (!ts.isPropertyAccessExpression(callee)) return;
                const decl = checker.getSymbolAtLocation(callee.name)?.valueDeclaration;
                if (!decl || !ts.isMethodDeclaration(decl)) return;
                if (!calls.has(decl)) calls.set(decl, []);
                calls.get(decl).push(n);
            }
            if (!ts.isNewExpression(n) || n.arguments?.length !== 1 || !ts.isVariableDeclaration(n.parent)) return;
            const ctor = ts.skipOuterExpressions(n.expression);
            const param = ts.isIdentifier(ctor) && checker.getSymbolAtLocation(ctor)?.valueDeclaration;
            if (!param || !ts.isParameter(param) || !param.type || !ts.isFunctionTypeNode(param.type) || param.questionToken) return;
            const method = param.parent;
            if (
                !ts.isMethodDeclaration(method) ||
                method.typeParameters ||
                method.type?.kind !== K.UnknownKeyword ||
                !ts.isIdentifier(method.name) ||
                !method.body ||
                ts.findAncestor(n, ts.isFunctionLike) !== method
            )
                return;
            const buffer = n.arguments[0];
            if (!ts.isNewExpression(buffer) || !library(program, checker.getTypeAtLocation(buffer), 'ArrayBuffer')) return;
            if (checker.resolveName('T', method, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true)) return;
            readers.push({ method, param, creation: n });
        });
        for (const { method, param, creation } of readers) {
            const index = method.parameters.indexOf(param);
            const uses = calls.get(method);
            if (!uses?.length || uses.some((c) => !c.arguments[index] || !view(program, checker.getTypeAtLocation(c).getNonNullableType())))
                continue;
            const edits = [
                [method.name.end, method.name.end, '<T extends ArrayBufferView<ArrayBuffer>>'],
                [param.type.getStart(), param.type.end, 'new (buffer: ArrayBuffer) => T'],
                [method.type.getStart(), method.type.end, 'T | undefined']
            ];
            let returnsView = false,
                invalid = false;
            const local = creation.parent;
            function inspect(n) {
                if (ts.isFunctionLike(n)) return;
                if (ts.isReturnStatement(n) && n.expression && n.expression.getText() !== 'undefined') {
                    if (checker.getSymbolAtLocation(n.expression)?.valueDeclaration === local) returnsView = true;
                    else invalid = true;
                }
                if (ts.isAsExpression(n)) {
                    const target = checker.getSymbolAtLocation(n.expression)?.valueDeclaration;
                    if (target === local || target === param) edits.push([n.expression.end, n.end, '']);
                }
                ts.forEachChild(n, inspect);
            }
            inspect(method.body);
            if (invalid || !returnsView) continue;
            for (const call of uses) {
                const callee = ts.skipParentheses(call.expression);
                if (ts.isAsExpression(callee) && ts.isIntersectionTypeNode(callee.type))
                    edits.push([callee.expression.end, callee.end, '']);
            }
            groups.push({ file, edits });
        }
    }
    return groups;
}

// Keep the backing buffer on the view declaration. Only follow direct
// assignments to that property, including copies from a constructor input.
// The full program check rejects any incompatible or shared buffer source.
export function viewStorage(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('.buffer as ArrayBuffer')) continue;
        const assigned = new Map(),
            fields = new Map();
        function field(expr) {
            const ref = ts.skipOuterExpressions(expr);
            if (!ts.isPropertyAccessExpression(ref)) return;
            const d = checker.getSymbolAtLocation(ref.name)?.valueDeclaration;
            if (d?.getSourceFile() === file && (ts.isPropertyDeclaration(d) || ts.isPropertySignature(d))) return d;
        }
        walk(file, (n) => {
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const d = field(n.left);
                if (!d) return;
                if (!assigned.has(d)) assigned.set(d, []);
                assigned.get(d).push(n.right);
            }
            if (
                !ts.isAsExpression(n) ||
                !ts.isPropertyAccessExpression(n.expression) ||
                n.expression.name.text !== 'buffer' ||
                !library(program, checker.getTypeAtLocation(n), 'ArrayBuffer')
            )
                return;
            let ref = ts.skipOuterExpressions(n.expression.expression);
            if (!view(program, checker.getTypeAtLocation(n.expression.expression))) return;
            if (ts.isElementAccessExpression(ref)) ref = ref.expression;
            const d = field(ref);
            if (!d || !ts.isPropertyDeclaration(d)) return;
            if (!fields.has(d)) fields.set(d, []);
            fields.get(d).push([n.expression.end, n.end, '']);
        });
        const claimed = new Set();
        for (const [d, edits] of fields) {
            function specialize(t) {
                if (!t || claimed.has(t)) return;
                claimed.add(t);
                if (ts.isTypeReferenceNode(t) && !t.typeArguments && view(program, checker.getTypeFromTypeNode(t))) {
                    edits.push([t.end, t.end, '<ArrayBuffer>']);
                } else if (ts.isUnionTypeNode(t)) t.types.forEach(specialize);
                else if (ts.isArrayTypeNode(t)) specialize(t.elementType);
            }
            specialize(d.type);
            for (const input of assigned.get(d) ?? []) {
                const source = field(input);
                if (source && ts.isPropertySignature(source)) specialize(source.type);
                if (ts.isNewExpression(input) && checker.isArrayType(checker.getTypeAtLocation(input)))
                    input.typeArguments?.forEach(specialize);
            }
            groups.push({ file, edits });
        }
    }
    return groups;
}
