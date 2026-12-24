import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

const unwrap = ts.skipOuterExpressions;
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const declaration = (n, checker) => checker.getSymbolAtLocation(n)?.valueDeclaration;

// Only specialize a method that returns a dispatch through the same private
// table on every value path. Its own early null return applies to every key.
function lookup(method, checker, includeOverloads) {
    if (
        !method.body ||
        method.type?.kind !== K.UnknownKeyword ||
        !ts.isIdentifier(method.name) ||
        method.typeParameters ||
        method.parameters.some((p) => !ts.isIdentifier(p.name) || !p.type || p.initializer || p.dotDotDotToken || p.questionToken) ||
        (!includeOverloads && checker.getSymbolAtLocation(method.name)?.declarations?.length !== 1)
    )
        return;
    let target,
        invalid = false,
        nullable = false;
    walk(method.body, (n) => {
        if (!ts.isReturnStatement(n) || ts.findAncestor(n, ts.isFunctionLike) !== method) return;
        const expr = n.expression && unwrap(n.expression);
        if (expr?.kind === K.NullKeyword) {
            nullable = true;
            return;
        }
        if (!expr || !ts.isCallExpression(expr) || target) {
            invalid = true;
            return;
        }
        const member = unwrap(expr.expression);
        const access = ts.isPropertyAccessExpression(member) && unwrap(member.expression);
        if (
            !access ||
            !ts.isElementAccessExpression(access) ||
            !ts.isIdentifier(access.expression) ||
            !ts.isIdentifier(access.argumentExpression) ||
            expr.questionDotToken ||
            member.questionDotToken ||
            access.questionDotToken
        ) {
            invalid = true;
            return;
        }
        const table = declaration(access.expression, checker);
        const key = declaration(access.argumentExpression, checker);
        if (
            !table ||
            !ts.isVariableDeclaration(table) ||
            !(table.parent.flags & ts.NodeFlags.Const) ||
            !table.initializer ||
            table.getSourceFile() !== method.getSourceFile() ||
            !method.parameters.includes(key)
        ) {
            invalid = true;
            return;
        }
        const params = method.parameters.filter((p) => p !== key);
        if (
            params.length !== expr.arguments.length ||
            !expr.arguments.every((arg, i) => ts.isIdentifier(arg) && declaration(arg, checker) === params[i])
        ) {
            invalid = true;
            return;
        }
        target = { table, key, name: member.name.text, params, method };
    });
    if (target && !invalid) return { ...target, nullable };
}

// Follow a single adjacent definition. An untyped temporary may be shared
// by many registrations, so use the concrete producer at this exact write.
function producer(write, checker) {
    const value = unwrap(write.right);
    if (!ts.isIdentifier(value)) return value;
    const stmt = write.parent;
    if (!ts.isExpressionStatement(stmt) || !(ts.isBlock(stmt.parent) || ts.isSourceFile(stmt.parent))) return;
    const previous = stmt.parent.statements[stmt.parent.statements.indexOf(stmt) - 1];
    const decl = declaration(value, checker);
    if (!previous || !decl) return;
    if (ts.isVariableDeclaration(decl) && decl.parent.parent === previous && decl.initializer) return unwrap(decl.initializer);
    if (
        ts.isExpressionStatement(previous) &&
        assignment(previous.expression) &&
        ts.isIdentifier(previous.expression.left) &&
        declaration(previous.expression.left, checker) === decl
    )
        return unwrap(previous.expression.right);
}

function literalKey(key, checker) {
    if (ts.isNumericLiteral(key) || ts.isStringLiteral(key)) return { key, id: key.text };
    if (!ts.isPropertyAccessExpression(key) && !ts.isIdentifier(key)) return;
    const type = checker.getTypeAtLocation(key);
    if (type.isStringLiteral() || type.isNumberLiteral()) return { key, id: String(type.value) };
    const field = declaration(key, checker);
    if (!field || !ts.isPropertyAssignment(field) || !(ts.isNumericLiteral(field.initializer) || ts.isStringLiteral(field.initializer)))
        return;
    return { key, id: field.initializer.text, field };
}

function registry(target, checker) {
    const { table } = target;
    const values = new Map();
    let invalid = false;
    const array = unwrap(table.initializer);
    if (!(
        (ts.isArrayLiteralExpression(array) && !array.elements.length) ||
        (ts.isNewExpression(array) &&
            ts.isIdentifier(array.expression) &&
            array.expression.text === 'Array' &&
            (array.arguments?.length ?? 0) <= 1)
    ))
        return [];
    walk(table.getSourceFile(), (n) => {
        if (!ts.isIdentifier(n) || n === table.name || n.text !== table.name.text) return;
        const symbol = ts.isShorthandPropertyAssignment(n.parent)
            ? checker.getShorthandAssignmentValueSymbol(n.parent)
            : checker.getSymbolAtLocation(n);
        if (symbol?.valueDeclaration !== table) return;
        const access = n.parent;
        if (ts.isPropertyAccessExpression(access) && access.name.text === 'length' && !ts.isAssignmentTarget(access)) return;
        if (!ts.isElementAccessExpression(access) || access.expression !== n) {
            invalid = true;
            return;
        }
        let lhs = access;
        while (ts.isAsExpression(lhs.parent) || ts.isParenthesizedExpression(lhs.parent) || ts.isNonNullExpression(lhs.parent))
            lhs = lhs.parent;
        const write = lhs.parent;
        if (ts.isPropertyAccessExpression(write) && (ts.isAssignmentTarget(write) || ts.isDeleteExpression(write.parent))) invalid = true;
        if (!ts.isAssignmentTarget(lhs) && !ts.isDeleteExpression(write)) return;
        if (!assignment(write) || write.left !== lhs) {
            invalid = true;
            return;
        }
        const entry = literalKey(access.argumentExpression, checker);
        if (!entry) {
            invalid = true;
            return;
        }
        const source = producer(write, checker);
        if (values.has(entry.id) || !source || !(ts.isCallExpression(source) || ts.isNewExpression(source))) values.set(entry.id, null);
        else values.set(entry.id, { ...entry, source });
    });
    return invalid ? [] : [...values.values()].filter(Boolean);
}

// Changing the key or replacing one of its owners would redirect the
// lookup. Check the declaration identity across imported aliases.
function stable(entries, files, checker) {
    const declarations = new Set();
    for (const { key } of entries) {
        let value = key;
        while (ts.isPropertyAccessExpression(value)) {
            const decl = declaration(value.name, checker);
            if (decl) declarations.add(decl);
            value = value.expression;
        }
        if (ts.isIdentifier(value)) {
            let symbol = checker.getSymbolAtLocation(value);
            if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            const root = symbol?.valueDeclaration;
            if (!root || (ts.isVariableDeclaration(root) && !(root.parent.flags & ts.NodeFlags.Const))) return false;
        }
    }
    if (!declarations.size) return true;
    const names = new Set([...declarations].map((d) => d.name?.text));
    let safe = true;
    for (const file of files) {
        walk(file, (n) => {
            if (!ts.isPropertyAccessExpression(n) || !names.has(n.name.text)) return;
            if ((ts.isAssignmentTarget(n) || ts.isDeleteExpression(n.parent)) && declarations.has(declaration(n.name, checker)))
                safe = false;
        });
        if (!safe) return false;
    }
    return true;
}

function* lookups(files, checker, includeOverloads = false) {
    for (const file of files) {
        if (!file.text.includes('unknown')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            for (const member of cls.members) {
                if (!ts.isMethodDeclaration(member)) continue;
                const target = lookup(member, checker, includeOverloads);
                if (!target) continue;
                const entries = registry(target, checker);
                if (entries.length && stable(entries, files, checker)) yield { ...target, entries, file };
            }
        }
    }
}

function result(source, target, checker, includeMerged = false) {
    const type = checker.getTypeAtLocation(source);
    const fn = checker.getTypeOfPropertyOfType(type, target.name);
    const [signature, extra] = fn?.getCallSignatures() ?? [];
    if (!signature || extra || signature.parameters.length !== target.params.length) return;
    const ret = signature.getReturnType();
    const item = checker.getNonNullableType(ret);
    const symbol = item.getSymbol();
    const definition = includeMerged
        ? symbol?.declarations?.find((d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d))
        : (symbol?.valueDeclaration ?? symbol?.declarations?.[0]);
    if (
        !definition ||
        !(ts.isClassDeclaration(definition) || ts.isInterfaceDeclaration(definition)) ||
        !definition.name ||
        definition.typeParameters ||
        definition.getSourceFile().isDeclarationFile
    )
        return;
    return {
        definition,
        signature,
        nullable: target.nullable || (ret.isUnion() && ret.types.some((t) => t.flags & ts.TypeFlags.Null)),
        optional: ret.isUnion() && ret.types.some((t) => t.flags & ts.TypeFlags.Undefined)
    };
}

// When an options callback also accepts the generic list, inference can
// stop at the type parameter's constraint. Use the callback's actual class
// only when the options signature returns the factory parameter directly.
function factoryType(call, checker) {
    if (!ts.isCallExpression(call) || call.typeArguments?.length || !ts.isIdentifier(call.expression)) return;
    const signature = checker.getResolvedSignature(call)?.declaration;
    if (signature?.typeParameters?.length !== 1) return;
    const parameter = signature.typeParameters[0];
    const types = new Map();
    for (const obj of call.arguments) {
        if (!ts.isObjectLiteralExpression(obj)) continue;
        const options = checker.getContextualType(obj);
        for (const p of obj.properties) {
            if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name)) continue;
            const callback = options?.getProperty(p.name.text)?.valueDeclaration?.type;
            if (
                !callback ||
                !ts.isFunctionTypeNode(callback) ||
                !ts.isTypeReferenceNode(callback.type) ||
                !checker.getSymbolAtLocation(callback.type.typeName)?.declarations?.includes(parameter)
            )
                continue;
            const fn = unwrap(p.initializer);
            if (!ts.isArrowFunction(fn) || !ts.isNewExpression(fn.body) || !ts.isIdentifier(fn.body.expression)) return;
            const type = checker.getTypeAtLocation(fn.body);
            const cls = type.getSymbol()?.valueDeclaration;
            if (!cls || !ts.isClassDeclaration(cls) || cls.typeParameters) return;
            types.set(cls, { definition: cls, name: fn.body.expression.text });
        }
    }
    if (types.size === 1) return [...types.values()][0];
}

export function lookupKeys(program, files) {
    const checker = program.getTypeChecker();
    const edits = new Map();
    for (const target of lookups(files, checker)) {
        const excluded = incompatible(target, files, checker);
        for (const { source, field, id } of target.entries) {
            if (!result(source, target, checker)) {
                const type = factoryType(source, checker);
                if (!type) continue;
                edits.set(source, [source.expression.end, source.expression.end, '<' + type.name + '>']);
            }
            if (field && !excluded.has(id)) edits.set(field, [field.initializer.end, field.initializer.end, ' as const']);
        }
    }
    return [...edits].map(([n, edit]) => ({ file: n.getSourceFile(), edits: [edit] }));
}

function importResult(definition, target, checker, dependencies) {
    const name = definition.name.text;
    const file = definition.getSourceFile();
    const existing = checker.resolveName(name, target.method, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
    if (existing) {
        const symbol = existing.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing;
        if (symbol.declarations?.includes(definition)) return name;
        return;
    }
    if (
        file === target.file ||
        !definition.modifiers?.some((m) => m.kind === K.ExportKeyword) ||
        definition.modifiers?.some((m) => m.kind === K.DefaultKeyword)
    )
        return;
    let path = relative(dirname(target.file.fileName), file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
    if (!path.startsWith('.')) path = './' + path;
    if (dependencies.has(name) && dependencies.get(name).path !== path) return;
    dependencies.set(name, { path, name });
    return name;
}

// A caller may rely on an existing structural view of the lookup, including
// a narrower callback result. Retain the general overload for that key until
// its use and the concrete declaration agree.
function incompatible(target, files, checker) {
    const excluded = new Set();
    const entries = new Map(target.entries.map((e) => [e.id, result(e.source, target, checker) ?? factoryType(e.source, checker)]));
    for (const file of files) {
        if (!file.text.includes(target.method.name.text)) continue;
        walk(file, (n) => {
            if (!ts.isAsExpression(n)) return;
            let call = unwrap(n.expression);
            if (ts.isIdentifier(call)) {
                const decl = declaration(call, checker);
                if (!decl || !ts.isVariableDeclaration(decl) || !decl.initializer) return;
                call = unwrap(decl.initializer);
            }
            if (
                !ts.isCallExpression(call) ||
                !ts.isPropertyAccessExpression(call.expression) ||
                call.expression.name.text !== target.method.name.text ||
                checker.getResolvedSignature(call)?.declaration !== target.method
            )
                return;
            const arg = call.arguments[target.method.parameters.indexOf(target.key)];
            const id = arg && literalKey(arg, checker)?.id;
            const row = entries.get(id);
            if (!row || excluded.has(id)) return;
            const actual = checker.getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(row.definition.name));
            const expected = checker.getTypeFromTypeNode(n.type);
            if (!ts.isIntersectionTypeNode(n.type)) {
                if (!checker.isTypeAssignableTo(actual, expected) && !checker.isTypeAssignableTo(expected, actual)) excluded.add(id);
                return;
            }
            for (const prop of expected.getProperties()) {
                const signature = checker.getTypeOfPropertyOfType(expected, prop.name)?.getCallSignatures()[0];
                const source = checker.getTypeOfPropertyOfType(actual, prop.name)?.getCallSignatures()[0];
                if (source && signature && !checker.isTypeAssignableTo(source.getReturnType(), signature.getReturnType())) excluded.add(id);
            }
        });
    }
    return excluded;
}

export function lookupSignature(target, entry, row, name, checker) {
    const { method, file } = target;
    const { key, source } = entry;
    const head = file.text.slice(method.getStart(), method.name.end);
    const params = method.parameters.map((p) => {
        let type = p.type.getText();
        if (p === target.key) type = (ts.isNumericLiteral(key) || ts.isStringLiteral(key) ? '' : 'typeof ') + key.getText();
        else if (p.type.kind === K.UnknownKeyword) {
            const param = row.signature.parameters[target.params.indexOf(p)];
            const input = checker.getTypeOfSymbolAtLocation(param, source);
            if (input.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean)) type = checker.typeToString(input);
        }
        return p.name.text + ': ' + type;
    });
    return head + '(' + params.join(', ') + '): ' + name + (row.nullable ? ' | null' : '') + (row.optional ? ' | undefined' : '') + ';';
}

export function lookupResults(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const target of lookups(files, checker)) {
        const { method, file } = target;
        const overloads = [];
        const dependencies = new Map();
        const start = method.getStart();
        const excluded = incompatible(target, files, checker);
        for (const entry of target.entries) {
            const { source, field, id } = entry;
            if (field || excluded.has(id)) continue;
            const row = result(source, target, checker);
            if (!row) continue;
            const name = importResult(row.definition, target, checker, dependencies);
            if (!name) continue;
            overloads.push(lookupSignature(target, entry, row, name, checker));
        }
        if (!overloads.length) continue;
        overloads.push(file.text.slice(start, method.type.end) + ';');
        const comments = (ts.getLeadingCommentRanges(file.text, method.pos) ?? [])
            .map((r) => file.text.slice(r.pos, r.end) + '\n')
            .join('');
        const insert = overloads.map((line) => line + '\n\n' + comments).join('');
        changes.push({ file, edits: [[start, start, insert]], dependencies: [...dependencies.values()] });
    }
    return changes;
}

// Late callers can refine an existing overload set once their actual
// producers have been recovered. Reuse the same registry and key checks.
export { lookups, literalKey, importResult };
export const lookupResult = (source, target, checker) => result(source, target, checker, true);
