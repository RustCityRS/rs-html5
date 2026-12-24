import { K, ts, walk } from './compiler.mjs';
import { importResult } from './lookup-results.mjs';

const raw = ts.skipOuterExpressions;
const replace = (n, text) => [n.getStart(), n.end, text];
const symbol = (n, checker) => checker.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n);
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const missing = (n) => ts.isIdentifier(n) && n.text === 'undefined';
const reference = (t, name) =>
    t && ts.isTypeReferenceNode(t) && ts.isIdentifier(t.typeName) && t.typeName.text === name && !t.typeArguments;

// Follow a const alias only. A reassigned array or a second independent
// store is not evidence about this collection's element type.
function storage(n, field, checker) {
    if (ts.isIdentifier(n)) {
        const decl = symbol(n, checker)?.valueDeclaration;
        if (decl && ts.isVariableDeclaration(decl) && decl.parent.flags & ts.NodeFlags.Const && decl.initializer) n = decl.initializer;
    }
    return ts.isPropertyAccessExpression(n) && symbol(n, checker)?.valueDeclaration === field;
}

function reader(fn, field, known, checker) {
    let valid = true,
        read = false;
    walk(fn.body, (n) => {
        if (!ts.isReturnStatement(n) || ts.findAncestor(n, ts.isFunctionLike) !== fn) return;
        let value = n.expression;
        if (!value || missing(value)) return;
        if (ts.isIdentifier(value)) {
            const decl = symbol(value, checker)?.valueDeclaration;
            if (decl && ts.isVariableDeclaration(decl) && decl.parent.flags & ts.NodeFlags.Const && decl.initializer)
                value = decl.initializer;
        }
        if (ts.isElementAccessExpression(value) && storage(value.expression, field, checker)) read = true;
        else if (ts.isCallExpression(value) && known.has(checker.getResolvedSignature(value)?.declaration)) read = true;
        else valid = false;
    });
    return valid && read;
}

function collection(cls, checker) {
    if (cls.typeParameters || !cls.name || cls.heritageClauses) return;
    const [field, extra] = cls.members.filter(
        (m) => ts.isPropertyDeclaration(m) && m.type && ts.isArrayTypeNode(m.type) && m.type.elementType.kind === K.UnknownKeyword
    );
    if (!field || extra) return;
    const methods = cls.members.filter((m) => ts.isMethodDeclaration(m) && m.body);
    const inserts = new Set();
    const initial = [];
    const functions = [...methods];
    const file = cls.getSourceFile();
    const name = cls.name.text;
    let valid = true;
    walk(cls, (n) => {
        if (
            assign(n) &&
            ts.isPropertyAccessExpression(n.left) &&
            storage(n.left, field, checker) &&
            ts.isConstructorDeclaration(ts.findAncestor(n, ts.isFunctionLike) ?? cls)
        ) {
            const v = n.right;
            if (
                ts.isNewExpression(v) &&
                v.expression.getText() === 'Array' &&
                v.typeArguments?.[0]?.kind === K.UnknownKeyword &&
                v.arguments?.length <= 1
            )
                initial.push(v.typeArguments[0]);
            else if (ts.isArrayLiteralExpression(v) && !v.elements.length) initial.push(null);
            else valid = false;
        }
        if (
            !ts.isCallExpression(n) ||
            !ts.isPropertyAccessExpression(n.expression) ||
            n.expression.name.text !== 'push' ||
            !storage(n.expression.expression, field, checker)
        )
            return;
        const fn = ts.findAncestor(n, ts.isFunctionLike);
        const [arg, other] = n.arguments;
        if (
            !methods.includes(fn) ||
            !arg ||
            other ||
            !ts.isIdentifier(arg) ||
            fn.parameters.length !== 1 ||
            fn.parameters[0].type?.kind !== K.UnknownKeyword ||
            symbol(arg, checker)?.valueDeclaration !== fn.parameters[0]
        ) {
            valid = false;
            return;
        }
        inserts.add(fn);
    });
    if (!valid || initial.length !== 1 || !inserts.size) return;
    // Some removals share a file-local helper that swaps a slot with
    // the last item. Its return must carry the same undefined sentinel.
    for (const stmt of file.statements) {
        if (!ts.isVariableStatement(stmt) || stmt.modifiers) continue;
        for (const d of stmt.declarationList.declarations) {
            const fn = d.initializer;
            if (
                fn &&
                ts.isArrowFunction(fn) &&
                !fn.typeParameters &&
                ts.isBlock(fn.body) &&
                fn.parameters.some((p) => reference(p.type, name))
            )
                functions.push(fn);
        }
    }
    const reads = new Set();
    for (let size = -1; size !== reads.size;) {
        size = reads.size;
        for (const fn of functions) {
            if (!reads.has(fn) && reader(fn, field, reads, checker)) {
                reads.add(fn);
                if (ts.isMethodDeclaration(fn)) for (const d of symbol(fn.name, checker)?.declarations ?? []) reads.add(d);
            }
        }
    }
    if (![...reads].some(ts.isMethodDeclaration)) return;
    const edits = [[cls.name.end, cls.name.end, '<T = unknown>'], replace(field.type, '(T | undefined)[]')];
    if (initial[0]) edits.push(replace(initial[0], 'T | undefined'));
    for (const fn of inserts) edits.push(replace(fn.parameters[0].type, 'T'));
    for (const fn of reads) {
        if (fn.type?.kind === K.UnknownKeyword) edits.push(replace(fn.type, 'T | undefined'));
        if (ts.isArrowFunction(fn)) edits.push([fn.getStart(), fn.getStart(), '<T,>']);
        for (const p of fn.parameters) if (reference(p.type, name)) edits.push([p.type.end, p.type.end, '<T>']);
    }
    for (const stmt of file.statements) {
        if (ts.isTypeAliasDeclaration(stmt) && !stmt.typeParameters && reference(stmt.type, name))
            edits.push([stmt.name.end, stmt.name.end, '<T = unknown>'], [stmt.type.end, stmt.type.end, '<T>']);
        if (!ts.isVariableStatement(stmt)) continue;
        for (const d of stmt.declarationList.declarations) {
            const fn = d.initializer;
            if (!fn || !ts.isFunctionExpression(fn) || !fn.name || fn.typeParameters || fn.body.statements.length !== 1) continue;
            const s = fn.body.statements[0];
            if (
                !ts.isReturnStatement(s) ||
                !s.expression ||
                !ts.isNewExpression(s.expression) ||
                s.expression.typeArguments ||
                s.expression.expression.getText() !== name
            )
                continue;
            edits.push([fn.name.end, fn.name.end, '<T = unknown>'], [s.expression.expression.end, s.expression.expression.end, '<T>']);
        }
    }
    return { file, edits };
}

export function collectionTypes(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes('unknown[]') || !file.text.includes('.push(') || !file.text.includes('return undefined')) continue;
        for (const cls of file.statements)
            if (ts.isClassDeclaration(cls)) {
                const change = collection(cls, checker);
                if (change) groups.push(change);
            }
    }
    return groups;
}
// Read the declarations again after the storage pass, so every instantiated
// method is linked to its owner even when an import was renamed.
function layouts(files) {
    const result = new Map();
    for (const file of files) {
        if (!file.text.includes('.push(')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || cls.typeParameters?.length !== 1 || cls.typeParameters[0].default?.kind !== K.UnknownKeyword)
                continue;
            const key = cls.typeParameters[0].name.text;
            const element = (t) => {
                while (ts.isParenthesizedTypeNode(t)) t = t.type;
                return (
                    ts.isUnionTypeNode(t) &&
                    t.types.length === 2 &&
                    t.types.some((p) => reference(p, key)) &&
                    t.types.some((p) => p.kind === K.UndefinedKeyword)
                );
            };
            if (
                !cls.members.some((m) => ts.isPropertyDeclaration(m) && m.type && ts.isArrayTypeNode(m.type) && element(m.type.elementType))
            )
                continue;
            const reads = new Set(),
                writes = new Set();
            for (const m of cls.members) {
                if (!ts.isMethodDeclaration(m) || !ts.isIdentifier(m.name)) continue;
                if (m.type && element(m.type)) reads.add(m.name.text);
                if (m.body && m.parameters.length === 1 && reference(m.parameters[0].type, key) && m.body.getText().includes('.push('))
                    writes.add(m.name.text);
            }
            if (writes.size && reads.size) result.set(cls, { reads, writes });
        }
    }
    return result;
}

function element(value, checker) {
    const type = checker.getTypeAtLocation(value);
    if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never | ts.TypeFlags.Void)) return;
    if (type.flags & ts.TypeFlags.NumberLike) return { text: 'number' };
    if (type.flags & ts.TypeFlags.StringLike) return { text: 'string' };
    if (type.flags & ts.TypeFlags.BooleanLike) return { text: 'boolean' };
    if (value.kind === K.ThisKeyword) {
        const def = ts.findAncestor(value, ts.isClassDeclaration);
        if (def?.name && !def.typeParameters) return { def };
    }
    if (ts.isCallExpression(value) && ts.isIdentifier(value.expression)) {
        let s = checker.getSymbolAtLocation(value.expression);
        if (s?.flags & ts.SymbolFlags.Alias) s = checker.getAliasedSymbol(s);
        const alias = s?.declarations?.find(ts.isTypeAliasDeclaration);
        if (alias && !alias.typeParameters && checker.getDeclaredTypeOfSymbol(s) === type) return { def: alias };
    }
    const symbol = type.aliasSymbol ?? type.getSymbol();
    const def = symbol?.declarations?.find((d) => ts.isClassDeclaration(d) || ts.isTypeAliasDeclaration(d) || ts.isInterfaceDeclaration(d));
    if (!def?.name || def.typeParameters || def.getSourceFile().isDeclarationFile) return;
    return { def };
}

function sourceArguments(param, files, checker) {
    const fn = param.parent;
    if (!ts.isMethodDeclaration(fn) || !ts.isIdentifier(fn.name) || !fn.body || param.type?.kind !== K.UnknownKeyword) return;
    const index = fn.parameters.indexOf(param),
        values = [];
    let valid = true;
    for (const file of files) {
        if (!file.text.includes(fn.name.text)) continue;
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || n.text !== fn.name.text || n === fn.name || symbol(n, checker)?.valueDeclaration !== fn) return;
            const call = n.parent.parent;
            if (
                !ts.isPropertyAccessExpression(n.parent) ||
                !ts.isCallExpression(call) ||
                call.expression !== n.parent ||
                !call.arguments[index]
            )
                valid = false;
            else values.push(call.arguments[index]);
        });
    }
    if (valid && values.length) return values;
}

// Removing a coercion from an iterator is safe only with the original
// end-of-iteration test. Never narrow the end sentinel to the item type.
function guard(decl, checker) {
    const loop = decl.parent.parent;
    if (!ts.isForStatement(loop) || !loop.condition) return false;
    const test = ts.skipParentheses(loop.condition);
    return (
        ts.isBinaryExpression(test) &&
        [K.ExclamationEqualsToken, K.ExclamationEqualsEqualsToken].includes(test.operatorToken.kind) &&
        ((missing(test.right) && symbol(test.left, checker)?.valueDeclaration === decl) ||
            (missing(test.left) && symbol(test.right, checker)?.valueDeclaration === decl))
    );
}

function forwards(call, type, checker, edits) {
    const key = call.expression.name.text;
    const [sig, extra] = checker.getTypeOfPropertyOfType(type, key)?.getCallSignatures() ?? [];
    if (!sig || extra || sig.typeParameters) return;
    for (const [i, arg] of call.arguments.entries()) {
        if (!ts.isIdentifier(arg) || !sig.parameters[i]) continue;
        const input = symbol(arg, checker)?.valueDeclaration;
        if (!input || !ts.isParameter(input) || input.type?.kind !== K.UnknownKeyword || !ts.isMethodDeclaration(input.parent)) continue;
        const result = checker.getTypeOfSymbolAtLocation(sig.parameters[i], call);
        const element = checker.isArrayType(result) ? result.getNumberIndexType() : result;
        if (element?.flags & (ts.TypeFlags.Number | ts.TypeFlags.Boolean | ts.TypeFlags.String)) {
            const value = checker.typeToString(result, input);
            if (!edits.has(input)) edits.set(input, replace(input.type, value));
        }
    }
}

// A guard often exposes a value that was previously described only
// by a few getters. Resolve a scalar getter through its backing field
// and constructor only if an independent consuming signature requires
// the very same scalar. A disagreement blocks the whole field change.
function contract(item, decl, consumer, checker, contracts) {
    const init = decl.initializer;
    if (!init || !ts.isAsExpression(init) || !ts.isTypeLiteralNode(init.type)) return;
    for (const m of init.type.members) {
        if (!m.name || !m.type || !ts.isFunctionTypeNode(m.type) || m.type.parameters.length) continue;
        const key = m.name.getText();
        const [required, extra] = checker.getTypeOfPropertyOfType(consumer, key)?.getCallSignatures() ?? [];
        if (!required || extra || required.parameters.length) continue;
        const type = required.getReturnType();
        if (
            !(type.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean)) ||
            type !== checker.getTypeFromTypeNode(m.type.type)
        )
            continue;
        const method = item.getProperty(key)?.valueDeclaration;
        if (!method || !ts.isMethodDeclaration(method) || method.type?.kind !== K.UnknownKeyword || method.body?.statements.length !== 1)
            continue;
        const ret = method.body.statements[0];
        if (
            !ts.isReturnStatement(ret) ||
            !ret.expression ||
            !ts.isPropertyAccessExpression(ret.expression) ||
            ret.expression.expression.kind !== K.ThisKeyword
        )
            continue;
        const field = symbol(ret.expression, checker)?.valueDeclaration;
        if (
            !field ||
            !ts.isPropertyDeclaration(field) ||
            field.parent !== method.parent ||
            field.type?.kind !== K.UnknownKeyword ||
            field.initializer
        )
            continue;
        const assignments = [];
        walk(field.parent, (n) => {
            if (assign(n) && ts.isPropertyAccessExpression(n.left) && symbol(n.left, checker)?.valueDeclaration === field)
                assignments.push(n);
        });
        const [write, other] = assignments;
        if (!write || other || !ts.isPropertyAccessExpression(write.right) || !ts.isIdentifier(write.right.expression)) continue;
        const input = symbol(write.right.expression, checker)?.valueDeclaration;
        if (!input || !ts.isParameter(input) || !ts.isConstructorDeclaration(input.parent)) continue;
        const p = input.parent.parameters.indexOf(input);
        const overloads = field.parent.members.filter(ts.isConstructorDeclaration);
        const annotations = overloads.map((ctor) => {
            const shape = ctor.parameters[p]?.type;
            return shape && ts.isTypeLiteralNode(shape) && shape.members.find((m) => m.name?.getText() === write.right.name.text)?.type;
        });
        if (annotations.some((t) => !t || t.kind !== K.UnknownKeyword)) continue;
        const text = checker.typeToString(type);
        if (contracts.has(field) && contracts.get(field)?.text !== text) contracts.set(field, null);
        else
            contracts.set(field, {
                text,
                file: field.getSourceFile(),
                edits: [field.type, method.type, ...annotations].map((t) => replace(t, text))
            });
    }
}

function bindings(file, layouts, files, checker, contracts) {
    const owners = new Map(),
        writes = new Map(),
        calls = [],
        returns = [],
        invocations = [];
    const link = (symbol, expr) => {
        if (!symbol) return;
        if (!writes.has(symbol)) writes.set(symbol, []);
        writes.get(symbol).push(expr);
        if (!(ts.isNewExpression(expr) || ts.isCallExpression(expr)) || expr.typeArguments || !ts.isIdentifier(expr.expression)) return;
        const cls = checker.getTypeAtLocation(expr).getSymbol()?.valueDeclaration;
        const model = layouts.get(cls);
        if (!model) return;
        if (ts.isCallExpression(expr) && !checker.getResolvedSignature(expr)?.declaration?.typeParameters?.length) return;
        const decl = symbol.valueDeclaration;
        if (!decl || decl.getSourceFile() !== file || !(ts.isVariableDeclaration(decl) || ts.isPropertyDeclaration(decl))) return;
        owners.set(symbol, { decl, expr, model, inputs: [], readers: new Set(), edges: new Set(), types: new Map(), edits: new Map() });
    };
    walk(file, (n) => {
        if ((ts.isVariableDeclaration(n) || ts.isPropertyDeclaration(n)) && n.initializer) link(symbol(n.name, checker), n.initializer);
        if (assign(n) && (ts.isIdentifier(n.left) || ts.isPropertyAccessExpression(n.left))) link(symbol(n.left, checker), n.right);
        if (ts.isCallExpression(n)) {
            if (ts.isPropertyAccessExpression(n.expression)) calls.push(n);
            invocations.push(n);
        }
        if (ts.isReturnStatement(n) && n.expression) returns.push(n);
    });
    if (!owners.size) return [];
    // Reject untracked writing aliases. A typed iterator can be exposed
    // by a getter, but a loose callback could insert unrelated values.
    walk(file, (n) => {
        if (!ts.isIdentifier(n) && !ts.isPrivateIdentifier(n)) return;
        const origin = owners.get(symbol(n, checker));
        if (!origin || n === origin.decl.name) return;
        const use = ts.isPropertyAccessExpression(n.parent) && n.parent.name === n ? n.parent : n;
        const p = use.parent;
        if (ts.isPropertyAccessExpression(p) && p.expression === use) {
            if (origin.model.writes.has(p.name.text) && !(ts.isCallExpression(p.parent) && p.parent.expression === p))
                origin.invalid = true;
            return;
        }
        if (assign(p) && p.left === use) return;
        if (ts.isReturnStatement(p) && p.expression === use && ts.isMethodDeclaration(ts.findAncestor(p, ts.isFunctionLike) ?? file))
            return;
        if (assign(p) && p.right === use && ts.isIdentifier(p.left)) {
            const alias = symbol(p.left, checker);
            // A cursor which only removes its current item cannot add
            // values of a different type to its source.
            let readonly = true;
            walk(file, (ref) => {
                if (!ts.isIdentifier(ref) || ref.text !== p.left.text || symbol(ref, checker) !== alias) return;
                if (ref === alias.valueDeclaration?.name || (assign(ref.parent) && ref.parent.left === ref)) return;
                const v = ts.isNonNullExpression(ref.parent) ? ref.parent : ref;
                if (!ts.isPropertyAccessExpression(v.parent) || origin.model.writes.has(v.parent.name.text)) readonly = false;
            });
            if (readonly) return;
        }
        if (ts.isQualifiedName(p) || ts.isTypeQueryNode(p)) return;
        origin.invalid = true;
    });
    const owner = (n) => owners.get(symbol(n, checker));
    for (const call of calls) {
        const access = call.expression;
        const group = owner(access.expression);
        if (group && group.model.writes.has(access.name.text)) {
            if (call.arguments.length !== 1) group.invalid = true;
            else group.inputs.push(call.arguments[0]);
        }
    }
    for (const ret of returns) {
        const group = owner(ret.expression);
        if (!group) continue;
        const member = ts.findAncestor(ret, ts.isFunctionLike);
        if (
            member &&
            ts.isMethodDeclaration(member) &&
            member.body.statements.length === 1 &&
            member.type &&
            ts.isTypeReferenceNode(member.type) &&
            !member.type.typeArguments
        )
            group.edits.set(member.type, (name) => [member.type.end, member.type.end, '<' + name + '>']);
    }
    function concrete(group, n) {
        const evidence = element(n, checker);
        if (!evidence) group.invalid = true;
        else group.types.set(evidence.def ?? evidence.text, evidence);
    }
    function trace(group, n, seen) {
        const value = raw(n);
        if (missing(value)) return;
        if (ts.isCallExpression(value) && ts.isPropertyAccessExpression(value.expression)) {
            const from = owner(value.expression.expression);
            if (from && from.model.reads.has(value.expression.name.text)) {
                group.edges.add(from);
                from.edges.add(group);
                return;
            }
        }
        if (!ts.isIdentifier(value)) return concrete(group, value);
        const s = symbol(value, checker),
            decl = s?.valueDeclaration;
        if (!decl) return concrete(group, value);
        if (seen.has(decl)) return;
        seen.add(decl);
        if (ts.isParameter(decl)) {
            const args = sourceArguments(decl, files, checker);
            if (!args) return concrete(group, value);
            for (const arg of args) concrete(group, arg);
            group.edits.set(decl, (name) => replace(decl.type, name));
            return;
        }
        if (!ts.isVariableDeclaration(decl) || !writes.has(s)) return concrete(group, value);
        const inputs = writes.get(s);
        const typed = element(value, checker);
        const iterated = inputs.every((input) => {
            const n = raw(input);
            return (
                ts.isCallExpression(n) &&
                ts.isPropertyAccessExpression(n.expression) &&
                owner(n.expression.expression)?.model.reads.has(n.expression.name.text)
            );
        });
        if (iterated && guard(decl, checker)) {
            group.readers.add(decl);
            if (decl.type) group.edits.set(decl, () => [decl.name.end, decl.type.end, '']);
            for (const input of inputs) if (ts.isAsExpression(input)) group.edits.set(input, () => [input.expression.end, input.end, '']);
        } else if (typed) return concrete(group, value);
        for (const input of inputs) {
            trace(group, input, seen);
            if (ts.isAsExpression(input) && ts.isUnionTypeNode(input.type) && input.type.types.some(ts.isTypeLiteralNode))
                group.edits.set(input, () => [input.expression.end, input.end, '']);
        }
        if (
            decl.type &&
            ts.isUnionTypeNode(decl.type) &&
            decl.type.types.some(ts.isTypeLiteralNode) &&
            decl.type.types.some((t) => t.kind === K.UndefinedKeyword)
        )
            group.edits.set(decl, (name) => replace(decl.type, name + ' | undefined'));
    }
    for (const [s, group] of owners) {
        if (writes.get(s).length !== 1) group.invalid = true;
        for (const input of group.inputs) trace(group, input, new Set());
    }
    const groups = [],
        seen = new Set();
    for (const root of owners.values()) {
        if (seen.has(root)) continue;
        const related = new Set([root]),
            types = new Map();
        for (const g of related) {
            seen.add(g);
            for (const other of g.edges) related.add(other);
            for (const [k, t] of g.types) types.set(k, t);
        }
        if (types.size !== 1 || [...related].some((g) => g.invalid || !g.inputs.length)) continue;
        const { text, def } = types.values().next().value;
        const deps = new Map();
        const name = text ?? importResult(def, { file, method: root.expr }, checker, deps);
        if (!name) continue;
        const edits = new Map();
        const item = def && checker.getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(def.name));
        for (const group of related) {
            const { expr, decl } = group;
            edits.set(expr, [expr.expression.end, expr.expression.end, '<' + name + '>']);
            if (decl.type && ts.isTypeReferenceNode(decl.type) && !decl.type.typeArguments)
                edits.set(decl, [decl.type.end, decl.type.end, '<' + name + '>']);
            for (const [key, edit] of group.edits) edits.set(key, edit(name));
            if (item && group.readers.size)
                for (const call of invocations)
                    for (const [i, arg] of call.arguments.entries()) {
                        if (!ts.isIdentifier(arg)) continue;
                        const decl = symbol(arg, checker)?.valueDeclaration;
                        if (!group.readers.has(decl)) continue;
                        const param = checker.getResolvedSignature(call)?.parameters[i];
                        if (param) contract(item, decl, checker.getTypeOfSymbolAtLocation(param, call), checker, contracts);
                    }
            if (item)
                for (const call of calls) {
                    const receiver = raw(call.expression.expression);
                    if (!ts.isIdentifier(receiver)) continue;
                    if (group.edits.has(symbol(receiver, checker)?.valueDeclaration)) forwards(call, item, checker, edits);
                }
        }
        groups.push({
            file,
            edits: [...edits.values()],
            dependencies: [...deps.values()],
            name: 'elements of ' + root.decl.name.getText()
        });
    }
    return groups;
}

function usesCollections(file, tables) {
    if (file.fileName.includes('/host/')) return false;
    for (const cls of tables.keys()) {
        if (file === cls.getSourceFile()) return true;
        for (const s of cls.getSourceFile().statements) {
            if (!s.modifiers?.some((m) => m.kind === K.ExportKeyword)) continue;
            if (s.name && file.text.includes(s.name.text)) return true;
            if (ts.isVariableStatement(s) && s.declarationList.declarations.some((d) => file.text.includes(d.name.text))) return true;
        }
    }
    return false;
}

export function collectionValues(program, files) {
    const tables = layouts(files),
        checker = program.getTypeChecker();
    if (!tables.size) return [];
    const contracts = new Map();
    const groups = files.flatMap((file) => (usesCollections(file, tables) ? bindings(file, tables, files, checker, contracts) : []));
    // Shared input annotations can occur in more than one collection.
    // Schedule each source span only once.
    const seen = new Map();
    return [...groups, ...[...contracts.values()].filter(Boolean)].filter((g) => {
        if (!seen.has(g.file)) seen.set(g.file, new Set());
        const used = seen.get(g.file);
        if (g.edits.some(([start]) => used.has(start))) return false;
        for (const [start] of g.edits) used.add(start);
        return true;
    });
}

// Rebind each loop independently. The start and advance expressions
// must read from the same storage and guard the same local symbol.
export function collectionReads(program, files) {
    const checker = program.getTypeChecker(),
        tables = layouts(files),
        groups = [];
    if (!tables.size) return groups;
    for (const file of files) {
        if (!file.text.includes('undefined') || !usesCollections(file, tables)) continue;
        walk(file, (n) => {
            if (!ts.isVariableDeclaration(n) || !ts.isIdentifier(n.name) || !n.initializer || !guard(n, checker)) return;
            const init = raw(n.initializer);
            if (!ts.isCallExpression(init) || !ts.isPropertyAccessExpression(init.expression)) return;
            const receiver = init.expression.expression;
            const owner = checker.getTypeAtLocation(receiver).getSymbol()?.valueDeclaration;
            const table = tables.get(owner);
            if (!table?.reads.has(init.expression.name.text)) return;
            const item = checker.getTypeAtLocation(init);
            if (item.flags & (ts.TypeFlags.Unknown | ts.TypeFlags.Any | ts.TypeFlags.Never)) return;
            const loop = n.parent.parent,
                step = loop.incrementor;
            if (!step || !assign(step) || !ts.isIdentifier(step.left) || symbol(step.left, checker)?.valueDeclaration !== n) return;
            const next = raw(step.right);
            if (
                !ts.isCallExpression(next) ||
                !ts.isPropertyAccessExpression(next.expression) ||
                !table.reads.has(next.expression.name.text) ||
                !symbol(receiver, checker) ||
                symbol(receiver, checker) !== symbol(next.expression.expression, checker)
            )
                return;
            const edits = [];
            for (const expr of [n.initializer, step.right]) if (ts.isAsExpression(expr)) edits.push([expr.expression.end, expr.end, '']);
            if (!edits.length) return;
            // Keep an existing narrow view where a referenced getter still
            // returns unknown or requires arguments the caller cannot prove.
            let compatible = true;
            walk(loop.statement, (call) => {
                if (!ts.isCallExpression(call) || !ts.isPropertyAccessExpression(call.expression)) return;
                const local = call.expression.expression;
                if (!ts.isIdentifier(local) || symbol(local, checker)?.valueDeclaration !== n) return;
                const methods = checker.getTypeOfPropertyOfType(item.getNonNullableType(), call.expression.name.text)?.getCallSignatures();
                if (methods?.length !== 1) return;
                const sig = methods[0];
                if (sig.getReturnType().flags & ts.TypeFlags.Unknown && ts.isPropertyAccessExpression(call.parent)) compatible = false;
                if (
                    sig.parameters.some(
                        (p, i) =>
                            call.arguments[i] &&
                            !checker.isTypeAssignableTo(
                                checker.getTypeAtLocation(call.arguments[i]),
                                checker.getTypeOfSymbolAtLocation(p, call)
                            )
                    )
                )
                    compatible = false;
            });
            if (!compatible) return;
            if (n.type) edits.push([n.name.end, n.type.end, '']);
            groups.push({ file, edits });
        });
    }
    return groups;
}
