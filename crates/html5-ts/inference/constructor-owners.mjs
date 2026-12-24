import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';
import { providerReads } from './provider-types.mjs';

const raw = ts.skipOuterExpressions;
const decl = (checker, n) => checker.getSymbolAtLocation(n)?.valueDeclaration;
const methodShape = (n) =>
    n &&
    ts.isTypeLiteralNode(n) &&
    n.members.length &&
    n.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type) && ts.isIdentifier(m.name));
function uniqueReturn(checker, type, key) {
    if (!type || type !== type.getNonNullableType()) return;
    const [sig, other] = checker.getTypeOfPropertyOfType(type, key)?.getCallSignatures() ?? [];
    return sig && !other && !sig.typeParameters ? sig.getReturnType() : undefined;
}

// Rebind calls made on a service returned by a constructor's owner.
// This includes typed collection reads whose old local annotation hid a
// cache miss and writes made through a second, incompatible description.
function serviceReads(checker, cls, field, candidate, group, replacement) {
    const { edits } = group;
    const reads = new Set();
    const services = new Map();
    walk(cls, (n) => {
        if (!ts.isCallExpression(n) || n.arguments.length || !ts.isPropertyAccessExpression(n.expression)) return;
        const receiver = raw(n.expression.expression);
        if (
            !ts.isPropertyAccessExpression(receiver) ||
            receiver.expression.kind !== K.ThisKeyword ||
            decl(checker, receiver.name) !== field
        )
            return;
        const service = uniqueReturn(checker, candidate.type, n.expression.name.text);
        if (
            !service ||
            service !== service.getNonNullableType() ||
            (!checker.isArrayType(service) && !service.getSymbol()?.declarations?.some(ts.isClassDeclaration))
        )
            return;
        let use = n;
        if (ts.isAsExpression(use.parent)) use = use.parent;
        while (ts.isParenthesizedExpression(use.parent)) use = use.parent;
        const access = use.parent;
        if (ts.isVariableDeclaration(access) && access.initializer === use && access.parent.flags & ts.NodeFlags.Const)
            services.set(access, service);
        if (!ts.isPropertyAccessExpression(access) || !ts.isCallExpression(access.parent)) return;
        const value = uniqueReturn(checker, service, access.name.text);
        if (!value) return;
        if (use !== n && !edits.some(([a, b]) => a <= use.getStart() && b >= use.end)) edits.push([use.getStart(), use.end, n.getText()]);
        const call = access.parent;
        const init = ts.isAsExpression(call.parent) ? call.parent : call;
        const local = init.parent;
        if (!ts.isVariableDeclaration(local) || local.initializer !== init || !ts.isIdentifier(local.name)) return;
        if (init !== call) {
            if (checker.getTypeFromTypeNode(init.type) !== value.getNonNullableType()) return;
            if (local.type && checker.getTypeFromTypeNode(local.type) !== value.getNonNullableType()) return;
            edits.push([call.end, init.end, '']);
            if (local.type) edits.push([local.name.end, local.type.end, '']);
        }
        reads.add(local);
    });
    if (services.size) collectionEntries(checker, cls, services, group, replacement);
    walk(cls, (n) => {
        if (!ts.isAsExpression(n) || !ts.isIdentifier(raw(n.expression)) || !reads.has(decl(checker, raw(n.expression)))) return;
        let use = n;
        while (ts.isParenthesizedExpression(use.parent)) use = use.parent;
        if (!ts.isPropertyAccessExpression(use.parent) || use.parent.expression !== use) return;
        edits.push([use.getStart(), use.end, raw(n.expression).getText()]);
    });
}

// A list constructs its own entries with 'this'. Follow the argument to
// the exact parameter and assigned field, including public overloads.
export function constructorOwners(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const calls = new Map();
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isNewExpression(n) || !n.arguments) return;
            const sig = checker.getTypeAtLocation(raw(n.expression)).getConstructSignatures()[0];
            const cls = sig?.declaration?.parent;
            if (!cls || !ts.isClassDeclaration(cls) || cls.getSourceFile().isDeclarationFile) return;
            if (!calls.has(cls)) calls.set(cls, []);
            calls.get(cls).push(n);
        });
    const groups = [];
    for (const [cls, sites] of calls) {
        const ctors = cls.members.filter(ts.isConstructorDeclaration);
        const ctor = ctors.find((c) => c.body);
        if (!ctor) continue;
        for (const [i, p] of ctor.parameters.entries()) {
            if (!methodShape(p.type)) continue;
            const owners = new Set();
            for (const site of sites) {
                const arg = site.arguments[i];
                if (!arg || ts.isSpreadElement(arg)) {
                    owners.add(undefined);
                    continue;
                }
                const type = checker.getTypeAtLocation(raw(arg));
                owners.add(byType.get(type.getConstraint() ?? type));
            }
            const [candidate] = owners;
            if (owners.size !== 1 || !candidate || candidate.kind !== 'instance' || candidate.file === cls.getSourceFile()) continue;
            const writes = [];
            walk(ctor.body, (n) => {
                if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || decl(checker, raw(n.right)) !== p) return;
                const left = raw(n.left);
                if (ts.isPropertyAccessExpression(left) && left.expression.kind === K.ThisKeyword) writes.push(decl(checker, left.name));
            });
            const [field, extra] = writes;
            if (!field || extra || !ts.isPropertyDeclaration(field) || field.parent !== cls || !methodShape(field.type)) continue;
            const types = [field.type, ...ctors.map((c) => c.parameters[i]?.type)];
            if (
                !types.every(
                    (n) => methodShape(n) && compatibleOrigins(n, candidate) && n.members.every((m) => candidate.members.has(m.name.text))
                )
            )
                continue;
            const group = replacement({ node: field.type, candidate }, checker);
            if (!group) continue;
            const edits = group.edits;
            for (const type of types.slice(1)) edits.push([type.getStart(), type.end, group.edits[0][2]]);
            edits.push(...providerReads(ctor, checker, field, candidate));
            serviceReads(checker, cls, field, candidate, group, replacement);
            groups.push(group);
        }
    }
    return groups;
}

export function storedArrays(program, files) {
    const checker = program.getTypeChecker(),
        groups = [],
        seen = new Set();
    for (const file of files) {
        if (!file.text.includes('unknown[]')) continue;
        walk(file, (n) => {
            if (
                !ts.isBinaryExpression(n) ||
                n.operatorToken.kind !== K.EqualsToken ||
                !ts.isArrayLiteralExpression(n.right) ||
                !n.right.elements.length
            )
                return;
            const field = decl(checker, n.left);
            if (
                !field ||
                !ts.isPropertyDeclaration(field) ||
                !field.type ||
                !ts.isArrayTypeNode(field.type) ||
                field.type.elementType.kind !== K.UnknownKeyword ||
                !(ts.getCombinedModifierFlags(field) & ts.ModifierFlags.Readonly) ||
                field.initializer ||
                field.getSourceFile() !== file
            )
                return;
            const types = new Set(n.right.elements.map((v) => checker.getTypeAtLocation(v)));
            if ([...types].some((t) => t.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never))) return;
            if (![...types].some((t) => !(t.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined)))) return;
            if (seen.has(field)) return;
            seen.add(field);
            groups.push({ file, edits: [[(field.questionToken ?? field.name).end, field.type.end, '']] });
        });
    }
    return groups;
}

// A record assembled in stages may have a conditional field. Follow the
// typed collection accepting the final value rather than requiring all
// fields of the temporary at the first assignment.
function collectionEntries(checker, cls, services, group, replacement) {
    const writes = new Map(),
        types = new Map();
    walk(cls, (n) => {
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && ts.isIdentifier(raw(n.left))) {
            const local = decl(checker, raw(n.left));
            if (!local || !ts.isVariableDeclaration(local) || !local.type) return;
            if (!writes.has(local)) writes.set(local, []);
            writes.get(local).push(n);
        }
        if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
        const service = services.get(decl(checker, raw(n.expression.expression)));
        if (!service) return;
        const [sig, other] = checker.getTypeOfPropertyOfType(service, n.expression.name.text)?.getCallSignatures() ?? [];
        if (!sig || other || sig.typeParameters) return;
        for (const [i, arg] of n.arguments.entries()) {
            if (!ts.isIdentifier(arg) || !sig.parameters[i]) continue;
            const local = decl(checker, arg);
            if (!local || !ts.isVariableDeclaration(local) || !local.type) continue;
            const type = checker.getTypeOfSymbolAtLocation(sig.parameters[i], n);
            if (!types.has(local)) types.set(local, new Set());
            types.get(local).add(type);
        }
    });
    for (const [local, values] of types) {
        const [type] = values;
        const alias = type.aliasSymbol?.declarations?.find(ts.isTypeAliasDeclaration);
        if (
            values.size !== 1 ||
            !alias ||
            alias.typeParameters ||
            !ts.isTypeLiteralNode(alias.type) ||
            !(ts.getCombinedModifierFlags(alias) & ts.ModifierFlags.Export)
        )
            continue;
        const members = ts.isUnionTypeNode(local.type) ? local.type.types : [local.type];
        const [shape, other] = members.filter(ts.isTypeLiteralNode);
        if (
            !shape ||
            other ||
            shape.members.length !== alias.type.members.length ||
            !shape.members.every((m) => m.name && type.getProperty(m.name.text))
        )
            continue;
        const stores = writes.get(local);
        if (
            !stores?.length ||
            !stores.every(
                (n) =>
                    ts.isAsExpression(ts.skipParentheses(n.left)) &&
                    ts.isObjectLiteralExpression(n.right) &&
                    checker.isTypeAssignableTo(checker.getTypeAtLocation(n.right), type)
            )
        )
            continue;
        const update = replacement(
            { node: shape, candidate: { type, file: alias.getSourceFile(), name: alias.name.text, kind: 'instance' } },
            checker
        );
        if (!update) continue;
        group.edits.push(...update.edits);
        if (update.dependency) group.dependencies = [group.dependency, update.dependency];
        for (const n of stores) group.edits.push([n.left.getStart(), n.left.end, raw(n.left).getText()]);
    }
}
