import { K, parameters, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins, origin } from './member-owners.mjs';

function primitive(t) {
    if (t.flags & ts.TypeFlags.NumberLike) return 'number';
    if (t.flags & ts.TypeFlags.BooleanLike) return 'boolean';
}

// A class can take a second instance of itself as an argument. The
// generated subset often has wider inputs than the real methods. Check
// each original member key, then require an independent caller witness.
export function localReceivers(program, files) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files);
    const sites = new Map();
    const mapped = (type, owner) =>
        type &&
        ts.isTypeLiteralNode(type) &&
        type.members.length &&
        type.members.every((m) => origin(m) && ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type)) &&
        compatibleOrigins(type, owner);
    for (const owner of index.candidates) {
        const cl = owner.type.symbol?.valueDeclaration;
        if (!cl || !ts.isClassDeclaration(cl) || cl.typeParameters || cl.name?.text !== owner.name) continue;
        for (const method of cl.members) {
            if (!ts.isMethodDeclaration(method) || !method.body || !ts.isIdentifier(method.name) || !origin(method)) continue;
            const args = parameters(method);
            for (const [i, p] of args.entries()) {
                if (!mapped(p.type, owner)) continue;
                const name = method.name.text;
                if (!sites.has(name)) sites.set(name, []);
                sites.get(name).push({ owner, args, p, i, inputs: new Map(), receivers: new Set([p]) });
            }
        }
    }
    if (!sites.size) return [];
    for (const file of files)
        walk(file, (call) => {
            if (!ts.isCallExpression(call)) return;
            let callee = ts.skipParentheses(call.expression);
            if (ts.isAsExpression(callee)) callee = ts.skipParentheses(callee.expression);
            if (!ts.isPropertyAccessExpression(callee) || !sites.has(callee.name.text)) return;
            const target = checker.getTypeAtLocation(callee.expression);
            for (const site of sites.get(callee.name.text)) {
                const { owner, i, p, args } = site;
                const actual = call.arguments[i];
                if (!actual || call.arguments.some(ts.isSpreadElement)) continue;
                // A structural call must carry the rest of the receiver's API.
                // Sharing a single method name is not evidence of identity.
                const matches = (t, candidate) => {
                    if (t === candidate.type || t.getConstraint() === candidate.type) return true;
                    if (!(t.flags & ts.TypeFlags.Object) || t.isClass()) return false;
                    const [literal, extra] = t.getSymbol()?.declarations ?? [];
                    return (
                        literal &&
                        !extra &&
                        ts.isTypeLiteralNode(literal) &&
                        literal.members.length > 1 &&
                        compatibleOrigins(literal, candidate) &&
                        literal.members.every((m) => candidate.members.has(m.name?.text))
                    );
                };
                if (!matches(target, owner) || sites.get(callee.name.text).some((s) => s.owner !== owner && matches(target, s.owner)))
                    continue;
                const value = checker.getTypeAtLocation(actual);
                if (value.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) continue;
                const callable = (m) => {
                    const member = checker.getTypeOfPropertyOfType(value, m.name.text);
                    const expected = checker.getTypeFromTypeNode(m.type.type);
                    return member?.getCallSignatures().some((sig) => checker.isTypeAssignableTo(sig.getReturnType(), expected));
                };
                if (!matches(value, owner) || !p.type.members.every(callable)) {
                    site.conflict = true;
                    continue;
                }
                // Direct forwarding within the class must update both the
                // implementation and its published overloads in the same edit.
                if (ts.isIdentifier(actual)) {
                    const source = checker.getSymbolAtLocation(actual)?.valueDeclaration;
                    if (
                        source &&
                        ts.isParameter(source) &&
                        ts.isMethodDeclaration(source.parent) &&
                        source.parent.parent === owner.type.symbol.valueDeclaration &&
                        mapped(source.type, owner)
                    ) {
                        const method = source.parent;
                        const position = parameters(method).indexOf(source);
                        for (const decl of checker.getSymbolAtLocation(method.name)?.declarations ?? []) {
                            if (!ts.isMethodDeclaration(decl)) continue;
                            const linked = parameters(decl)[position];
                            if (mapped(linked?.type, owner)) site.receivers.add(linked);
                        }
                    }
                }
                site.found = true;
                for (const [j, a] of call.arguments.entries()) {
                    const param = args[j];
                    if (param?.type?.kind !== K.UnknownKeyword) continue;
                    const actualArg = ts.skipParentheses(a);
                    const type = checker.getTypeAtLocation(ts.isAsExpression(actualArg) ? actualArg.expression : actualArg);
                    if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) continue;
                    if (!site.inputs.has(param)) site.inputs.set(param, new Set());
                    site.inputs.get(param).add(primitive(type));
                }
            }
        });
    const changes = new Map();
    for (const candidates of sites.values())
        for (const site of candidates) {
            if (!site.found || site.conflict) continue;
            const { owner, receivers, inputs } = site;
            if (!changes.has(owner)) changes.set(owner, new Map());
            const edits = changes.get(owner);
            for (const p of receivers) edits.set(p.type, owner.name);
            for (const [param, types] of inputs) {
                const [type] = types;
                if (types.size === 1 && type) edits.set(param.type, type);
            }
        }
    return [...changes].map(([owner, types]) => ({
        file: owner.file,
        edits: [...types].map(([node, text]) => [node.getStart(), node.end, text])
    }));
}
