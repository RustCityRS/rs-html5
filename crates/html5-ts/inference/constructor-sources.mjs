import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

const raw = ts.skipOuterExpressions;
const methods = (type) =>
    type &&
    ts.isTypeLiteralNode(type) &&
    type.members.length &&
    type.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && ts.isFunctionTypeNode(m.type));
const direct = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
function field(checker, n) {
    if (direct(n)) return checker.getSymbolAtLocation(n.name)?.valueDeclaration;
}

// A caller can reject a missing array before handing itself to a job.
// Track only fields that are always initialized together with that array.
function present(checker, call, owner) {
    const guarded = new Set();
    const fn = ts.findAncestor(call, ts.isFunctionLike);
    if (!fn || fn.parent !== owner || !fn.body || !ts.isBlock(fn.body)) return guarded;
    for (const stmt of fn.body.statements) {
        if (stmt.end >= call.getStart()) break;
        if (!ts.isIfStatement(stmt) || !ts.isBinaryExpression(stmt.expression)) continue;
        const { left, operatorToken, right } = stmt.expression;
        const stop = ts.isBlock(stmt.thenStatement) ? stmt.thenStatement.statements.at(-1) : stmt.thenStatement;
        const prop = field(checker, left);
        if (
            prop &&
            operatorToken.kind === K.EqualsEqualsEqualsToken &&
            right.kind === K.NullKeyword &&
            stop &&
            (ts.isReturnStatement(stop) || ts.isThrowStatement(stop))
        )
            guarded.add(prop);
    }
    if (!guarded.size) return guarded;
    const assignments = new Map();
    walk(owner, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
        const prop = field(checker, raw(n.left));
        if (!prop) return;
        if (!assignments.has(prop)) assignments.set(prop, new Map());
        const kind = n.right.kind === K.NullKeyword ? 'null' : ts.isNewExpression(n.right) ? 'new' : undefined;
        const sites = assignments.get(prop);
        const block = n.parent.parent;
        sites.set(block, sites.has(block) ? undefined : kind);
    });
    for (const guard of [...guarded]) {
        const sites = assignments.get(guard);
        if (!sites || ![...sites.values()].includes('new')) continue;
        for (const [prop, other] of assignments) {
            if (sites.size === other.size && [...sites].every(([block, kind]) => kind && other.get(block) === kind)) guarded.add(prop);
        }
    }
    return guarded;
}

function getter(checker, call, fields) {
    if (!ts.isCallExpression(call) || call.arguments.length || !ts.isPropertyAccessExpression(call.expression)) return;
    const owner = fields.get(field(checker, call.expression.expression));
    if (!owner) return;
    const [signature, extra] = checker.getTypeOfPropertyOfType(owner.type, call.expression.name.text)?.getCallSignatures() ?? [];
    if (!signature || extra) return;
    const statements = signature.declaration?.body?.statements;
    const result = statements?.length === 1 && ts.isReturnStatement(statements[0]) && statements[0].expression;
    return { type: signature.getReturnType(), property: result && field(checker, result) };
}

// Earlier inference represented all indexed collections as ordinary
// arrays. Keep typed arrays and nullable fallback values at their writes.
function arrays(checker, owner, fields, guarded, edits) {
    const locals = new Map(),
        stores = new Map();
    walk(owner, (n) => {
        if (!ts.isVariableDeclaration(n) || !n.initializer || !ts.isIdentifier(n.name)) return;
        const read = getter(checker, n.initializer, fields);
        if (
            !read ||
            !guarded.has(read.property) ||
            !(read.type.flags & ts.TypeFlags.Union) ||
            !read.type.types.includes(checker.getNullType())
        )
            return;
        const type = read.type.getNonNullableType();
        if (!type.getNumberIndexType()) return;
        locals.set(n, type);
    });
    walk(owner, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(n.left) || !ts.isAsExpression(n.right))
            return;
        const decl = checker.getSymbolAtLocation(n.left)?.valueDeclaration;
        if (
            !decl ||
            !ts.isVariableDeclaration(decl) ||
            !decl.type ||
            !ts.isUnionTypeNode(decl.type) ||
            !ts.isArrayTypeNode(n.right.type) ||
            n.right.type.elementType.kind !== K.NumberKeyword
        )
            return;
        const value = n.right.expression;
        let type = getter(checker, value, fields)?.type;
        if (ts.isElementAccessExpression(value))
            type = locals.get(checker.getSymbolAtLocation(value.expression)?.valueDeclaration)?.getNumberIndexType();
        if (!type) return;
        const array = type.getNonNullableType();
        if (!(array.getNumberIndexType()?.flags & ts.TypeFlags.Number)) return;
        const name = checker.isArrayType(array) ? 'number[]' : array.symbol?.name;
        if (!name || !array.symbol?.declarations?.some((d) => d.getSourceFile().isDeclarationFile)) return;
        if (!stores.has(decl)) stores.set(decl, new Set(decl.type.types.map((t) => t.getText())));
        const kinds = stores.get(decl);
        kinds.add(name);
        if (type.isUnion() && type.types.includes(checker.getNullType())) kinds.add('null');
        edits.push([value.end, n.right.end, '']);
    });
    for (const [decl, types] of stores) {
        const list = [...types].filter((t) => t !== 'null' && t !== 'undefined');
        for (const t of ['null', 'undefined']) if (types.has(t)) list.push(t);
        const text = list.join(' | ');
        if (text !== decl.type.getText()) edits.push([decl.type.getStart(), decl.type.end, text]);
    }
    for (const decl of locals.keys()) {
        // The guard is in the caller. TypeScript cannot carry it through
        // a constructor and a later accessor on the captured receiver.
        let indexed = false;
        walk(decl.parent.parent.parent, (n) => {
            if (
                (ts.isElementAccessExpression(n) || ts.isPropertyAccessExpression(n)) &&
                ts.isIdentifier(n.expression) &&
                checker.getSymbolAtLocation(n.expression)?.valueDeclaration === decl
            )
                indexed = true;
        });
        if (indexed) edits.push([decl.initializer.end, decl.initializer.end, '!']);
    }
}

function checked(checker, fn, decl) {
    let tested = false;
    walk(fn, (n) => {
        if (
            !ts.isBinaryExpression(n) ||
            n.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
            !ts.isIdentifier(n.right) ||
            n.right.text !== 'undefined'
        )
            return;
        if (checker.getSymbolAtLocation(n.left)?.valueDeclaration === decl) tested = true;
    });
    return tested;
}

// Match a constructor's captured arguments to the concrete caller and
// to the constructor's published overload. Keep both files in agreement.
function resolve(checker, index, call, owner, signature, replacement) {
    const caller = ts.findAncestor(call, ts.isClassDeclaration);
    const fn = ts.findAncestor(call, ts.isFunctionLike);
    if (!caller || !fn || fn.parent !== caller || caller === owner) return [];
    const ctors = owner.members.filter(ts.isConstructorDeclaration);
    const impl = ctors.find((c) => c.body);
    if (!impl || owner.typeParameters || ctors.length > 2) return [];
    const fields = new Map();
    const changes = new Map();
    function change(file) {
        if (!changes.has(file)) changes.set(file, { file, edits: [], dependencies: [] });
        return changes.get(file);
    }
    function update(node, candidate, optional) {
        const result = replacement({ node, candidate }, checker);
        if (!result) return false;
        const group = change(node.getSourceFile());
        const text = result.edits[0][2] + (optional ? ' | undefined' : '');
        if (text !== node.getText()) group.edits.push([node.getStart(), node.end, text]);
        if (result.dependency) group.dependencies.push(result.dependency);
        return true;
    }
    for (const [i, arg] of call.arguments.entries()) {
        const param = impl.parameters[i];
        const published = signature.parameters[i];
        if (!param?.type || !published) return [];
        const expected = checker.getTypeOfSymbolAtLocation(published, call);
        const source = checker.getTypeAtLocation(arg);
        if (checker.isTypeAssignableTo(source, expected)) continue;
        if (!methods(param.type)) return [];
        let candidate,
            optional = false;
        if (arg.kind === K.ThisKeyword) candidate = index.byType.get(checker.getTypeAtLocation(caller));
        else if (ts.isIdentifier(arg)) {
            const local = checker.getSymbolAtLocation(arg)?.valueDeclaration;
            candidate = index.byType.get(expected.getNonNullableType());
            if (
                !local ||
                !ts.isParameter(local) ||
                local.parent !== fn ||
                !methods(local.type) ||
                !candidate ||
                !checker.isTypeAssignableTo(candidate.type, source)
            )
                return [];
            optional = checked(checker, fn, local);
            if (!update(local.type, candidate, optional && !local.questionToken)) return [];
        }
        if (!candidate || candidate.kind !== 'instance' || !param.type.members.every((m) => candidate.members.has(m.name.text))) return [];
        const writes = impl.body.statements.filter(
            (s) =>
                ts.isExpressionStatement(s) &&
                ts.isBinaryExpression(s.expression) &&
                s.expression.operatorToken.kind === K.EqualsToken &&
                ts.isIdentifier(s.expression.right) &&
                checker.getSymbolAtLocation(s.expression.right)?.valueDeclaration === param
        );
        if (writes.length !== 1) return [];
        const prop = field(checker, writes[0].expression.left);
        if (!prop || prop.parent !== owner || !ts.isPropertyDeclaration(prop) || !methods(prop.type)) return [];
        for (const ctor of ctors) if (!ctor.parameters[i]?.type || !update(ctor.parameters[i].type, candidate, optional)) return [];
        if (!update(prop.type, candidate, optional)) return [];
        fields.set(prop, candidate);
    }
    if (!fields.size) return [];
    arrays(checker, owner, fields, present(checker, call, caller), change(owner.getSourceFile()).edits);
    return [...changes.values()].filter((g) => g.edits.length);
}

export function constructorSources(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files);
    const local = new Set(files);
    const calls = new Map();
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isNewExpression(n) || !n.arguments || n.typeArguments) return;
            const target = raw(n.expression);
            if (!ts.isIdentifier(target)) return;
            const [signature, other] = checker.getTypeAtLocation(target).getConstructSignatures();
            const owner = signature?.declaration?.parent;
            if (!owner || other || !ts.isClassDeclaration(owner) || !local.has(owner.getSourceFile())) return;
            calls.set(owner, calls.has(owner) ? undefined : { call: n, signature });
        });
    const groups = [];
    for (const [owner, item] of calls) {
        if (
            !item ||
            !ts.isAsExpression(ts.skipParentheses(item.call.expression)) ||
            !item.call.arguments.some((a) => a.kind === K.ThisKeyword)
        )
            continue;
        groups.push(...resolve(checker, index, item.call, owner, item.signature, replacement));
    }
    return groups;
}
