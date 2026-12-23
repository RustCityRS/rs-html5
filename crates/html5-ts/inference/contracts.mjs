import { K, ts, walk } from './compiler.mjs';

function unwrap(expr) {
    while (ts.isParenthesizedExpression(expr) || ts.isAsExpression(expr) || ts.isNonNullExpression(expr)) expr = expr.expression;
    return expr;
}

function scalar(type) {
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
    if (type.flags & ts.TypeFlags.BigIntLike) return 'bigint';
}

// An exported object can have an opaque API signature even when the assigned
// function has a precise inferred return type. Follow that declaration, not
// another property with the same spelling, and reject ambiguous writes.
function assignedResults(files, checker) {
    const results = new Map();
    for (const file of files) {
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(n.left)) return;
            const property = checker.getSymbolAtLocation(n.left.name)?.valueDeclaration;
            if (!property || !ts.isPropertySignature(property) || !property.type || !ts.isFunctionTypeNode(property.type)) return;
            const signature = property.type;
            if (signature.type.kind !== K.UnknownKeyword) return;
            const fn = n.right;
            let type;
            if (!results.has(signature) && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) {
                type = scalar(checker.getSignatureFromDeclaration(fn).getReturnType());
            }
            results.set(signature, type);
        });
    }
    return results;
}

// The inferred signature can still say unknown even when the implementation
// delegates to a typed reader. Check the real callee behind any overload
// assertion and require the same concrete result along every exit.
function resultType(method, checker, assignments, dependencies) {
    if (!method.body.statements.length || !ts.isReturnStatement(method.body.statements.at(-1))) return;
    const types = new Set();
    function visit(n) {
        if (ts.isFunctionLike(n) || ts.isClassLike(n)) return;
        if (!ts.isReturnStatement(n)) return ts.forEachChild(n, visit);
        if (!n.expression) {
            types.add(undefined);
            return;
        }
        const expr = unwrap(n.expression);
        if (ts.isCallExpression(expr) && !expr.questionDotToken) {
            const signatures = checker.getTypeAtLocation(unwrap(expr.expression)).getCallSignatures();
            if (!signatures.length) types.add(undefined);
            for (const sig of signatures) {
                const direct = scalar(sig.getReturnType());
                const assigned = assignments.get(sig.declaration);
                if (!direct && assigned) dependencies.add(sig.declaration);
                types.add(direct ?? assigned);
            }
        } else {
            types.add(scalar(checker.getTypeAtLocation(expr)));
        }
    }
    visit(method.body);
    if (types.size === 1) return [...types][0];
}

// An omitted flag must be safe in the implementation, not merely absent at a
// call site. In particular, do not relax a required argument used by a read.
function guardedFlag(method, param, checker) {
    if (!param || !ts.isIdentifier(param.name) || !param.type || ![K.BooleanKeyword, K.UnknownKeyword].includes(param.type.kind)) return;
    const binding = checker.getSymbolAtLocation(param.name);
    if (!binding) return;
    let guarded = false,
        safe = true;
    walk(method.body, (node) => {
        if (!ts.isIdentifier(node) || node.text !== param.name.text || checker.getSymbolAtLocation(node) !== binding) return;
        const parent = node.parent;
        if (ts.isIfStatement(parent) && parent.expression === node && !parent.elseStatement) guarded = true;
        else safe = false;
    });
    return guarded && safe;
}

const parameters = (member) => member.parameters.filter((p) => p.name.getText() !== 'this');

// A public instance may be an exported class, or an interface implemented
// by a private class whose methods have explicit receiver annotations.
function methods(files, checker) {
    const contracts = [];
    const exported = new Set();
    const implementations = new Map();
    for (const file of files) {
        const owners = new Map();
        for (const decl of file.statements) {
            if (!(ts.isClassDeclaration(decl) || ts.isInterfaceDeclaration(decl)) || !decl.name) continue;
            if (!decl.modifiers?.some((m) => m.kind === K.ExportKeyword)) continue;
            const type = checker.getTypeAtLocation(decl.name);
            owners.set(type.symbol, type);
            exported.add(type);
        }
        for (const decl of file.statements) {
            if (!ts.isClassDeclaration(decl) || !decl.name) continue;
            const implementation = checker.getTypeAtLocation(decl.name);
            for (const method of decl.members) {
                if (!ts.isMethodDeclaration(method) || !method.body || !ts.isIdentifier(method.name)) continue;
                if (method.modifiers?.some((m) => [K.StaticKeyword, K.AsyncKeyword].includes(m.kind)) || method.asteriskToken) continue;
                const self = method.parameters[0];
                const receiver = self?.name.getText() === 'this' && self.type ? checker.getTypeAtLocation(self.type) : implementation;
                const owner = owners.get(receiver.symbol);
                if (!owner) continue;
                const key = method.name.text;
                const members = owner.getProperty(key)?.declarations;
                if (members?.length !== 1 || !(ts.isMethodSignature(members[0]) || members[0] === method)) continue;
                const api = members[0];
                if (api.getSourceFile() !== file) continue;
                implementations.set(api, (implementations.get(api) ?? 0) + 1);
                const args = parameters(method);
                if (args.length !== parameters(api).length) continue;
                const flags = [];
                for (let i = args.length - 1; i >= 0; i--) {
                    if (args[i].questionToken) continue;
                    if (!guardedFlag(method, args[i], checker)) break;
                    flags.push(i);
                }
                if (!flags.length && method.type?.kind !== K.UnknownKeyword && api.type?.kind !== K.UnknownKeyword) continue;
                contracts.push({ file, owner, implementation, key, method, api, flags, arity: args.length });
            }
        }
    }
    return { contracts: contracts.filter(({ api }) => implementations.get(api) === 1), exported };
}

// Keep the registry local to one script. Resolve structural calls only when
// the receiver's entire set of members identifies a single public contract.
function observations(files, contracts, exported, checker) {
    const byKey = new Map();
    for (const item of contracts) {
        if (!item.flags.length) continue;
        if (!byKey.has(item.key)) byKey.set(item.key, []);
        byKey.get(item.key).push(item);
    }
    if (!byKey.size) return;
    const possible = new Map([...byKey.keys()].map((key) => [key, [...exported].filter((type) => type.getProperty(key))]));
    for (const file of files) {
        walk(file, (node) => {
            if (!ts.isCallExpression(node)) return;
            const access = unwrap(node.expression);
            if (!ts.isPropertyAccessExpression(access)) return;
            const items = byKey.get(access.name.text);
            if (!items || !items.some((item) => node.arguments.length < item.arity) || node.arguments.some(ts.isSpreadElement)) return;
            const receiver = checker.getNonNullableType(checker.getTypeAtLocation(unwrap(access.expression)));
            let hit = items.find((item) => item.owner.symbol === receiver.symbol || item.implementation.symbol === receiver.symbol);
            if (!hit) {
                if (!receiver.symbol?.declarations?.some((d) => ts.isInterfaceDeclaration(d) || ts.isTypeLiteralNode(d))) return;
                const members = receiver.getProperties();
                if (members.length < 2) return;
                const candidates = possible.get(access.name.text).filter((type) => members.every((s) => type.getProperty(s.name)));
                if (candidates.length !== 1) return;
                hit = items.find((item) => item.owner === candidates[0]);
                if (!hit) return;
            }
            hit.arity = Math.min(hit.arity, node.arguments.length);
        });
    }
}

// The earlier overload repair can select the iterable overload for a typed
// array whose length still has type unknown. Once the size reader has been
// proven numeric, the native length overload works without that assertion.
function lengthArguments(files, checker, numeric, groups) {
    if (!numeric.size) return;
    for (const file of files) {
        walk(file, (node) => {
            if (!ts.isNewExpression(node) || node.arguments?.length !== 1 || !ts.isIdentifier(node.expression)) return;
            if (!/^(?:Uint8Clamped|(?:Uint|Int|Float)\d+)Array$/.test(node.expression.text)) return;
            const arg = node.arguments[0];
            if (!ts.isAsExpression(arg) || !ts.isCallExpression(arg.expression) || !ts.isTypeReferenceNode(arg.type)) return;
            if (arg.type.typeName.getText() !== 'Iterable' || arg.type.typeArguments?.[0]?.kind !== K.NumberKeyword) return;
            const definition = checker.getSymbolAtLocation(node.expression)?.valueDeclaration;
            if (!definition?.getSourceFile().isDeclarationFile) return;
            const callee = checker.getResolvedSignature(arg.expression)?.declaration;
            if (!numeric.has(callee)) return;
            groups.push({
                file,
                name: node.expression.text + ' numeric length at ' + arg.getStart(),
                edits: [[arg.expression.end, arg.end, '']]
            });
        });
    }
}

export function inferContracts(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    const { contracts, exported } = methods(files, checker);
    observations(files, contracts, exported, checker);
    const assignments = assignedResults(files, checker);
    const referenced = new Set();
    const numeric = new Set();
    for (const { file, owner, key, method, api, flags, arity } of contracts) {
        const name = owner.symbol.name + '.' + key;
        const members = [...new Set([api, method])];
        const optional = [];
        for (const index of flags) {
            if (index < arity) continue;
            for (const member of members) {
                const param = parameters(member)[index];
                if (!param.questionToken) optional.push([param.name.end, param.name.end, '?']);
                if (param.type?.kind === K.UnknownKeyword && parameters(method)[index].type.kind === K.BooleanKeyword) {
                    optional.push([param.type.getStart(), param.type.end, 'boolean']);
                }
            }
        }
        if (optional.length) groups.push({ file, edits: optional, name: name + ' optional arguments' });
        const unknown = members.filter((m) => m.type?.kind === K.UnknownKeyword);
        if (!unknown.length) continue;
        const dependencies = new Set();
        const result = resultType(method, checker, assignments, dependencies);
        if (!result) continue;
        if (result === 'number') for (const member of unknown) numeric.add(member);
        for (const reference of dependencies) referenced.add(reference);
        const edits = unknown.map((m) => [m.type.getStart(), m.type.end, result]);
        groups.push({ file, edits, name: name + ' return type' });
    }
    for (const signature of referenced) {
        const file = signature.getSourceFile();
        const name = signature.parent.name.getText() + ' assigned result';
        groups.push({ file, edits: [[signature.type.getStart(), signature.type.end, assignments.get(signature)]], name });
    }
    lengthArguments(files, checker, numeric, groups);
    return groups;
}
