import { ts, walk } from './compiler.mjs';

// A temporary signature makes a call type-check while constructor inputs
// are still structural. The typeof operand must name the same constructor.
function synthetic(checker, call) {
    if (!ts.isNewExpression(call) || !call.arguments || call.typeArguments || call.arguments.some(ts.isSpreadElement)) return;
    const cast = ts.skipParentheses(call.expression);
    if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
    const target = checker.getSymbolAtLocation(cast.expression);
    if (!target) return;
    const types = cast.type.types.map((type) => (ts.isParenthesizedTypeNode(type) ? type.type : type));
    if (!types.some(ts.isConstructorTypeNode)) return;
    if (!types.some((type) => ts.isTypeQueryNode(type) && checker.getSymbolAtLocation(type.exprName) === target)) return;
    return cast.expression;
}

function visible(checker, type, where) {
    const symbol = type.symbol;
    if (!symbol || !(symbol.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Interface))) return;
    if (!symbol.declarations?.some((decl) => !decl.getSourceFile().isDeclarationFile && !decl.typeParameters)) return;
    const name = symbol.getName();
    const local = checker.resolveName(name, where, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true);
    if ((local?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(local) : local) === symbol) return name;
}

function matchesShape(checker, shape, concrete, param, recursive) {
    if (!shape || shape === concrete) return false;
    const localShape = shape.symbol?.declarations?.every(
        (d) =>
            d.getSourceFile() === param.getSourceFile() &&
            (ts.isTypeLiteralNode(d) || (ts.isInterfaceDeclaration(d) && !(ts.getCombinedModifierFlags(d) & ts.ModifierFlags.Export)))
    );
    if (!localShape) return false;
    const keys = shape.getProperties();
    return (
        keys.length > 0 &&
        keys.every((key) => {
            const member = concrete.getProperty(key.name);
            if (!member) return false;
            // Recursive elements are already the result of this constructor.
            // Their typed arrays may have been inferred as plain arrays by use.
            if (recursive) return true;
            const actual = checker.getTypeOfSymbolAtLocation(member, param);
            const expected = checker.getTypeOfSymbolAtLocation(key, param);
            return checker.isTypeAssignableTo(actual, expected) || checker.isTypeAssignableTo(expected, actual);
        })
    );
}

// Only refine the already published structural constructor contract. Use
// independently typed arguments, never the synthetic signature's parameter
// types. Recursive array inputs can include empty slots in composed models.
export function constructorInputs(program, files) {
    const checker = program.getTypeChecker();
    const editable = new Set(files);
    const slots = new Map();
    for (const file of files) {
        walk(file, (call) => {
            const target = synthetic(checker, call);
            if (!target) return;
            const [signature, other] = checker.getTypeAtLocation(target).getConstructSignatures();
            const decl = signature?.declaration;
            if (other || !decl || !ts.isConstructorTypeNode(decl) || !ts.isAsExpression(decl.parent)) return;
            if (
                !ts.isVariableDeclaration(decl.parent.parent) ||
                !editable.has(decl.getSourceFile()) ||
                decl.getSourceFile().isDeclarationFile
            )
                return;
            for (const [index, arg] of call.arguments.entries()) {
                const param = decl.parameters[index];
                if (!param?.type || param.dotDotDotToken || ts.isAsExpression(ts.skipParentheses(arg))) continue;
                const input = checker.getTypeAtLocation(arg).getNonNullableType();
                const array = checker.isArrayType(input);
                const item = array ? checker.getIndexTypeOfType(input, ts.IndexKind.Number) : input;
                if (!item) continue;
                const concrete = item.getNonNullableType();
                const name = visible(checker, concrete, param);
                if (!name || (array && concrete !== checker.getReturnTypeOfSignature(signature))) continue;
                const required = checker.getTypeFromTypeNode(param.type);
                if (array !== checker.isArrayType(required)) continue;
                const shape = array ? checker.getIndexTypeOfType(required, ts.IndexKind.Number) : required;
                if (!matchesShape(checker, shape, concrete, param, array)) continue;
                if (!slots.has(param)) slots.set(param, { names: new Set(), array, needed: false, nullable: false, optional: false });
                const slot = slots.get(param);
                slot.names.add(name);
                slot.needed ||= !checker.isTypeAssignableTo(input, required);
                if (array && item.isUnion()) {
                    slot.nullable ||= item.types.includes(checker.getNullType());
                    slot.optional ||= item.types.includes(checker.getUndefinedType());
                }
            }
        });
    }
    const changes = [];
    for (const [param, { names, array, needed, nullable, optional }] of slots) {
        if (!needed || names.size !== 1) continue;
        const [name] = names;
        const item = name + (nullable ? ' | null' : '') + (optional ? ' | undefined' : '');
        const text = array ? (nullable || optional ? '(' + item + ')[]' : item + '[]') : item;
        changes.push({
            file: param.getSourceFile(),
            edits: [[param.type.getStart(), param.type.end, text]],
            name: 'constructor input ' + text
        });
    }
    return changes;
}

// Match actual overloads after rebinding the refined parameters. Keep
// assertions that still supply an argument or result type the target lacks.
export function constructorCasts(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        walk(file, (call) => {
            const target = synthetic(checker, call);
            if (!target || /\/[*\/]/.test(call.expression.getText())) return;
            const signatures = checker.getTypeAtLocation(target).getConstructSignatures();
            if (signatures.some((s) => s.typeParameters || s.declaration?.parameters.some((p) => p.dotDotDotToken))) return;
            const args = call.arguments;
            const applicable = signatures.filter((signature) => {
                if (args.length < signature.minArgumentCount || args.length > signature.parameters.length) return false;
                return args.every((arg, i) =>
                    checker.isTypeAssignableTo(
                        checker.getTypeAtLocation(arg),
                        checker.getTypeOfSymbolAtLocation(signature.parameters[i], call)
                    )
                );
            });
            const result = checker.getTypeAtLocation(call);
            if (!applicable.length || !applicable.every((s) => checker.getReturnTypeOfSignature(s) === result)) return;
            groups.push({
                file,
                edits: [[call.expression.getStart(), call.expression.end, target.getText()]],
                name: 'resolved constructor'
            });
        });
    }
    return groups;
}
