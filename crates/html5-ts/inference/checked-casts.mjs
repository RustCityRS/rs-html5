import { K, ts, applyEdits } from './compiler.mjs';

// Test the calls as a whole, including every overload and contextual
// callback. A receiver and its arguments can each mask the other's type.
// Only try an assertion in a use, never an initializer that defines an API.
function candidates(file, checker) {
    const sites = new Map();
    function visit(n) {
        if (ts.isTypeNode(n)) return;
        if (ts.isAsExpression(n)) {
            visit(n.expression);
            if (ts.isTypeReferenceNode(n.type) && n.type.typeName.text === 'const') return;
            const value = ts.skipParentheses(n.expression);
            if (
                ts.isObjectLiteralExpression(value) ||
                ts.isArrayLiteralExpression(value) ||
                ts.isFunctionLike(value) ||
                ts.isClassExpression(value) ||
                ts.isLiteralExpression(value) ||
                value.kind === K.NullKeyword
            )
                return;
            let use = n;
            while (ts.isParenthesizedExpression(use.parent)) use = use.parent;
            const parent = use.parent;
            if (ts.isReturnStatement(parent) && !ts.findAncestor(parent, ts.isFunctionLike)?.type) return;
            const applied = (ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.expression === use;
            const property = (ts.isPropertyAccessExpression(parent) || ts.isElementAccessExpression(parent)) && parent.expression === use;
            const lhs = ts.isBinaryExpression(parent) && parent.left === use && parent.operatorToken.kind === K.EqualsToken;
            if (!applied && !property && !lhs) {
                if (
                    !ts.isCallExpression(parent) &&
                    !ts.isNewExpression(parent) &&
                    !ts.isBinaryExpression(parent) &&
                    !ts.isReturnStatement(parent)
                )
                    return;
                const input = checker.getTypeAtLocation(value);
                if (input.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never | ts.TypeFlags.Unknown | ts.TypeFlags.TypeParameter)) return;
                if (!checker.isTypeAssignableTo(input, checker.getTypeFromTypeNode(n.type))) return;
            }
            const type = checker.getTypeAtLocation(value);
            if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never | ts.TypeFlags.TypeParameter)) return;
            if (applied) {
                const signatures = ts.isNewExpression(parent) ? type.getConstructSignatures() : type.getCallSignatures();
                const args = parent.arguments ?? [];
                if (
                    !signatures.some(
                        (s) =>
                            s.minArgumentCount <= args.length &&
                            (s.parameters.length >= args.length || s.parameters.at(-1)?.valueDeclaration?.dotDotDotToken)
                    )
                )
                    return;
                if (!signatures.some((s) => !(s.getReturnType().flags & ts.TypeFlags.Any))) return;
            }
            if (property && ts.isPropertyAccessExpression(parent) && !type.getNonNullableType().getProperty(parent.name.text)) return;
            if (property && ts.isElementAccessExpression(parent) && !checker.getIndexInfosOfType(type.getNonNullableType()).length) return;
            const start = n.expression.end,
                end = n.end;
            if (/\/\*(?!\*)|\/\/(?!\s*\d+ obf:)/.test(file.text.slice(start, end))) return;
            const statement = ts.findAncestor(n, ts.isStatement);
            if (!statement) return;
            sites.set(n, { start, end, statement, applied, property });
            return;
        }
        ts.forEachChild(n, visit);
    }
    visit(file);
    return sites;
}

// Keep offsets stable while checking each batch. Diagnostics on an argument
// may be caused by the function signature rather than the argument itself.
function rewrite(file, sites, pad) {
    const edits = [];
    for (const { start, end } of sites.values()) edits.push([start, end, pad ? ' '.repeat(end - start) : '']);
    return applyEdits(file.text, edits);
}

// Once a caller is typed, an old non-null assertion can be unnecessary.
// Only test consumers with their own type context. Do not change an
// inferred binding, a return signature, or generic overload resolution.
function nullableUses(file, checker) {
    const sites = new Map();
    function visit(node) {
        if (ts.isTypeNode(node)) return;
        ts.forEachChild(node, visit);
        if (!ts.isNonNullExpression(node) || node.end !== node.expression.end + 1) return;
        let use = node;
        while (ts.isParenthesizedExpression(use.parent)) use = use.parent;
        const p = use.parent;
        const cast = ts.isAsExpression(p) && p.expression === use;
        const access = (ts.isPropertyAccessExpression(p) || ts.isElementAccessExpression(p)) && p.expression === use;
        const fn = (ts.isCallExpression(p) || ts.isNewExpression(p)) && p.expression === use;
        const typed = ts.isVariableDeclaration(p) && p.type && p.initializer === use;
        const store =
            ts.isBinaryExpression(p) && p.right === use && p.operatorToken.kind === K.EqualsToken && ts.isExpressionStatement(p.parent);
        if (!cast && !access && !fn && !typed && !store) return;
        const input = checker.getTypeAtLocation(node.expression);
        if (!cast && input !== checker.getTypeAtLocation(node) && !typed && !store) return;
        if (store && ts.isIdentifier(p.left)) {
            const decl = checker.getSymbolAtLocation(p.left)?.valueDeclaration;
            if (!decl?.type) return;
        }
        const statement = ts.findAncestor(node, ts.isStatement);
        if (!statement) return;
        sites.set(node, { start: node.expression.end, end: node.end, statement });
    }
    visit(file);
    return sites;
}

export function checkedNonNull(sources, inspect, base) {
    return checkedCasts(sources, inspect, base, nullableUses);
}

export function checkedCasts(sources, inspect, base, collect = candidates) {
    const edits = new Map(),
        checker = base.program.getTypeChecker();
    const keys = [...sources.keys()];
    for (const [i, file] of base.files.entries()) {
        if (file.fileName.includes('/host/') || !file.text.includes(collect === candidates ? ' as ' : '!')) continue;
        const sites = collect(file, checker);
        if (sites.size) edits.set(file.fileName, { file, path: keys[i], sites });
    }
    if (!edits.size) return base;
    for (let round = 0; round < 5; round++) {
        for (const { file, path, sites } of edits.values()) sources.set(path, rewrite(file, sites, true));
        const next = inspect();
        if (!next.diagnostics.length) {
            for (const { file, path, sites } of edits.values()) sources.set(path, rewrite(file, sites, false));
            const result = inspect();
            if (!result.diagnostics.length) return result;
            break;
        }
        let progress = false;
        for (const diag of next.diagnostics) {
            if (!diag.file || diag.start === undefined) continue;
            const change = edits.get(diag.file.fileName);
            if (!change || !change.sites.size) continue;
            const at = diag.start;
            const token = ts.getTokenAtPosition(change.file, at);
            const statement = ts.findAncestor(token, ts.isStatement);
            for (const [node, site] of change.sites) {
                const p = node.parent;
                if (
                    !round &&
                    !(node.pos <= at && at <= node.end) &&
                    !((site.applied || site.property) && p.parent.pos <= at && at <= p.parent.end)
                )
                    continue;
                if (round === 1 && site.statement !== statement) continue;
                if (round === 2 && !(site.statement.pos <= at && at <= site.statement.end)) continue;
                change.sites.delete(node);
                progress = true;
            }
        }
        if (!progress && round >= 3) break;
    }
    for (const { file, path } of edits.values()) sources.set(path, file.text);
    return base;
}
