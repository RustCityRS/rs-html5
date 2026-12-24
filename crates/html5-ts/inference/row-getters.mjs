import { K, parameters, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;

function lengthOnly(type) {
    if (!type || !ts.isTypeLiteralNode(type) || type.members.length !== 1) return false;
    const [p] = type.members;
    return ts.isPropertySignature(p) && p.name.text === 'length' && p.type?.kind === K.NumberKeyword;
}

function rows(checker, program, type) {
    if (!checker.isArrayType(type)) return false;
    const row = type.getNumberIndexType();
    return (
        row?.getNumberIndexType() === checker.getNumberType() &&
        (checker.isArrayType(row) ||
            (!!row.getProperty('BYTES_PER_ELEMENT') &&
                row.getSymbol()?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))))
    );
}

// Trace an options getter to the objects actually passed by callers. Do
// not derive a getter's contract from a consumer's asserted element type.
function getter(checker, program, fn, call, sites) {
    if (!ts.isCallExpression(call) || call.arguments.length || !ts.isPropertyAccessExpression(call.expression)) return;
    const name = call.expression.name.text;
    const owner = call.expression.expression;
    if (!ts.isPropertyAccessExpression(owner) || !ts.isIdentifier(owner.expression)) return;
    const param = checker.getSymbolAtLocation(owner.expression)?.valueDeclaration;
    const index = parameters(fn).indexOf(param);
    if (index < 0) return;
    const signature = checker.getResolvedSignature(call)?.declaration;
    if (!signature || !lengthOnly(signature.type) || ts.findAncestor(signature, ts.isParameter) !== param) return;
    const types = new Set();
    for (const site of sites) {
        const opts = site.arguments[index];
        if (!opts && (param.initializer || param.questionToken)) continue;
        if (
            !opts ||
            !ts.isObjectLiteralExpression(opts) ||
            !opts.properties.every((p) => ts.isPropertyAssignment(p) && ts.isIdentifier(p.name))
        )
            return;
        const members = opts.properties.filter((p) => p.name.text === owner.name.text);
        if (!members.length) continue;
        if (members.length !== 1) return;
        const src = members[0].initializer;
        const obj = checker.getTypeAtLocation(raw(src));
        const member = checker.getTypeOfPropertyOfType(obj, name);
        const [sig, more] = member?.getCallSignatures() ?? [];
        if (!sig?.declaration?.body || more || sig.minArgumentCount || !rows(checker, program, sig.getReturnType())) return;
        types.add(checker.typeToString(sig.getReturnType(), signature));
    }
    if (types.size === 1) return { node: signature.type, type: [...types][0] };
}

// An array can be populated from both a getter and typed allocations.
// Preserve the two distinct row types, including typed arrays, instead
// of assuming that every vector is a plain number[].
export function rowGetters(program, files) {
    const checker = program.getTypeChecker();
    const found = new Map();
    for (const file of files) {
        if (!file.text.includes('typeof ') || !file.text.includes(' as ') || !file.text.includes('length')) continue;
        walk(file, (n) => {
            if (!ts.isVariableDeclaration(n) || !n.type || !ts.isIdentifier(n.name)) return;
            const parts = ts.isUnionTypeNode(n.type) ? n.type.types : [n.type];
            const [q, other] = parts.filter((t) => t.kind !== K.UndefinedKeyword);
            if (!q || other || !ts.isTypeQueryNode(q) || !ts.isIdentifier(q.exprName)) return;
            const src = checker.getSymbolAtLocation(q.exprName)?.valueDeclaration;
            const fn = ts.findAncestor(n, ts.isFunctionLike);
            if (
                !src ||
                !ts.isVariableDeclaration(src) ||
                !lengthOnly(src.type) ||
                !fn?.body ||
                ts.findAncestor(src, ts.isFunctionLike) !== fn
            )
                return;
            if (!found.has(fn)) found.set(fn, { sites: [], roots: [] });
            found.get(fn).roots.push({ n, src, q });
        });
    }
    if (!found.size) return [];
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isCallExpression(n) && !ts.isNewExpression(n)) return;
            if (!n.arguments?.length) return;
            const type = checker.getTypeAtLocation(raw(n.expression));
            for (const sig of ts.isCallExpression(n) ? type.getCallSignatures() : type.getConstructSignatures()) {
                found.get(sig.declaration)?.sites.push(n);
            }
        });
    const groups = [];
    for (const [fn, { sites, roots }] of found) {
        if (!sites.length) continue;
        const file = fn.getSourceFile();
        const locked = new Set();
        for (const { n, src, q } of roots) {
            const stores = [],
                input = [],
                casts = [];
            const decl = (id) => ts.isIdentifier(id) && checker.getSymbolAtLocation(id)?.valueDeclaration;
            if (src.initializer) input.push(src.initializer);
            if (n.initializer) stores.push(n.initializer);
            let valid = true;
            walk(fn.body, (x) => {
                if (ts.isIdentifier(x) && ts.isAssignmentTarget(x)) {
                    const d = decl(x);
                    if (d !== n && d !== src) return;
                    if (
                        !ts.isBinaryExpression(x.parent) ||
                        x.parent.operatorToken.kind !== K.EqualsToken ||
                        x.parent.left !== x ||
                        ts.findAncestor(x, ts.isFunctionLike) !== fn
                    )
                        valid = false;
                    else (d === n ? stores : input).push(x.parent.right);
                }
                if (ts.isAsExpression(x) && ts.isIntersectionTypeNode(x.type) && decl(raw(x.expression)) === n) {
                    const use = ts.isParenthesizedExpression(x.parent) ? x.parent.parent : x.parent;
                    if (ts.isElementAccessExpression(use) && raw(use.expression) === raw(x.expression)) casts.push(x);
                }
            });
            if (!valid || input.length !== 1 || !casts.length || locked.has(src)) continue;
            const result = getter(checker, program, fn, input[0], sites);
            if (!result || locked.has(result.node)) continue;
            const types = new Set();
            let alias = false;
            for (const value of stores) {
                const type = checker.getTypeAtLocation(value);
                if (type.flags & ts.TypeFlags.Undefined) continue;
                if (decl(value) === src) {
                    alias = true;
                    continue;
                }
                if (
                    ts.isCallExpression(value) &&
                    ts.isPropertyAccessExpression(value.expression) &&
                    value.expression.name.text === 'concat'
                ) {
                    const receiver = value.expression.expression;
                    const cast = ts.skipParentheses(receiver);
                    if (
                        !ts.isAsExpression(cast) ||
                        decl(raw(cast)) !== n ||
                        !value.arguments.length ||
                        !value.arguments.every((a) => rows(checker, program, checker.getTypeAtLocation(raw(a))))
                    ) {
                        valid = false;
                        break;
                    }
                    casts.push(cast);
                    continue;
                }
                if (!ts.isNewExpression(value) || !rows(checker, program, type)) {
                    valid = false;
                    break;
                }
                const element = value.typeArguments?.[0];
                const explicit =
                    element &&
                    checker.getTypeAtLocation(element) === type.getNumberIndexType() &&
                    (ts.isTypeReferenceNode(element) || ts.isArrayTypeNode(element));
                types.add(explicit ? element.getText() + '[]' : checker.typeToString(type, n));
            }
            if (!valid || !alias || !types.size || casts.some((c) => /\/\/|\/\*/.test(c.parent.getText()))) continue;
            types.add(result.type);
            locked.add(src);
            locked.add(result.node);
            groups.push({
                file,
                edits: [
                    [result.node.getStart(), result.node.end, result.type],
                    [src.type.getStart(), src.type.end, result.type],
                    [q.getStart(), q.end, [...types].join(' | ')],
                    ...casts.map((c) => {
                        const target = ts.isParenthesizedExpression(c.parent) ? c.parent : c;
                        return [target.getStart(), target.end, c.expression.getText()];
                    })
                ]
            });
        }
    }
    return groups;
}
