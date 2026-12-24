import { K, ts, walk } from './compiler.mjs';

function native(program, symbol) {
    return symbol?.declarations?.length && symbol.declarations.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()));
}

// A typed array constructed with null or undefined has zero length. The
// built-in TypeScript overloads only expose that case through the no-arg
// constructor. Split it from the buffer case so the latter remains a view
// of the original buffer, including its native alignment checks.
export function optionalViews(program, files) {
    const groups = [];
    const build = nativeViews(program);
    for (const file of files) {
        if (!file.text.includes('Array')) continue;
        walk(file, (n) => {
            if (!ts.isNewExpression(n) || !ts.isAsExpression(ts.skipParentheses(n.expression))) return;
            const edits = build(n);
            if (edits) groups.push({ file, edits });
        });
    }
    return groups;
}

// A stored record can also provide the exact type of a formerly anonymous
// getter. Apply its type change and the dependent constructor edits together.
export function nativeViews(program) {
    const checker = program.getTypeChecker();
    const names = new Map();
    function local(block, at) {
        if (!names.has(block)) {
            const used = new Set();
            walk(block, (n) => {
                if (ts.isIdentifier(n)) used.add(n.text);
            });
            names.set(block, used);
        }
        const used = names.get(block);
        let index = 1,
            name = 'buffer';
        while (used.has(name) || checker.resolveName(name, at, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false))
            name = 'buffer' + ++index;
        used.add(name);
        return name;
    }

    return (n, getterType) => {
        const file = n.getSourceFile();
        if (!ts.isNewExpression(n) || n.arguments?.length !== 1 || n.typeArguments) return;
        const ctor = ts.skipOuterExpressions(n.expression);
        if (!ts.isIdentifier(ctor) || !native(program, checker.getSymbolAtLocation(ctor))) return;
        const type = checker.getTypeAtLocation(ctor);
        if (!type.getProperty('BYTES_PER_ELEMENT')) return;
        const result = type
            .getConstructSignatures()
            .find((s) => !s.parameters.length)
            ?.getReturnType();
        if (!result || result.getNumberIndexType() !== checker.getNumberType() || checker.getTypeAtLocation(n) !== result) return;
        const arg = getterType ? ts.skipOuterExpressions(n.arguments[0]) : n.arguments[0];
        const input = getterType ?? checker.getTypeAtLocation(arg);
        if (!input.isUnion() || !input.types.some((t) => t.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined))) return;
        const buffer = input.getNonNullableType().getSymbol();
        if (buffer?.name !== 'ArrayBuffer' || !native(program, buffer)) return;
        if (/\/\/|\/\*/.test(n.getText())) return;
        const edits = [];
        let ref;
        if (ts.isIdentifier(arg)) {
            const decl = checker.getSymbolAtLocation(arg)?.valueDeclaration;
            if (!decl || decl.getSourceFile() !== file || !(ts.isVariableDeclaration(decl) || ts.isParameter(decl))) return;
            ref = arg.text;
        } else {
            // Capture each property read once. Only insert a binding
            // before a standalone initializer or local variable write.
            if (!getterType) {
                if (!ts.isPropertyAccessExpression(arg) || arg.expression.kind !== K.ThisKeyword) return;
                const field = checker.getSymbolAtLocation(arg.name)?.valueDeclaration;
                if (!field || !ts.isPropertyDeclaration(field)) return;
            } else if (!ts.isCallExpression(arg)) return;
            const p = n.parent;
            let statement;
            if (
                ts.isVariableDeclaration(p) &&
                p.initializer === n &&
                ts.isIdentifier(p.name) &&
                ts.isVariableDeclarationList(p.parent) &&
                p.parent.declarations.length === 1 &&
                ts.isVariableStatement(p.parent.parent)
            )
                statement = p.parent.parent;
            else if (
                ts.isBinaryExpression(p) &&
                p.operatorToken.kind === K.EqualsToken &&
                p.right === n &&
                ts.isIdentifier(p.left) &&
                ts.isExpressionStatement(p.parent)
            ) {
                const d = checker.getSymbolAtLocation(p.left)?.valueDeclaration;
                if (!d || !ts.isVariableDeclaration(d) || d.getSourceFile() !== file) return;
                statement = p.parent;
            }
            if (!statement || !ts.isBlock(statement.parent)) return;
            ref = local(statement.parent, n);
            const pos = statement.getStart();
            edits.push([pos, pos, 'const ' + ref + ' = ' + arg.getText() + ';\n']);
        }
        edits.push([n.getStart(), n.end, '(' + ref + ' ? new ' + ctor.text + '(' + ref + ') : new ' + ctor.text + '())']);
        return edits;
    };
}

// Generated overload unions can include a numeric length when every real
// caller supplies an ArrayBuffer. Recover that input before selecting the
// native constructor overload. The producer must establish it independently
// of the cast on the call or the view.
export function bufferInputs(program, files) {
    const checker = program.getTypeChecker();
    const candidates = new Map();
    const invocations = [];
    for (const file of files)
        walk(file, (n) => {
            if (ts.isCallExpression(n)) invocations.push(n);
            if (!ts.isNewExpression(n) || n.arguments?.length !== 1 || n.typeArguments) return;
            const target = ts.skipParentheses(n.expression);
            const arg = ts.skipParentheses(n.arguments[0]);
            if (!ts.isAsExpression(target) && !ts.isAsExpression(arg)) return;
            const ctor = ts.skipOuterExpressions(target);
            if (
                !ts.isIdentifier(ctor) ||
                !native(program, checker.getSymbolAtLocation(ctor)) ||
                !checker.getTypeAtLocation(ctor).getProperty('BYTES_PER_ELEMENT')
            )
                return;
            const value = ts.skipOuterExpressions(arg);
            if (!ts.isIdentifier(value)) return;
            const p = checker.getSymbolAtLocation(value)?.valueDeclaration;
            if (
                !p ||
                !ts.isParameter(p) ||
                p.getSourceFile() !== file ||
                !ts.isIdentifier(p.name) ||
                p.dotDotDotToken ||
                p.questionToken ||
                p.initializer ||
                !p.type ||
                p.parent.typeParameters ||
                !p.parent.body
            )
                return;
            if (p.type.kind !== K.UnknownKeyword && !ts.isTypeLiteralNode(p.type) && !ts.isUnionTypeNode(p.type)) return;
            const symbol = checker.resolveName('ArrayBuffer', p, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
            if (
                !native(program, symbol) ||
                !checker.isTypeAssignableTo(checker.getDeclaredTypeOfSymbol(symbol), checker.getTypeAtLocation(p))
            )
                return;
            if (!candidates.has(p)) candidates.set(p, { file, edits: [[p.type.getStart(), p.type.end, 'ArrayBuffer']] });
            const group = candidates.get(p);
            if (ts.isAsExpression(target)) group.edits.push([n.expression.getStart(), n.expression.end, ctor.text]);
            if (ts.isAsExpression(arg)) group.edits.push([arg.getStart(), arg.end, value.text]);
        });
    if (!candidates.size) return [];
    for (const call of invocations) {
        const signatures = checker.getTypeAtLocation(ts.skipOuterExpressions(call.expression)).getCallSignatures();
        for (const sig of signatures) {
            for (const [i, s] of sig.parameters.entries()) {
                const group = candidates.get(s.valueDeclaration);
                if (!group || group.invalid) continue;
                if (signatures.length !== 1 || !call.arguments[i] || call.arguments.some(ts.isSpreadElement)) {
                    group.invalid = true;
                    continue;
                }
                const value = ts.skipOuterExpressions(call.arguments[i]);
                const actual = checker.getTypeAtLocation(value).getSymbol();
                if (actual?.name !== 'ArrayBuffer' || !native(program, actual)) group.invalid = true;
                else group.proven = true;
            }
        }
    }
    return [...candidates.values()].filter((group) => group.proven && !group.invalid);
}
