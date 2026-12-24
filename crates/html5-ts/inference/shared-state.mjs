import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { origin } from './member-owners.mjs';

const def = (c, n) => c.getSymbolAtLocation(n)?.valueDeclaration;
const edit = (n, text) => [n.getStart(), n.end, text];
const assigned = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const simple = (m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && !m.questionToken;

function declarations(files, checker) {
    const interfaces = new Map(),
        aliases = [];
    for (const file of files)
        for (const n of file.statements) {
            if (!n.modifiers?.some((m) => m.kind === K.ExportKeyword)) continue;
            if (ts.isInterfaceDeclaration(n) && !n.typeParameters) {
                if (!interfaces.has(n.name.text)) interfaces.set(n.name.text, []);
                interfaces.get(n.name.text).push(n);
            } else if (ts.isTypeAliasDeclaration(n) && n.typeParameters?.length && ts.isTypeLiteralNode(n.type)) aliases.push(n);
        }
    const eligible = new Map();
    for (const alias of aliases) {
        const [target, extra] = interfaces.get(alias.name.text) ?? [];
        if (!target || extra || target.getSourceFile() === alias.getSourceFile()) continue;
        const fields = new Map(target.members.filter(simple).map((m) => [m.name.text, m]));
        const view = alias.type.members;
        if (view.length < 2 || !view.every((m) => simple(m) && fields.has(m.name.text))) continue;
        const matched = view.filter(
            (m) => checker.getTypeFromTypeNode(m.type) === checker.getTypeFromTypeNode(fields.get(m.name.text).type)
        );
        if (matched.length < 2) continue;
        eligible.set(checker.getSymbolAtLocation(alias.name), { target, alias, fields, views: new Map() });
    }
    return eligible;
}

function contract(c, aliases, node) {
    if (!ts.isIntersectionTypeNode(node) || node.types.length !== 2) return;
    const [ref, view] = node.types;
    if (!ts.isTypeReferenceNode(ref) || ref.typeArguments || !ts.isTypeLiteralNode(view) || view.members.length < 2) return;
    const info = aliases.get(c.getTypeFromTypeNode(ref).aliasSymbol);
    if (!info) return;
    const extras = [];
    for (const m of view.members) {
        if (!simple(m) || m.type.kind !== K.UnknownKeyword) return;
        const field = info.fields.get(m.name.text);
        if (!field || info.alias.type.members.some((p) => p.name.text === m.name.text)) return;
        const key = origin(m),
            decl = origin(field);
        if (!key || !decl || key.length !== 2 || decl.length !== 3 || key[0] !== decl[0] || key[1] !== decl[2]) return;
        if (!ts.isTypeReferenceNode(field.type) && ![K.BooleanKeyword, K.NumberKeyword, K.StringKeyword].includes(field.type.kind)) return;
        extras.push(field);
    }
    const id = extras
        .map((m) => m.name.text)
        .sort()
        .join(',');
    if (!info.views.has(id)) info.views.set(id, { extras, refs: [] });
    info.views.get(id).refs.push(node);
}

// The same state travels through the opcode table and the concrete
// initializer. Reuse actual declared fields for repeated intersections
// of the public view. Require both the module and the original member key.
export function sharedState(program, files, replace) {
    const c = program.getTypeChecker(),
        aliases = declarations(files, c);
    if (!aliases.size) return [];
    const index = identities(c, files, true),
        groups = [];
    for (const file of files)
        if (!file.fileName.includes('/host/') && [...aliases.values()].some((a) => file.text.includes(a.alias.name.text)))
            walk(file, (n) => contract(c, aliases, n));
    for (const { alias, views } of aliases.values())
        for (const { extras, refs } of views.values()) {
            if (refs.length < 2 || views.size !== 1) continue;
            const dependencies = [],
                types = new Map(),
                decls = [];
            for (const field of extras) {
                let text = field.type.getText();
                if (ts.isTypeReferenceNode(field.type)) {
                    const candidate = index.byType.get(c.getTypeFromTypeNode(field.type));
                    if (candidate?.kind !== 'instance') break;
                    const g = replace({ node: alias.type, candidate }, c);
                    if (!g) break;
                    text = g.edits[0][2];
                    if (g.dependency) dependencies.push(g.dependency);
                    types.set(field.name.text, candidate);
                }
                const marker = field.getFullText().slice(0, field.getLeadingTriviaWidth()).trim();
                decls.push(marker + '\n' + field.name.text + ': ' + text + ';');
            }
            if (decls.length !== extras.length) continue;
            const at = alias.type.members.at(-1).end;
            groups.push({ file: alias.getSourceFile(), dependencies, edits: [[at, at, '\n' + decls.join('\n') + '\n']] });
            for (const file of new Set(refs.map((n) => n.getSourceFile()))) {
                const local = refs.filter((n) => n.getSourceFile() === file);
                const group = { file, edits: local.map((n) => edit(n, n.types[0].getText())), dependencies: [] };
                const inputs = new Set(local.map((n) => n.parent)),
                    names = new Set(extras.map((m) => m.name.text));
                const locals = new Map();
                walk(file, (n) => {
                    if (
                        ts.isParameter(n) &&
                        n.type &&
                        ts.isTypeLiteralNode(n.type) &&
                        n.type.members.length === names.size &&
                        n.type.members.every(
                            (m) =>
                                simple(m) &&
                                names.has(m.name.text) &&
                                m.type.kind === K.UnknownKeyword &&
                                origin(m)?.at(-1) === origin(extras.find((a) => a.name.text === m.name.text))?.at(-1)
                        )
                    )
                        group.edits.push(edit(n.type, alias.name.text));
                    if (
                        !assigned(n) ||
                        !ts.isIdentifier(n.left) ||
                        !ts.isAsExpression(n.right) ||
                        !ts.isPropertyAccessExpression(n.right.expression)
                    )
                        return;
                    const prop = n.right.expression;
                    if (!inputs.has(def(c, prop.expression))) return;
                    const d = def(c, n.left),
                        candidate = types.get(prop.name.text);
                    if (
                        !d ||
                        !ts.isVariableDeclaration(d) ||
                        !d.type ||
                        !ts.isTypeLiteralNode(d.type) ||
                        !candidate ||
                        !d.type.members.every((m) => m.name && candidate.members.has(m.name.text))
                    )
                        return;
                    if (!locals.has(d)) locals.set(d, []);
                    locals.get(d).push({ candidate, cast: n.right });
                });
                for (const [d, items] of locals) {
                    const [{ candidate }] = items;
                    if (items.some((i) => i.candidate !== candidate)) continue;
                    const g = replace({ node: d.type, candidate }, c);
                    if (!g) continue;
                    if (g.dependency) group.dependencies.push(g.dependency);
                    group.edits.push(...g.edits, ...items.map((i) => [i.cast.expression.end, i.cast.end, '']));
                    connectService(c, file, d, candidate, group, groups);
                }
                groups.push(group);
            }
        }
    return groups;
}
// A newly visible handler may use an additional method of the injected
// service. Follow its sole assignment to the concrete provider. Include
// that method only if its real inputs are the forwarded primitive values.
function connectService(c, file, local, owner, group, groups) {
    const writes = new Map(),
        done = new Set();
    walk(file, (n) => {
        if (!assigned(n) || !ts.isIdentifier(n.left)) return;
        const slot = def(c, n.left);
        writes.set(slot, writes.has(slot) ? undefined : c.getTypeAtLocation(n.right));
    });
    walk(file, (n) => {
        if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression) || def(c, n.expression.expression) !== local) return;
        const method = owner.type.getProperty(n.expression.name.text)?.valueDeclaration;
        if (!method || !ts.isMethodDeclaration(method) || !method.body) return;
        for (const [i, arg] of n.arguments.entries()) {
            const slot = def(c, arg),
                param = method.parameters[i],
                provider = writes.get(slot);
            if (!provider || !slot?.type || !ts.isTypeLiteralNode(slot.type) || !param?.type || !ts.isTypeLiteralNode(param.type)) continue;
            if (!c.isTypeAssignableTo(provider, c.getTypeFromTypeNode(slot.type))) continue;
            for (const m of param.type.members) {
                if (
                    !simple(m) ||
                    !ts.isFunctionTypeNode(m.type) ||
                    done.has(m) ||
                    slot.type.members.some((p) => p.name?.text === m.name.text)
                )
                    continue;
                const [sig, extra] = c.getTypeOfPropertyOfType(provider, m.name.text)?.getCallSignatures() ?? [];
                if (!sig || extra || sig.typeParameters || sig.parameters.length !== m.type.parameters.length) continue;
                const edits = [],
                    parts = [];
                const calls = [];
                walk(method.body, (call) => {
                    if (
                        ts.isCallExpression(call) &&
                        ts.isPropertyAccessExpression(call.expression) &&
                        call.expression.name.text === m.name.text &&
                        def(c, call.expression.expression) === param
                    )
                        calls.push(call);
                });
                if (calls.length !== 1) continue;
                const [call] = calls;
                for (const [j, p] of sig.parameters.entries()) {
                    const required = c.getTypeOfSymbolAtLocation(p, arg);
                    const observed = m.type.parameters[j].type;
                    if (![c.getNumberType(), c.getBooleanType(), c.getStringType()].includes(required) || !observed) break;
                    const name = c.typeToString(required);
                    if (c.getTypeFromTypeNode(observed) !== required) {
                        const forwarded = call.arguments[j] && def(c, call.arguments[j]);
                        const src = n.arguments[method.parameters.indexOf(forwarded)];
                        if (
                            observed.kind !== K.UnknownKeyword ||
                            !src ||
                            forwarded?.type?.kind !== K.UnknownKeyword ||
                            !c.isTypeAssignableTo(c.getTypeAtLocation(src), required)
                        )
                            break;
                        edits.push(edit(observed, name), edit(forwarded.type, name));
                    }
                    parts.push(m.type.parameters[j].name.text + ': ' + name);
                }
                if (parts.length !== sig.parameters.length || new Set(edits.map((e) => e[0])).size !== edits.length) continue;
                const declaration = provider.getProperty(m.name.text)?.valueDeclaration;
                const key = declaration && origin(declaration);
                if (!key) continue;
                const marker = declaration.getFullText().slice(0, declaration.getLeadingTriviaWidth()).trim();
                const at = slot.type.members.at(-1)?.end;
                if (at === undefined || m.type.type.kind !== K.UnknownKeyword) continue;
                const result = c.typeToString(sig.getReturnType());
                if (!/^(number|boolean|string|null|undefined|void)( \| (null|undefined))*$/.test(result)) continue;
                group.edits.push([at, at, '\n' + marker + '\n' + m.name.text + ': (' + parts.join(', ') + ') => ' + result + ';\n']);
                if (edits.length) groups.push({ file: method.getSourceFile(), edits });
                done.add(m);
            }
        }
    });
}
