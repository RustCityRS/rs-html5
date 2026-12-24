import { ts, walk } from './compiler.mjs';

// A private vector alias can describe the original arrays correctly, while
// an individual operation is also called with a different typed array.
// Extend only that parameter. Widening every use would change the results of
// unrelated operations sharing the alias.
export function vectorInputs(program, files) {
    const checker = program.getTypeChecker();
    const aliases = new Set();
    const element = (t) => checker.getIndexTypeOfType(t, ts.IndexKind.Number);
    function typed(t) {
        const symbol = t.getSymbol();
        if (!symbol || element(t) !== checker.getNumberType() || !t.getProperty('BYTES_PER_ELEMENT')) return;
        if (symbol.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))) return symbol;
    }
    for (const file of files)
        for (const decl of file.statements) {
            if (!ts.isTypeAliasDeclaration(decl) || decl.modifiers || decl.typeParameters || !ts.isUnionTypeNode(decl.type)) continue;
            const members = decl.type.types.map((t) => checker.getTypeFromTypeNode(t));
            const array = (t) => checker.isArrayType(t) && element(t) === checker.getNumberType();
            if (members.some(array) && members.some(typed) && members.every((t) => array(t) || typed(t)))
                aliases.add(checker.getSymbolAtLocation(decl.name));
        }
    if (!aliases.size) return [];
    const extras = new Map();
    for (const file of files)
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.questionDotToken) return;
            const callee = ts.skipParentheses(call.expression);
            if (!ts.isAsExpression(callee)) return;
            const [sig, more] = checker.getTypeAtLocation(callee.expression).getCallSignatures();
            if (
                !sig ||
                more ||
                sig.typeParameters ||
                sig.parameters.length < call.arguments.length ||
                sig.minArgumentCount > call.arguments.length
            )
                return;
            for (const [i, arg] of call.arguments.entries()) {
                if (ts.isSpreadElement(arg)) break;
                const param = sig.parameters[i].valueDeclaration;
                if (
                    !param ||
                    !ts.isParameter(param) ||
                    param.dotDotDotToken ||
                    !param.type ||
                    !ts.isTypeReferenceNode(param.type) ||
                    !aliases.has(checker.getSymbolAtLocation(param.type.typeName))
                )
                    continue;
                if (ts.isAsExpression(ts.skipParentheses(arg))) continue;
                const actual = checker.getTypeAtLocation(arg);
                const symbol = typed(actual);
                if (!symbol || checker.resolveName(symbol.name, param, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol)
                    continue;
                if (checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(param.type))) continue;
                if (!extras.has(param)) extras.set(param, new Set());
                extras.get(param).add(symbol.name);
            }
        });
    return [...extras].map(([param, names]) => ({
        file: param.getSourceFile(),
        edits: [[param.type.end, param.type.end, ' | ' + [...names].sort().join(' | ')]]
    }));
}
