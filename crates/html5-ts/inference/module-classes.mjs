import { applyEdits, K, ts, walk } from './compiler.mjs';
import { classMethodEdits } from './class-signatures.mjs';

const flags = (node, mask) => !!(ts.getCombinedModifierFlags(node) & mask);
const exported = (node) => flags(node, ts.ModifierFlags.Export);
const comments = (node) =>
    (ts.getLeadingCommentRanges(node.getSourceFile().text, node.pos) ?? []).map(({ pos, end }) =>
        node.getSourceFile().text.slice(pos, end)
    );
const within = (node, owner) => node.pos >= owner.pos && node.end <= owner.end;

function fragment(file, start, end, edits) {
    return applyEdits(
        file.text.slice(start, end),
        edits.filter(([a, b]) => a >= start && b <= end).map(([a, b, text]) => [a - start, b - start, text])
    );
}

function lexical(node) {
    if (
        node.kind === K.ThisKeyword ||
        node.kind === K.SuperKeyword ||
        ts.isMetaProperty(node) ||
        (ts.isIdentifier(node) && ['arguments', 'eval'].includes(node.text))
    )
        return true;
    if (ts.isFunctionLike(node) && !ts.isArrowFunction(node)) return false;
    return ts.forEachChild(node, lexical);
}

// A private binding can move only if all of its uses move too. Leave
// declarations on the other side of registration or top-level effects in
// their original scope. Use symbols to distinguish shadowed locals.
function privateState(file, stmt, object, checker, owner) {
    const names = new Set(object.properties.map((m) => m.name.text));
    const index = file.statements.indexOf(stmt);
    const slots = new Map();
    const aliases = new Map();
    for (const dir of [-1, 1]) {
        for (let i = index + dir; i >= 0 && i < file.statements.length; i += dir) {
            const step = file.statements[i];
            if (!ts.isVariableStatement(step) || exported(step) || step.declarationList.declarations.length !== 1) break;
            const [decl] = step.declarationList.declarations;
            if (!ts.isIdentifier(decl.name) || names.has(decl.name.text) || !/^(?:field|method)_\d+$/.test(decl.name.text)) break;
            const symbol = checker.getSymbolAtLocation(decl.name);
            const init = decl.initializer;
            if (
                !symbol ||
                (!decl.type && (!init || init.kind === K.NullKeyword || init.getText() === 'undefined')) ||
                (init && lexical(init))
            )
                break;
            const readonly = !!(step.declarationList.flags & ts.NodeFlags.Const);
            const alias =
                dir > 0 &&
                readonly &&
                init &&
                ts.isPropertyAccessExpression(init) &&
                init.expression.getText() === owner &&
                object.properties.find((m) => ts.isMethodDeclaration(m) && m.name.text === init.name.text);
            slots.set(symbol, { step, decl, dir, readonly, alias, uses: [] });
        }
    }
    const refs = [];
    if (!slots.size) return { refs, before: [], after: [], aliases };
    walk(file, (n) => {
        if (!ts.isIdentifier(n)) return;
        const short = ts.isShorthandPropertyAssignment(n.parent) && n.parent.name === n;
        const sym = short ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n);
        const slot = slots.get(sym);
        if (!slot || slot.decl.name === n) return;
        slot.uses.push({ node: n, short });
    });
    const groups = [-1, 1].map((dir) => [...slots.values()].filter((s) => s.dir === dir));
    const [before, after] = groups;
    // A field can be referenced by a helper on the opposite side of the
    // public declaration. Re-evaluate that dependency when either side shrinks.
    let changed;
    do {
        changed = false;
        for (const group of groups) {
            const first = before.at(-1)?.step ?? stmt;
            const last = after.at(-1)?.step ?? stmt;
            const stop = group.findIndex((s) =>
                s.uses.some(
                    ({ node }) =>
                        node.pos < first.pos ||
                        node.end > last.end ||
                        ts.findAncestor(node, ts.isTypeQueryNode) ||
                        (s.decl.initializer &&
                            ts.isArrowFunction(s.decl.initializer) &&
                            !s.decl.initializer.type &&
                            within(node, s.decl.initializer)) ||
                        checker.resolveName(owner, node, ts.SymbolFlags.Value, false)?.valueDeclaration !==
                            stmt.declarationList.declarations[0]
                )
            );
            if (stop < 0) continue;
            group.length = stop;
            changed = true;
        }
    } while (changed);
    for (const slot of [...before, ...after]) {
        if (slot.alias && !slot.uses.length) aliases.set(slot.alias, [...(aliases.get(slot.alias) ?? []), ...comments(slot.step)]);
        for (const { node, short } of slot.uses)
            refs.push([node.getStart(), node.end, (short ? node.text + ': ' : '') + owner + '.#' + node.text]);
    }
    return { refs, before: before.reverse(), after, aliases };
}

function arrowMethod(file, key, fn, edits) {
    if (lexical(fn) || fn.modifiers?.length || fn.typeParameters || fn.getText()[0] !== '(') return;
    const signature = fragment(file, fn.getStart(), fn.equalsGreaterThanToken.getStart(), edits).trim();
    const body = fragment(file, fn.body.getStart(), fn.body.end, edits);
    return key + signature + (ts.isBlock(fn.body) ? body : '{return ' + body + ';}');
}

function promote(file, stmt, decl, api, object, checker) {
    if (
        api.heritageClauses ||
        api.typeParameters ||
        exported(api) ||
        !object.properties.length ||
        object.properties.some(
            (p) => !p.name || !ts.isIdentifier(p.name) || ['prototype', '__proto__', 'constructor'].includes(p.name.text)
        )
    )
        return [];
    const owner = decl.name.text;
    const members = new Map(api.members.map((m) => [m.name?.getText(), m]));
    if (members.size !== api.members.length || members.has(undefined)) return [];
    const { refs, before, after, aliases } = privateState(file, stmt, object, checker, owner);
    const types = [];
    walk(file, (n) => {
        if (
            ts.isTypeReferenceNode(n) &&
            n.typeName.getText() === api.name.text &&
            !within(n, api) &&
            !within(n, decl.type ?? api) &&
            (!ts.isAsExpression(decl.initializer) || !within(n, decl.initializer.type))
        )
            types.push([n.getStart(), n.end, 'typeof ' + owner]);
    });
    const edits = [...refs, ...types];
    function field({ step, decl, readonly, alias, uses }) {
        if (alias && !uses.length) return '';
        const prefix = comments(step).join('\n') + '\nstatic ';
        if (readonly && !decl.type && decl.initializer && ts.isArrowFunction(decl.initializer)) {
            const fn = decl.initializer.type && arrowMethod(file, '#' + decl.name.text, decl.initializer, edits);
            if (fn) return prefix + fn;
        }
        return prefix + (readonly ? 'readonly ' : '') + '#' + fragment(file, decl.getStart(), decl.end, edits) + ';';
    }
    const body = before.map(field);
    body.push('private constructor() {}');
    for (const prop of object.properties) {
        const key = prop.name.text;
        const member = members.get(key);
        if (!member) return [];
        members.delete(key);
        const prefix = [...(aliases.get(prop) ?? []), ...comments(member), ...comments(prop)];
        const leading = [...new Set(prefix)].join('\n') + '\nstatic ';
        if (ts.isMethodDeclaration(prop)) {
            const signature = classMethodEdits(prop, member, checker);
            if (!signature && (!ts.isAsExpression(decl.initializer) || prop.parameters.some((p) => !p.type))) return [];
            if (!signature && member.type?.kind === K.UnknownKeyword) {
                // A method replaced during registration needs a callable field
                // that accepts the final signature and the initial function.
                const assignments = file.statements
                    .filter(ts.isExpressionStatement)
                    .map((s) => s.expression)
                    .filter(
                        (e) => ts.isBinaryExpression(e) && e.operatorToken.kind === K.EqualsToken && e.left.getText() === owner + '.' + key
                    );
                const replacement = assignments[0]?.right;
                if (assignments.length !== 1 || !ts.isArrowFunction(replacement) || ts.forEachChild(prop.body, lexical)) return [];
                const type = checker.getTypeAtLocation(replacement);
                if (!checker.isTypeAssignableTo(checker.getTypeAtLocation(prop), type)) return [];
                const annotation = checker.typeToString(type, prop, ts.TypeFormatFlags.NoTruncation);
                body.push(
                    leading +
                        key +
                        ': ' +
                        annotation +
                        ' = ' +
                        fragment(file, prop.name.end, prop.body.getStart(), edits) +
                        '=> ' +
                        fragment(file, prop.body.getStart(), prop.end, edits) +
                        ';'
                );
            } else body.push(leading + fragment(file, prop.getStart(), prop.end, [...edits, ...(signature ?? [])]));
        } else if (ts.isPropertyAssignment(prop) || ts.isShorthandPropertyAssignment(prop)) {
            if (!member.type) return [];
            const init = prop.initializer ?? prop.name;
            if (ts.isArrowFunction(init)) {
                const signature = classMethodEdits(init, member, checker);
                const method = signature && arrowMethod(file, key, init, [...edits, ...signature]);
                if (method) {
                    body.push(leading + method);
                    continue;
                }
            }
            const value = fragment(file, init.getStart(), init.end, edits);
            const inferred =
                ts.isAsExpression(decl.initializer) &&
                ts.isIdentifier(init) &&
                !checker.isTypeAssignableTo(checker.getTypeAtLocation(init), checker.getTypeFromTypeNode(member.type));
            body.push(leading + key + (inferred ? '' : ': ' + member.type.getText()) + ' = ' + value + ';');
        } else return [];
    }
    if (members.size && !ts.isAsExpression(decl.initializer)) return [];
    for (const [key, m] of members) {
        if (!ts.isPropertySignature(m) || !m.type) return [];
        let type = m.type.getText();
        if (m.type.kind === K.UnknownKeyword) {
            const targets = new Set();
            for (const other of file.statements) {
                if (!ts.isExpressionStatement(other)) continue;
                let expr = other.expression;
                if (!ts.isBinaryExpression(expr) || expr.operatorToken.kind !== K.EqualsToken || expr.left.getText() !== owner + '.' + key)
                    continue;
                while (ts.isBinaryExpression(expr) && expr.operatorToken.kind === K.EqualsToken) expr = expr.right;
                if (ts.isIdentifier(expr) && checker.getSymbolAtLocation(expr)?.flags & ts.SymbolFlags.Alias) targets.add(expr.text);
                else targets.add(null);
            }
            if (targets.size === 1 && !targets.has(null)) type = 'typeof ' + [...targets][0];
        }
        body.push(comments(m).join('\n') + '\nstatic ' + key + (m.questionToken ? '?' : '') + ': ' + type + ';');
    }
    body.push(...after.map(field));
    const result = [];
    for (const node of [api, ...before.map((s) => s.step), ...after.map((s) => s.step)]) {
        const preserved = comments(node).filter((c) => !c.includes(' obf: ') && !c.includes('mapped synthetic'));
        result.push([node.pos, node.end, node === api && preserved.length ? '\n' + preserved.join('\n') + '\n' : '']);
    }
    result.push([stmt.getStart(), stmt.end, 'export class ' + owner + ' {\n' + body.filter(Boolean).join('\n\n') + '\n}']);
    for (const t of types) if (!result.some(([a, b]) => a <= t[0] && b >= t[1])) result.push(t);
    return result;
}

export function moduleClasses(file, checker) {
    if (!file.text.includes('Api {')) return [];
    for (const stmt of file.statements) {
        if (!ts.isVariableStatement(stmt) || !exported(stmt) || !(stmt.declarationList.flags & ts.NodeFlags.Const)) continue;
        const [decl, extra] = stmt.declarationList.declarations;
        if (extra || !ts.isIdentifier(decl.name) || !decl.initializer) continue;
        const apiName = decl.name.text + 'Api';
        const annotation = decl.type ?? (ts.isAsExpression(decl.initializer) ? decl.initializer.type : null);
        if (annotation?.getText() !== apiName) continue;
        const object = ts.skipOuterExpressions(decl.initializer);
        const api = file.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === apiName);
        if (api && ts.isObjectLiteralExpression(object)) return promote(file, stmt, decl, api, object, checker);
    }
    return [];
}
