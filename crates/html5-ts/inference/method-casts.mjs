import { dirname, relative } from 'node:path';
import { identifier, parameters, relatedSignatures, ts, walk } from './compiler.mjs';

function overload(cast) {
    if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type) || cast.type.types.length !== 2) return;
    const [added, original] = cast.type.types;
    if (!ts.isParenthesizedTypeNode(added) || !ts.isFunctionTypeNode(added.type)) return;
    if (!ts.isTypeQueryNode(original) && !ts.isIndexedAccessTypeNode(original)) return;
    if (added.type.parameters.every((p, i) => p.name.text === 'arg' + i)) return added.type;
}

function calls(files, visit) {
    for (const file of files) {
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.typeArguments || call.arguments.some(ts.isSpreadElement)) return;
            const callee = ts.skipParentheses(call.expression);
            const added = overload(callee);
            const member = added ? ts.skipParentheses(callee.expression) : callee;
            if (!ts.isPropertyAccessExpression(member)) return;
            const receiver = ts.skipParentheses(member.expression);
            if (added || ts.isAsExpression(receiver)) visit(call, member, added ? callee : undefined, receiver, added);
        });
    }
}

function numericView(checker, argument) {
    const type = checker.getTypeAtLocation(argument);
    const symbol = type.getSymbol();
    return (
        symbol?.declarations?.some((d) => d.getSourceFile().isDeclarationFile) &&
        /^(?:(?:Int|Uint)(?:8|16|32)|Uint8Clamped|Float(?:32|64))Array$/.test(symbol.name)
    );
}

function numberArray(checker, parameter) {
    if (!parameter?.type || parameter.dotDotDotToken) return false;
    const type = checker.getTypeFromTypeNode(parameter.type);
    return checker.isArrayType(type) && checker.getIndexTypeOfType(type, ts.IndexKind.Number)?.flags === ts.TypeFlags.Number;
}

function readsOnly(checker, method, parameter) {
    const symbol = checker.getSymbolAtLocation(parameter.name);
    let reads = 0;
    let unsafe = false;
    walk(method.body, (id) => {
        if (unsafe || !identifier(id) || id.text !== parameter.name.text) return;
        if (checker.resolveName(id.text, id, ts.SymbolFlags.Value, true) !== symbol) return;
        let value = id;
        while (ts.isParenthesizedExpression(value.parent) || ts.isNonNullExpression(value.parent)) value = value.parent;
        const access = value.parent;
        const index =
            ts.isElementAccessExpression(access) && checker.getTypeAtLocation(access.argumentExpression).flags & ts.TypeFlags.NumberLike;
        const length = ts.isPropertyAccessExpression(access) && access.name.text === 'length';
        if ((!index && !length) || access.expression !== value || ts.isAssignmentTarget(access)) unsafe = true;
        else reads++;
    });
    return reads && !unsafe;
}

// A generated overload can hide a typed-array caller from a number[] method.
// Change the real method and its published signature together, and only if
// the implementation needs the common read-only numeric indexing contract.
export function methodInputs(program, files) {
    const checker = program.getTypeChecker();
    const observed = new Map();
    calls(files, (call, member, cast) => {
        if (!cast) return;
        const [signature, extra] = checker.getTypeAtLocation(member).getCallSignatures();
        if (extra || !signature?.declaration) return;
        const params = parameters(signature.declaration);
        for (const [i, arg] of call.arguments.entries()) {
            if (!numberArray(checker, params[i]) || !numericView(checker, arg)) continue;
            if (!observed.has(signature.declaration)) observed.set(signature.declaration, new Set());
            observed.get(signature.declaration).add(i);
        }
    });
    const changes = [];
    const seen = new Set();
    for (const file of files) {
        walk(file, (method) => {
            if (!ts.isMethodDeclaration(method) || !method.body || !method.parameters.some((p) => numberArray(checker, p))) return;
            const siblings = [...relatedSignatures(method, checker)];
            if (siblings.some((s) => s.getSourceFile() !== file || (s !== method && s.body))) return;
            for (const i of new Set(siblings.flatMap((s) => [...(observed.get(s) ?? [])]))) {
                const inputs = siblings.map((s) => parameters(s)[i]);
                if (inputs.some((p) => seen.has(p) || !numberArray(checker, p)) || !readsOnly(checker, method, inputs[0])) continue;
                for (const p of inputs) seen.add(p);
                const edits = inputs.map((p) => [p.type.getStart(), p.type.end, 'ArrayLike<number>']);
                changes.push({ file, edits, name: 'numeric method input' });
            }
        });
    }
    return changes;
}

function compatible(checker, call, type) {
    if (!type || type !== type.getNonNullableType()) return false;
    const [signature, extra] = type.getCallSignatures();
    if (extra || !signature || signature.typeParameters || call.arguments.length < signature.minArgumentCount) return false;
    if (!ts.isExpressionStatement(call.parent)) {
        const expected = checker.getTypeAtLocation(call);
        const result = checker.getReturnTypeOfSignature(signature);
        if (expected !== result && !(expected.flags & ts.TypeFlags.Unknown)) return false;
    }
    return call.arguments.every((arg, i) => {
        const parameter = signature.parameters[i];
        return parameter && checker.isTypeAssignableTo(checker.getTypeAtLocation(arg), checker.getTypeOfSymbolAtLocation(parameter, arg));
    });
}

// Only consider immediate calls. Removing an assertion from an escaping
// callback could change its published overloads or an inferred return type.
export function methodCasts(program, files, trimOverloads = true) {
    const checker = program.getTypeChecker();
    const changes = [];
    calls(files, (call, member, cast, receiver, added) => {
        const file = call.getSourceFile();
        function remove(node) {
            if (/\/[*\/]/.test(file.text.slice(node.expression.end, node.end))) return;
            const base = ts.skipOuterExpressions(node.expression);
            const plain = ts.isIdentifier(base) || ts.isPropertyAccessExpression(base) || ts.isCallExpression(base);
            const grouped = plain && !ts.isOptionalChain(base) && ts.isParenthesizedExpression(node.parent);
            const edits = [[node.expression.end, node.end, '']];
            if (grouped) {
                edits.push([node.parent.getStart(), node.parent.getStart() + 1, ''], [node.parent.end - 1, node.parent.end, '']);
            }
            changes.push({ file, edits, name: 'direct method call', proven: true });
        }
        if (!cast) {
            if (!ts.isIntersectionTypeNode(receiver.type) && !ts.isTypeLiteralNode(receiver.type)) return;
            const original = checker.getTypeAtLocation(receiver.expression);
            if (compatible(checker, call, checker.getTypeOfPropertyOfType(original, member.name.text))) remove(receiver);
            return;
        }
        const original = checker.getTypeAtLocation(member);
        if (compatible(checker, call, original)) return remove(cast);
        // A still-required overload may contain a redundant indexed query.
        // Only drop the unused half when the added signature won resolution.
        // The compiler checks overlap of the remaining assertion in accept().
        if (!trimOverloads || !ts.isIndexedAccessTypeNode(cast.type.types[1])) return;
        if (checker.getResolvedSignature(call)?.declaration !== added) return;
        changes.push({ file, edits: [[cast.type.types[0].end, cast.end, '']], name: 'selected method overload' });
    });
    return changes;
}

function qualified(type, checker) {
    if (ts.isTypeQueryNode(type) && !type.typeArguments) return type.exprName.getText();
    if (ts.isTypeReferenceNode(type) && type.typeName.text === 'NonNullable' && type.typeArguments?.length === 1) {
        const [base] = type.typeArguments;
        const value = checker.getTypeFromTypeNode(base);
        if (value === value.getNonNullableType()) return qualified(base, checker);
    }
    if (!ts.isIndexedAccessTypeNode(type) || !ts.isLiteralTypeNode(type.indexType)) return;
    const key = type.indexType.literal;
    if (!ts.isStringLiteralLike(key) || !ts.isIdentifierText(key.text, ts.ScriptTarget.Latest)) return;
    const base = qualified(type.objectType, checker);
    if (base) return base + '.' + key.text;
}

// A constructor exposed as just "new (...) => T" loses the class prototype.
// Preserve it on exports used for method queries. The public signature stays
// the same. Remove the original assertion when the class is assignable.
export function classConstructors(program, files) {
    const checker = program.getTypeChecker();
    const changes = new Map();
    const local = new Set(files);
    for (const file of files) {
        walk(file, (node) => {
            if (
                !ts.isIndexedAccessTypeNode(node) ||
                !ts.isLiteralTypeNode(node.indexType) ||
                !ts.isStringLiteralLike(node.indexType.literal)
            )
                return;
            const owner = checker.getTypeFromTypeNode(node.objectType);
            const declaration = owner.getSymbol()?.valueDeclaration;
            if (
                !declaration ||
                changes.has(declaration) ||
                !ts.isVariableDeclaration(declaration) ||
                declaration.type ||
                !declaration.initializer
            )
                return;
            const source = declaration.getSourceFile();
            if (source === file || !local.has(source)) return;
            const cast = declaration.initializer;
            if (!ts.isAsExpression(cast) || !ts.isConstructorTypeNode(cast.type) || !ts.isIdentifier(cast.expression)) return;
            if (cast.type.typeParameters || cast.type.modifiers || checker.getTypeFromTypeNode(cast.type.type) !== owner) return;
            const impl = checker.getSymbolAtLocation(cast.expression)?.valueDeclaration;
            if (!impl || !ts.isClassDeclaration(impl) || impl.getSourceFile() !== source || impl.typeParameters) return;
            if (/\/[*\/]/.test(source.text.slice(declaration.name.end, cast.end))) return;
            const value = checker.getTypeAtLocation(cast.expression);
            const prototype = checker.getTypeOfPropertyOfType(value, 'prototype');
            if (!prototype || prototype.flags & ts.TypeFlags.Any || !checker.isTypeAssignableTo(prototype, owner)) return;
            const result = cast.type.type.getText();
            const params = cast.type.parameters.map((p) => p.getText()).join(', ');
            const type = '{ new (' + params + '): ' + result + '; readonly prototype: ' + result + ' }';
            const edit = checker.isTypeAssignableTo(value, checker.getTypeFromTypeNode(cast.type))
                ? [declaration.name.end, cast.end, ': ' + type + ' = ' + cast.expression.text]
                : [cast.type.getStart(), cast.type.end, type];
            changes.set(declaration, { file: source, edits: [edit], name: 'typed class constructor' });
        });
    }
    return [...changes.values()];
}

// A public class can expose a method whose parameters are private to its
// module. Refer to that method directly instead of spelling out its signature.
// For a merged implementation only use the local class if it inherits the
// exact same member. A bare construct signature has no typed prototype.
function prototypeMember(checker, node) {
    const owner = checker.getTypeFromTypeNode(node.objectType);
    const key = node.indexType.literal.text;
    if (!ts.isIdentifierText(key, ts.ScriptTarget.Latest) || owner.isUnionOrIntersection() || owner.typeArguments?.length) return;
    const member = owner.getProperty(key);
    const symbol = owner.getSymbol();
    if (!member || !symbol || !ts.isIdentifierText(symbol.name, ts.ScriptTarget.Latest)) return;
    let binding = checker.resolveName(symbol.name, node, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false);
    let dependency;
    if (!binding) {
        const cls = symbol.valueDeclaration;
        if (!cls || !ts.isClassDeclaration(cls) || cls.getSourceFile().isDeclarationFile) return;
        if (!(ts.getCombinedModifierFlags(cls) & ts.ModifierFlags.Export) || ts.getCombinedModifierFlags(cls) & ts.ModifierFlags.Default)
            return;
        if (checker.resolveName(symbol.name, node, ts.SymbolFlags.Type, false)) return;
        let path = relative(dirname(node.getSourceFile().fileName), cls.getSourceFile().fileName)
            .replaceAll('\\', '/')
            .replace(/\.ts$/, '');
        if (!path.startsWith('.')) path = './' + path;
        dependency = { path, name: symbol.name };
        binding = symbol;
    }
    const actual = binding.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(binding) : binding;
    if (actual !== symbol) return;
    let value = checker.getTypeOfSymbolAtLocation(binding, node);
    let name = symbol.name;
    const declaration = actual.valueDeclaration;
    if (
        declaration &&
        ts.isVariableDeclaration(declaration) &&
        declaration.getSourceFile() === node.getSourceFile() &&
        declaration.initializer
    ) {
        const impl = ts.skipOuterExpressions(declaration.initializer);
        if (
            ts.isIdentifier(impl) &&
            checker.getSymbolAtLocation(impl) === checker.resolveName(impl.text, node, ts.SymbolFlags.Value, true)
        ) {
            value = checker.getTypeAtLocation(impl);
            name = impl.text;
        }
    }
    const prototype = checker.getTypeOfPropertyOfType(value, 'prototype');
    if (!prototype || prototype.flags & ts.TypeFlags.Any) return;
    const inherited = prototype.getProperty(key);
    if (!inherited || (inherited !== member && (!member.valueDeclaration || member.valueDeclaration !== inherited.valueDeclaration)))
        return;
    const from = checker.getTypeOfPropertyOfType(prototype, key);
    const to = checker.getTypeFromTypeNode(node);
    if (!from || from.flags & ts.TypeFlags.Any || !checker.isTypeAssignableTo(from, to) || !checker.isTypeAssignableTo(to, from)) return;
    return { text: 'typeof ' + name + '.prototype.' + key, dependency };
}

function utility(node, name) {
    return ts.isTypeReferenceNode(node) && node.typeName.getText() === name && node.typeArguments?.length === 1;
}

// Rebind the receiver first. In particular, a polymorphic "this" on a
// worker can hide a field's declared class behind an indexed type.
export function memberReceivers(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        let end = 0;
        walk(file, (node) => {
            if (node.end <= end) return;
            // An earlier pass may already have supplied the final callable
            // signature. Check the outer assertion against the actual member.
            if (ts.isAsExpression(node) && ts.isFunctionTypeNode(node.type) && overload(node.expression)) {
                const inner = node.expression;
                if (ts.isIndexedAccessTypeNode(inner.type.types[1]) && !/\/[*\/]/.test(file.text.slice(inner.expression.end, inner.end))) {
                    end = inner.end;
                    changes.push({ file, edits: [[inner.expression.end, end, '']], name: 'redundant intermediate signature' });
                }
                return;
            }
            if (!ts.isIndexedAccessTypeNode(node) || !ts.isLiteralTypeNode(node.indexType)) return;
            if (!ts.isStringLiteralLike(node.indexType.literal)) return;
            if (!utility(node.parent, 'NonNullable') || !ts.isIndexedAccessTypeNode(node.parent.parent)) return;
            const path = qualified(node, checker);
            if (!path) return;
            end = node.end;
            changes.push({ file, edits: [[node.getStart(), end, 'typeof ' + path]], name: 'typed member receiver' });
        });
    }
    return changes;
}

// Type queries can only follow identifiers. Array elements and nullable
// receivers may still have a concrete, directly expressible member type.
export function memberQueries(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        let end = 0;
        walk(file, (node) => {
            if (node.end <= end || !ts.isIndexedAccessTypeNode(node) || !ts.isLiteralTypeNode(node.indexType)) return;
            if (!ts.isStringLiteralLike(node.indexType.literal)) return;
            const parent = node.parent;
            if (utility(parent, 'NonNullable')) {
                if (utility(parent.parent, 'ReturnType')) {
                    const result = checker.getTypeFromTypeNode(parent.parent);
                    if (
                        result.flags &
                        (ts.TypeFlags.String |
                            ts.TypeFlags.Number |
                            ts.TypeFlags.Boolean |
                            ts.TypeFlags.Void |
                            ts.TypeFlags.Undefined |
                            ts.TypeFlags.Null |
                            ts.TypeFlags.Unknown)
                    ) {
                        end = parent.parent.end;
                        changes.push({
                            file,
                            edits: [[parent.parent.getStart(), end, checker.typeToString(result)]],
                            name: 'method result type'
                        });
                        return;
                    }
                }
                const resolved = checker.getTypeFromTypeNode(parent);
                if (checker.isArrayType(resolved)) {
                    const name = checker.typeToString(resolved, node, ts.TypeFormatFlags.NoTruncation);
                    if (!/\b(?:any|import)\b|\[['"]/.test(name)) {
                        end = parent.end;
                        changes.push({ file, edits: [[parent.getStart(), end, name]], name: 'concrete array field' });
                        return;
                    }
                }
            }
            const path = qualified(node, checker);
            let text, dependency;
            if (path) text = 'typeof ' + path;
            else {
                let type = checker.getTypeFromTypeNode(node);
                // ReturnType of a generic lookup can erase its key. At the
                // call site the concrete member has already been resolved.
                if (type.flags & ts.TypeFlags.Any && ts.isIntersectionTypeNode(parent) && ts.isAsExpression(parent.parent)) {
                    const original = parent.parent.expression;
                    if (ts.isPropertyAccessExpression(original) && original.name.text === node.indexType.literal.text) {
                        type = checker.getTypeAtLocation(original);
                    }
                }
                const rendered = checker.typeToString(type, node, ts.TypeFormatFlags.NoTruncation);
                if (type.getCallSignatures().length || rendered.length > 180) ({ text, dependency } = prototypeMember(checker, node) ?? {});
                if (!text) {
                    if (rendered.length > 180 || /^(?:unknown|never)$|\b(?:any|import)\b|\[['"]/.test(rendered)) return;
                    text = '(' + rendered + ')';
                }
            }
            end = node.end;
            changes.push({ file, edits: [[node.getStart(), end, text]], dependency, name: 'member type query' });
        });
    }
    return changes;
}
