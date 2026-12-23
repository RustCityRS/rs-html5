import { dirname, relative } from 'node:path';
import { applyEdits, K, ts, walk } from './compiler.mjs';
const raw = ts.skipOuterExpressions;
const assignment = (n) =>
    ts.isExpressionStatement(n) && ts.isBinaryExpression(n.expression) && n.expression.operatorToken.kind === K.EqualsToken
        ? n.expression
        : null;
const local = (n, checker) => (ts.isIdentifier(n) ? checker.getSymbolAtLocation(n)?.valueDeclaration : undefined);
const mapped = (m) =>
    (ts.getLeadingCommentRanges(m.getSourceFile().text, m.pos) ?? []).map((c) => m.getSourceFile().text.slice(c.pos, c.end)).join('\n');

function captures(steps, decl, checker) {
    let found = false;
    for (const step of steps)
        walk(step, (n) => {
            if (ts.isIdentifier(n) && n.text === decl.name.text && local(n, checker) === decl) found = true;
        });
    return found;
}

// A split initialization publishes some methods in the literal, some with
// Object.assign and others as named helpers that also call each other.
function complete(file, decl, api, checker, files) {
    const fn = decl.initializer;
    const body = fn.body,
        steps = body.statements;
    const end = steps.at(-1);
    if (!end || !ts.isReturnStatement(end) || !end.expression) return;
    const result = local(end.expression, checker);
    if (!result || !ts.isVariableDeclaration(result) || !result.initializer || result.parent.parent.parent !== body) return;
    const obj = raw(result.initializer);
    if (!ts.isObjectLiteralExpression(obj)) return;
    const missing = new Map(api.members.map((m) => [m.name?.text, m]));
    for (const prop of obj.properties) missing.delete(prop.name?.text);
    if (!missing.size) {
        // Some objects keep their callable factory. Separate methods that
        // were originally supplied in successive registration statements.
        const gaps = [];
        for (let i = 1; i < obj.properties.length; i++) {
            const previous = obj.properties[i - 1],
                next = obj.properties[i];
            if (
                ts.isMethodDeclaration(previous) &&
                ts.isMethodDeclaration(next) &&
                !/\n[ \t]*\n/.test(file.text.slice(previous.end, next.getStart()))
            )
                gaps.push([next.pos, next.pos, '\n']);
        }
        return gaps.length ? gaps : undefined;
    }
    const methods = [],
        aliases = [],
        removed = new Set(),
        edits = [];
    const writes = new Map();
    for (const s of steps) {
        const assign = assignment(s);
        if (assign && ts.isIdentifier(assign.left)) {
            const d = local(assign.left, checker);
            if (d) writes.set(d, writes.has(d) ? null : s);
        }
    }
    // Recover the element type of a template copied into each new object.
    // Only a single array initializer can supply the element contract.
    const templates = new Map();
    walk(body, (n) => {
        if (!ts.isBinaryExpression(n) || !ts.isIdentifier(n.left) || !ts.isAssignmentTarget(n.left)) return;
        const d = local(n.left, checker);
        if (
            !d?.type ||
            !ts.isVariableDeclaration(d) ||
            d.initializer ||
            d.type.getText() !== 'unknown[]' ||
            d.parent.parent.parent !== body
        )
            return;
        const literal = n.right;
        if (templates.has(d) || !ts.isArrayLiteralExpression(literal) || !literal.elements.length) templates.set(d, null);
        else templates.set(d, checker.getTypeAtLocation(literal));
    });
    const known = new Map();
    for (const [d, type] of templates) {
        if (!type || !checker.isArrayType(type)) continue;
        const element = checker.getIndexTypeOfType(type, ts.IndexKind.Number);
        const text = checker.typeToString(type, d);
        if (!element || !/^\((?:string|number|boolean) \| null\)\[\]$/.test(text)) continue;
        known.set(d, type);
        edits.push([d.type.getStart(), d.type.end, text]);
    }
    const self = (n) => local(n, checker) === result;
    const text = (n) => {
        const changes = [];
        function visit(q) {
            const change = (node, text) => changes.push([node.getStart() - n.getStart(), node.end - n.getStart(), text]);
            if (ts.isTypeQueryNode(q) && self(q.exprName)) change(q, decl.name.text);
            if ((ts.isCallExpression(q) || ts.isNewExpression(q)) && q.arguments && known.size) {
                const construct = ts.isNewExpression(q);
                const receiver = construct ? q.expression : ts.isPropertyAccessExpression(q.expression) && q.expression.expression;
                if (receiver && ts.isAsExpression(ts.skipParentheses(receiver))) {
                    const subject = raw(receiver);
                    const target = checker.getTypeAtLocation(subject);
                    const member = construct ? target : target.getProperty(q.expression.name.text);
                    const signatures = construct
                        ? target.getConstructSignatures()
                        : member && checker.getTypeOfSymbolAtLocation(member, subject).getCallSignatures();
                    let usesTemplate = false;
                    const actual = q.arguments.map((arg) => {
                        const copy =
                            ts.isCallExpression(arg) &&
                            ts.isPropertyAccessExpression(arg.expression) &&
                            arg.expression.name.text === 'slice';
                        const template = known.get(local(copy ? arg.expression.expression : arg, checker));
                        if (template) usesTemplate = true;
                        return template ?? checker.getTypeAtLocation(arg);
                    });
                    if (
                        usesTemplate &&
                        signatures?.some(
                            (sig) =>
                                sig.parameters.length === actual.length &&
                                sig.parameters.every((param, i) =>
                                    checker.isTypeAssignableTo(actual[i], checker.getTypeOfSymbolAtLocation(param, q))
                                )
                        )
                    ) {
                        change(receiver, subject.getText());
                        for (const arg of q.arguments) visit(arg);
                        return;
                    }
                }
            }
            ts.forEachChild(q, visit);
        }
        visit(n);
        return applyEdits(n.getText(), changes);
    };
    for (const s of steps) {
        const assign = assignment(s);
        if (assign && ts.isPropertyAccessExpression(assign.left) && self(assign.left.expression)) {
            const key = assign.left.name.text;
            const member = missing.get(key);
            if (!member?.type || !ts.isFunctionTypeNode(member.type)) continue;
            const d = local(assign.right, checker);
            const write = d && writes.get(d);
            const value = write ? assignment(write).right : (d?.initializer ?? assign.right);
            if (
                !ts.isArrowFunction(value) ||
                !ts.isBlock(value.body) ||
                value.modifiers ||
                value.typeParameters ||
                value.parameters.length !== member.type.parameters.length ||
                value.parameters.some((p) => !ts.isIdentifier(p.name))
            )
                return;
            if (d) {
                if (
                    !ts.isVariableDeclaration(d) ||
                    d.parent.parent.parent !== body ||
                    d.parent.declarations.length !== 1 ||
                    (d.initializer && write) ||
                    (!d.initializer && !write)
                )
                    return;
                removed.add(d.parent.parent);
                if (write) removed.add(write);
                aliases.push('const ' + d.name.text + ' = ' + result.name.text + '.' + key + ';');
            }
            missing.delete(key);
            const params = value.parameters.map((p) => text(p)).join(', ');
            methods.push(
                [mapped(member), key + '(' + params + '): ' + (value.type ?? member.type.type).getText() + ' ' + text(value.body)]
                    .filter(Boolean)
                    .join('\n')
            );
            removed.add(s);
            continue;
        }
        if (!ts.isExpressionStatement(s) || !ts.isCallExpression(s.expression) || s.expression.expression.getText() !== 'Object.assign')
            continue;
        const [target, table, ...rest] = s.expression.arguments;
        if (!target || !self(target) || !table || rest.length || !ts.isObjectLiteralExpression(table)) continue;
        for (const m of table.properties) {
            if (!ts.isMethodDeclaration(m) || !ts.isIdentifier(m.name)) return;
            const shape = missing.get(m.name.text)?.type;
            if (!shape || !ts.isFunctionTypeNode(shape) || !missing.delete(m.name.text)) return;
            for (const [i, p] of m.parameters.entries()) {
                const expected = shape.parameters[i]?.type;
                if (
                    expected &&
                    p.type &&
                    !ts.isTypeLiteralNode(expected) &&
                    !checker.isTypeAssignableTo(checker.getTypeFromTypeNode(expected), checker.getTypeFromTypeNode(p.type))
                )
                    return;
            }
            methods.push(mapped(m) + '\n' + text(m));
        }
        removed.add(s);
    }
    if (missing.size || !methods.length) return;
    // A getter may capture a nullable local before the validated options
    // are copied. Recover its required type from the one successful write.
    for (const s of steps) {
        if (
            !ts.isIfStatement(s) ||
            !ts.isBlock(s.thenStatement) ||
            !s.elseStatement ||
            !ts.isBlock(s.elseStatement) ||
            !s.elseStatement.statements.some(ts.isThrowStatement)
        )
            continue;
        for (const step of s.thenStatement.statements) {
            const a = assignment(step);
            if (!a || !ts.isPropertyAccessExpression(a.right)) continue;
            const d = local(a.left, checker);
            // Once a closure is published earlier, TypeScript can no longer
            // infer the captured local from its later assignment. A registry
            // passing its own class has an exact, importable receiver type.
            if (
                d &&
                ts.isVariableDeclaration(d) &&
                !d.type &&
                d.initializer?.kind === K.NullKeyword &&
                d.parent.parent.parent === body &&
                captures(removed, d, checker)
            ) {
                const prop = checker.getSymbolAtLocation(a.right.name)?.valueDeclaration;
                if (prop?.type?.kind === K.UnknownKeyword) {
                    const registrations = new Set();
                    for (const src of files) {
                        if (!src.text.includes(decl.name.text)) continue;
                        walk(src, (call) => {
                            if (!ts.isCallExpression(call) || !ts.isIdentifier(call.expression)) return;
                            const sym = checker.getSymbolAtLocation(call.expression);
                            if (!sym || (sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym).valueDeclaration !== decl)
                                return;
                            const record = call.arguments[0];
                            const entry =
                                record &&
                                ts.isObjectLiteralExpression(record) &&
                                record.properties.find((p) => p.name?.text === prop.name.text);
                            const owner = entry && ts.isPropertyAssignment(entry) && local(entry.initializer, checker);
                            registrations.add(
                                owner &&
                                    ts.isClassDeclaration(owner) &&
                                    owner.parent === src &&
                                    ts.getCombinedModifierFlags(owner) & ts.ModifierFlags.Export
                                    ? owner
                                    : null
                            );
                        });
                    }
                    const [owner] = registrations;
                    if (registrations.size === 1 && owner?.name) {
                        const name = owner.name.text;
                        const path = relative(dirname(file.fileName), owner.getSourceFile().fileName).replaceAll('\\', '/').slice(0, -3);
                        if (!checker.resolveName(name, decl, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true)) {
                            edits.push([0, 0, 'import type { ' + name + " } from '" + (path.startsWith('.') ? '' : './') + path + "';\n"]);
                            edits.push([prop.type.getStart(), prop.type.end, 'typeof ' + name]);
                            edits.push([d.name.end, d.end, ': typeof ' + name]);
                        }
                    }
                }
            }
            if (
                !d ||
                !ts.isVariableDeclaration(d) ||
                d.parent.parent.parent !== body ||
                !d.initializer ||
                d.initializer.kind !== K.NullKeyword ||
                !d.type ||
                !ts.isUnionTypeNode(d.type)
            )
                continue;
            const required = checker.getNonNullableType(checker.getTypeFromTypeNode(d.type));
            if (!checker.isTypeAssignableTo(checker.getTypeAtLocation(a.right), required)) continue;
            const refs = [];
            walk(body, (n) => {
                if (ts.isIdentifier(n) && local(n, checker) === d && n !== d.name) refs.push(n);
            });
            if (refs.some((n) => n !== a.left && ts.isBinaryExpression(n.parent) && n.parent.left === n)) continue;
            if (refs.some((n) => n.pos < s.pos && ts.findAncestor(n, ts.isFunctionLike) === fn)) continue;
            edits.push([
                d.type.getStart(),
                d.end,
                d.type.types
                    .filter((t) => !['null', 'undefined'].includes(t.getText()))
                    .map((t) => t.getText())
                    .join(' | ')
            ]);
            for (const n of refs)
                if (ts.isNonNullExpression(n.parent) && ![...removed].some((step) => n.pos >= step.pos && n.end <= step.end))
                    edits.push([n.end, n.parent.end, '']);
        }
    }
    for (const s of removed) edits.push([s.pos, s.end, '']);
    edits.push([
        obj.properties.end,
        obj.properties.end,
        (obj.properties.length && !obj.properties.hasTrailingComma ? ',' : '') + '\n\n' + methods.join(',\n\n')
    ]);
    if (aliases.length) edits.push([result.parent.parent.end, result.parent.parent.end, '\n' + aliases.join('\n')]);
    return edits;
}
export function stagedFactories(program, files) {
    const checker = program.getTypeChecker(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes('export const') || !file.text.includes('export interface')) continue;
        for (const stmt of file.statements) {
            if (!ts.isVariableStatement(stmt) || !(ts.getCombinedModifierFlags(stmt) & ts.ModifierFlags.Export)) continue;
            const decl = stmt.declarationList.declarations[0],
                fn = decl.initializer;
            if (!fn || !ts.isArrowFunction(fn) || !ts.isBlock(fn.body)) continue;
            const api = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === decl.name.text);
            if (!api) continue;
            const edits = complete(file, decl, api, checker, files);
            if (edits) changes.push({ file, edits });
        }
    }
    return changes;
}
