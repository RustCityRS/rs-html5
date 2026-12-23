import { dirname, relative } from 'node:path';
import { K, ts, walk, parameters, relatedSignatures } from './compiler.mjs';
import { identities } from './identities.mjs';

function nameIn(checker, type, site) {
    const text = checker.typeToString(type, site, ts.TypeFormatFlags.NoTruncation);
    if (/\b(?:any|unknown|never|import)\b|[{}]|\[['"]/.test(text)) return;
    return text;
}

function signature(checker, call) {
    const target = ts.skipOuterExpressions(call.expression);
    let type = checker.getTypeAtLocation(target);
    if (ts.isPropertyAccessExpression(target)) {
        const receiver = checker.getTypeAtLocation(ts.skipOuterExpressions(target.expression));
        type = checker.getTypeOfPropertyOfType(receiver, target.name.text);
        if (!type) return;
    }
    const [sig, extra] = ts.isNewExpression(call) ? type.getConstructSignatures() : type.getCallSignatures();
    if (!extra && sig && !sig.typeParameters) return sig;
}

// Return annotations inferred before the cache and list contracts were
// resolved may have absorbed all the useful branches into unknown.
export function forwardedResults(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        walk(file, (fn) => {
            if (
                !ts.isMethodDeclaration(fn) ||
                !fn.body ||
                fn.asteriskToken ||
                fn.type?.kind !== K.UnknownKeyword ||
                fn.modifiers?.some((m) => m.kind === K.AsyncKeyword)
            )
                return;
            const results = [];
            let forwarded = false;
            function collect(node) {
                if (ts.isFunctionLike(node) || ts.isClassLike(node)) return;
                if (!ts.isReturnStatement(node)) return ts.forEachChild(node, collect);
                const value = node.expression;
                if (!value) {
                    results.push(checker.getUndefinedType());
                    return;
                }
                let type = checker.getTypeAtLocation(value);
                if (ts.isCallExpression(value)) {
                    const sig = signature(checker, value);
                    if (sig && type.flags & ts.TypeFlags.Unknown) type = checker.getReturnTypeOfSignature(sig);
                    forwarded = true;
                } else if (value.kind === K.ThisKeyword && ts.isClassDeclaration(fn.parent) && fn.parent.name) {
                    type = checker.getTypeAtLocation(fn.parent.name);
                }
                results.push(checker.getBaseTypeOfLiteralType(type));
            }
            collect(fn.body);
            if (!forwarded || !results.length) return;
            const type = checker.getUnionType(results);
            const text = nameIn(checker, type, fn);
            if (!text || text === 'void' || text === 'undefined') return;
            const edits = [];
            for (const api of relatedSignatures(fn, checker)) {
                if (api.getSourceFile() === file && api.type?.kind === K.UnknownKeyword)
                    edits.push([api.type.getStart(), api.type.end, text]);
            }
            if (edits.length) groups.push({ file, name: 'forwarded result ' + text, edits });
        });
    }
    return groups;
}

function implementation(checker, sig, index) {
    const decl = sig.declaration;
    if (!decl || !ts.isConstructorTypeNode(decl) || !ts.isAsExpression(decl.parent)) return;
    const cls = checker.getTypeAtLocation(decl.parent.expression).symbol?.valueDeclaration;
    if (!cls || !ts.isClassDeclaration(cls)) return;
    return cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body)?.parameters[index];
}

// An indexed implementation parameter can be the only evidence left
// for a forwarded constructor argument. Resolve its complete method set
// against actual exports in the same script, never against name fragments.
function service(checker, index, parameter, site) {
    if (!parameter?.type || !ts.isIndexedAccessTypeNode(parameter.type)) return;
    const shape = checker.getTypeFromTypeNode(parameter.type);
    const keys = shape.getProperties();
    if (keys.length < 3 || !keys.every((k) => checker.getTypeOfPropertyOfType(shape, k.name)?.getCallSignatures().length)) return;
    const available = index.byMember.get(keys[0].name);
    const [candidate, extra] = [...(available ?? [])].filter(
        (c) => keys.every((k) => c.members.has(k.name)) && checker.isTypeAssignableTo(c.type, shape)
    );
    if (!candidate || extra || candidate.kind !== 'singleton') return;
    const { name, file } = candidate;
    const existing = checker.resolveName(name, site, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
    let dependency;
    if (existing) {
        const resolved = existing.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing;
        if (!resolved.declarations?.some((d) => d.getSourceFile() === file)) return;
    } else {
        let path = relative(dirname(site.getSourceFile().fileName), file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
        if (!path.startsWith('.')) path = './' + path;
        dependency = { name, path };
    }
    return { text: 'typeof ' + name, dependency };
}

export function forwardedInputs(program, files) {
    const checker = program.getTypeChecker();
    let index;
    const slots = new Map();
    const forwards = new Map();
    for (const file of files)
        walk(file, (call) => {
            if ((!ts.isNewExpression(call) && !ts.isCallExpression(call)) || !call.arguments?.length) return;
            let sig;
            for (const [i, arg] of call.arguments.entries()) {
                const ref = ts.skipOuterExpressions(arg);
                if (!ts.isIdentifier(ref)) continue;
                const param = checker.getSymbolAtLocation(ref)?.valueDeclaration;
                if (
                    !param ||
                    !ts.isParameter(param) ||
                    param.type?.kind !== K.UnknownKeyword ||
                    !ts.isMethodDeclaration(param.parent) ||
                    param.dotDotDotToken ||
                    param.initializer ||
                    param.parent !== ts.findAncestor(call, ts.isFunctionLike)
                )
                    continue;
                sig ??= signature(checker, call);
                const input = sig?.parameters[i]?.valueDeclaration;
                if (!input?.type || !ts.isParameter(input) || input.dotDotDotToken || input.getSourceFile().isDeclarationFile) continue;
                let text, dependency;
                if (input.type.kind === K.UnknownKeyword && ts.isCallExpression(call) && input.getSourceFile() === file) {
                    if (!forwards.has(input)) forwards.set(input, new Set());
                    forwards.get(input).add(param);
                    continue;
                }
                if (input.type.kind === K.UnknownKeyword && ts.isNewExpression(call)) {
                    const actual = implementation(checker, sig, i);
                    if (!actual?.type || !ts.isIndexedAccessTypeNode(actual.type)) continue;
                    const match = service(checker, (index ??= identities(checker, files)), actual, param);
                    if (match) ({ text, dependency } = match);
                } else if (ts.isAsExpression(ts.skipParentheses(arg)) || input.getSourceFile() === file) {
                    // A public singleton is named by its value. Printing its
                    // inferred type can expose a private API in another module.
                    text =
                        input.getSourceFile() === file && input.type.getText().startsWith('typeof ')
                            ? input.type.getText()
                            : nameIn(checker, checker.getTypeFromTypeNode(input.type), param);
                }
                if (!text || ['null', 'undefined', 'void', 'this'].includes(text)) continue;
                if (!slots.has(param)) slots.set(param, { file, text, dependency, optional: !!input.questionToken });
                const slot = slots.get(param);
                if (slot.text !== text) slot.conflict = true;
                if (!input.questionToken) slot.optional = false;
            }
        });
    // A forwarded argument can pass through several methods. Change the
    // wrapper and target together so neither temporarily rejects its caller.
    for (const [input, slot] of slots) {
        if (slot.conflict) continue;
        for (const param of forwards.get(input) ?? []) {
            if (!slots.has(param)) slots.set(param, { ...slot });
            else if (slots.get(param).text !== slot.text) slots.get(param).conflict = true;
        }
    }
    const groups = [];
    for (const [param, { file, text, dependency, conflict, optional }] of slots) {
        if (conflict) continue;
        const fn = param.parent;
        const position = parameters(fn).indexOf(param);
        const edits = [];
        for (const api of relatedSignatures(fn, checker)) {
            const input = parameters(api)[position];
            if (api.getSourceFile() !== file || input?.type?.kind !== K.UnknownKeyword) continue;
            const last = api.parameters.at(-1) === input;
            if (optional && last && !input.questionToken) edits.push([input.name.end, input.name.end, '?']);
            edits.push([input.type.getStart(), input.type.end, optional && !last && !input.questionToken ? text + ' | undefined' : text]);
        }
        if (edits.length) groups.push({ file, name: 'forwarded input ' + text, edits, dependency, proven: !!dependency });
    }
    return groups;
}
