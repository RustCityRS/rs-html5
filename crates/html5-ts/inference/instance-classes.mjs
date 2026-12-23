import { applyEdits, K, ts, walk } from './compiler.mjs';
import { factoryUsers } from './factory-users.mjs';
import { constructorOptions } from './constructor-options.mjs';
import { classMethodEdits } from './class-signatures.mjs';

const inside = (n, scope) => n.pos >= scope.pos && n.end <= scope.end;
const comments = (n) =>
    (ts.getLeadingCommentRanges(n.getSourceFile().text, n.pos) ?? []).map(({ pos, end }) => n.getSourceFile().text.slice(pos, end));
const marked = (text, ...nodes) => [...[...new Set(nodes.flatMap(comments).reverse())].reverse(), text].join('\n');
const single = (s) =>
    ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
const symbol = (checker, n) =>
    ts.isShorthandPropertyAssignment(n.parent) && n.parent.name === n
        ? checker.getShorthandAssignmentValueSymbol(n.parent)
        : checker.getSymbolAtLocation(n);

function factory(file, statement, checker) {
    const decl = single(statement);
    if (!decl || !(statement.declarationList.flags & ts.NodeFlags.Const) || !statement.modifiers?.some((m) => m.kind === K.ExportKeyword))
        return;
    const fn = decl.initializer;
    if (!fn || !ts.isArrowFunction(fn) || fn.typeParameters || fn.modifiers?.length || !ts.isBlock(fn.body) || decl.type) return;
    const name = decl.name.text;
    const api = file.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === name);
    if (!api || api.typeParameters || api.heritageClauses || !api.members.length) return;
    const last = fn.body.statements.at(-1);
    if (!last || !ts.isReturnStatement(last) || !last.expression) return;
    const local = ts.isIdentifier(last.expression) ? checker.getSymbolAtLocation(last.expression)?.valueDeclaration : undefined;
    if (
        local &&
        (!ts.isVariableDeclaration(local) ||
            !local.initializer ||
            single(local.parent.parent) !== local ||
            local.parent.parent.parent !== fn.body)
    )
        return;
    const value = ts.skipOuterExpressions(local?.initializer ?? last.expression);
    if (!ts.isObjectLiteralExpression(value) || !value.properties.length) return;
    // Constructors cannot represent an alternate result or a cached instance.
    let safe = true;
    walk(fn.body, (n) => {
        if (ts.isReturnStatement(n) && n !== last && ts.findAncestor(n, ts.isFunctionLike) === fn) safe = false;
    });
    if (!safe) return;
    const members = new Map(api.members.map((m) => [m.name?.text, m]));
    if (members.size !== api.members.length || members.size !== value.properties.length) return;
    const methods = new Map(),
        types = [];
    for (const p of value.properties) {
        if (!p.name || !ts.isIdentifier(p.name) || p.name.text === 'constructor') return;
        const member = members.get(p.name.text);
        if (!member) return;
        if (ts.isMethodDeclaration(p)) {
            const edits = classMethodEdits(p, member, checker);
            if (!edits) return;
            types.push(...edits);
            const signature = ts.isMethodSignature(member) ? member : member.type;
            for (const [index, param] of p.parameters.entries()) {
                const expected = signature.parameters[index].type;
                if (!expected || !param.type || param.type.getText() === expected.getText()) continue;
                // The public signature may be wider than an explicit local
                // annotation on an asserted object literal.
                const wider = checker.getTypeFromTypeNode(expected);
                if (!checker.isTypeAssignableTo(wider, checker.getTypeFromTypeNode(param.type))) {
                    if (!ts.isTypeLiteralNode(expected)) return;
                    types.push([param.type.getStart(), param.type.end, expected.getText()]);
                }
            }
            methods.set(p, member);
        } else if (!member.type || (!ts.isPropertyAssignment(p) && !ts.isShorthandPropertyAssignment(p))) return;
    }
    return { file, statement, decl, name, fn, api, value, local, last, members, methods, types };
}

// Follow lexical bindings, including self references and shorthand properties.
// Identifiers like var1 are routinely reused by several nested decoders.
function bindings(c, checker) {
    const { fn, local, methods } = c;
    const slots = new Map();
    for (const d of [
        ...fn.parameters,
        ...fn.body.statements.flatMap((s) => (ts.isVariableStatement(s) ? [...s.declarationList.declarations] : []))
    ]) {
        if (!ts.isIdentifier(d.name)) return;
        const init = d.initializer;
        const helper =
            init &&
            ts.isArrowFunction(init) &&
            ts.isBlock(init.body) &&
            ts.isVariableDeclaration(d) &&
            !!(d.parent.flags & ts.NodeFlags.Const);
        slots.set(checker.getSymbolAtLocation(d.name), { d, uses: [], helper });
    }
    const publicMethods = [...methods.keys()];
    const scopes = [...publicMethods];
    for (const { d, helper } of slots.values()) if (helper) scopes.push(d.initializer);
    let safe = true;
    walk(fn.body, (n) => {
        if (!ts.isIdentifier(n)) return;
        const slot = slots.get(symbol(checker, n));
        if (!slot || slot.d.name === n) return;
        slot.uses.push(n);
        if (scopes.some((scope) => inside(n, scope))) slot.captured = true;
        if (ts.findAncestor(n, ts.isTypeQueryNode)) safe = false;
    });
    if (!safe) return;
    const self = local && slots.get(checker.getSymbolAtLocation(local.name));
    const direct = (n) => ts.isCallExpression(n.parent) && n.parent.expression === n;
    const names = new Set();
    for (const slot of slots.values()) {
        const { d, uses, helper } = slot;
        if (slot === self) {
            slot.ref = 'this';
            continue;
        }
        const init = d.initializer;
        if (
            self &&
            init &&
            ts.isPropertyAccessExpression(init) &&
            self.uses.includes(init.expression) &&
            publicMethods.some((m) => m.name.text === init.name.text) &&
            uses.every(direct) &&
            ts.isVariableDeclaration(d) &&
            d.parent.flags & ts.NodeFlags.Const
        ) {
            slot.ref = 'this.' + init.name.text;
            slot.alias = true;
            continue;
        }
        if (!slot.captured && !helper) continue;
        const label = '#' + d.name.text.replace(/^var(?=\d)/, 'field_');
        if (names.has(label)) return;
        names.add(label);
        slot.label = label;
        slot.ref = 'this.' + label;
        slot.method = helper && uses.every(direct) && !init.modifiers?.length && !init.typeParameters;
        // A nested ordinary function receives its own this. Rewriting through
        // it would read the callback's state instead of the enclosing instance.
        if (uses.some((n) => ts.findAncestor(n, (a) => a !== fn && ts.isFunctionLike(a) && !ts.isArrowFunction(a) && !methods.has(a))))
            return;
    }
    for (const slot of slots.values()) {
        if (!slot.method || slot.uses.length !== 1) continue;
        const expr = slot.d.initializer;
        const call = slot.uses[0].parent;
        if (
            !ts.isExpressionStatement(call.parent) ||
            ts.findAncestor(call, ts.isFunctionLike) !== fn ||
            expr.parameters.length !== call.arguments.length ||
            expr.parameters.some(
                (p, i) =>
                    !ts.isIdentifier(p.name) ||
                    p.initializer ||
                    p.dotDotDotToken ||
                    call.arguments[i].getText() !== p.name.text ||
                    !fn.parameters.some((q) => checker.getSymbolAtLocation(q.name) === checker.getSymbolAtLocation(call.arguments[i]))
            )
        )
            continue;
        let safe = true;
        walk(expr.body, (n) => {
            if (
                (ts.isReturnStatement(n) && ts.findAncestor(n, ts.isFunctionLike) === expr) ||
                (ts.isIdentifier(n) &&
                    ts.isBinaryExpression(n.parent) &&
                    n.parent.left === n &&
                    expr.parameters.some((p) => checker.getSymbolAtLocation(n) === checker.getSymbolAtLocation(p.name)))
            )
                safe = false;
        });
        if (safe) {
            slot.inline = call.parent;
            slot.uses = [];
        }
    }
    const constructors = new Set([fn, ...[...slots.values()].filter((s) => s.inline).map((s) => s.d.initializer)]);
    for (const slot of slots.values()) {
        const { d, uses } = slot;
        if (!slot.label || !ts.isVariableDeclaration(d) || slot.helper) continue;
        const writes = uses.filter(
            (n) => ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === K.EqualsToken
        );
        const inCtor = writes.filter((n) => constructors.has(ts.findAncestor(n, ts.isFunctionLike)));
        if (
            !d.initializer &&
            d.type &&
            inCtor.every((n) => ts.findAncestor(n, (a) => ts.isIterationStatement(a, false))) &&
            writes.length < uses.length &&
            !(checker.getTypeFromTypeNode(d.type).flags & ts.TypeFlags.Unknown) &&
            !d.type.getText().includes('undefined')
        )
            c.deferred = true;
        if (
            ts.isUnionTypeNode(d.type ?? d) &&
            writes.length === 1 &&
            inCtor.length === 1 &&
            (!d.initializer || ['null', 'undefined'].includes(d.initializer.getText()))
        ) {
            const write = inCtor[0].parent;
            const block = write.parent.parent;
            const guard = block.parent;
            if (
                ts.isBlock(block) &&
                ts.isIfStatement(guard) &&
                guard.thenStatement === block &&
                guard.elseStatement &&
                ts.isBlock(guard.elseStatement) &&
                guard.elseStatement.statements.some(ts.isThrowStatement) &&
                guard.parent === fn.body &&
                ts.isPropertyAccessExpression(write.right) &&
                !uses.some((n) => n.pos < guard.pos && ts.findAncestor(n, ts.isFunctionLike) === fn)
            ) {
                const type = checker.getTypeAtLocation(write.right);
                if (
                    !(type.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Unknown | ts.TypeFlags.Any)) &&
                    checker.getNonNullableType(type) === type
                ) {
                    slot.narrow = true;
                }
            }
        }
    }
    return [...slots.values()];
}

// Some decoders publish an instance before decode() fills its state. Keep
// that state lexical: a required class field would falsely claim that the
// constructor had already read a packet. Methods retain their receiver when
// handed to the network or audio callback queues.
function delayed(c, sites) {
    const { file, statement, name, api, fn, local, last, methods, members, value, slots } = c;
    const edits = [...sites, ...c.types];
    const self = local && slots.find((s) => s.d === local);
    for (const n of self?.uses ?? [])
        edits.push([n.getStart(), n.end, ts.isShorthandPropertyAssignment(n.parent) ? n.text + ': this' : 'this']);
    const fragment = (n, a = n.getStart(), b = n.end) =>
        applyEdits(
            file.text.slice(a, b),
            edits.filter(([x, y]) => x >= a && y <= b).map(([x, y, text]) => [x - a, y - a, text])
        );
    const fields = [],
        init = [];
    for (const s of fn.body.statements) {
        if (s === last && local) continue;
        if (s !== last && (!local || single(s) !== local)) {
            init.push(marked(fragment(s), s));
            continue;
        }
        for (const p of value.properties) {
            const member = members.get(p.name.text);
            if (!ts.isPropertySignature(member) || !member.type) return;
            const defaulted =
                ts.isPropertyAssignment(p) &&
                p.initializer.getText() === 'undefined' &&
                ts.isUnionTypeNode(member.type) &&
                member.type.types.some((t) => t.kind === K.UndefinedKeyword);
            fields.push(marked(p.name.text + ': ' + fragment(member.type) + (defaulted ? ' = undefined;' : ';'), member, p));
            if (defaulted) continue;
            const expr = methods.has(p)
                ? '(' + p.parameters.map((q) => fragment(q)).join(', ') + ') => ' + fragment(p.body)
                : ts.isShorthandPropertyAssignment(p)
                  ? p.name.text
                  : fragment(p.initializer);
            init.push('this.' + p.name.text + ' = ' + expr + ';');
        }
    }
    const params = fn.parameters.map((p) => fragment(p)).join(', ');
    return marked(
        'export class ' + name + ' {\n' + fields.join('\n\n') + '\n\nconstructor(' + params + ') {\n' + init.join('\n') + '\n}\n}',
        api,
        statement
    );
}

function render(c, sites, checker) {
    const { file, statement, name, api, fn, local, last, methods, members, value, types, slots } = c;
    if (c.deferred) return delayed(c, sites);
    const edits = [...sites, ...types];
    for (const { uses, ref } of slots)
        if (ref)
            for (const n of uses) {
                const text = ts.isShorthandPropertyAssignment(n.parent) ? n.text + ': ' + ref : ref;
                edits.push([n.getStart(), n.end, text]);
            }
    function fragment(n, a = n.getStart(), b = n.end) {
        return applyEdits(
            file.text.slice(a, b),
            edits.filter(([x, y]) => x >= a && y <= b).map(([x, y, text]) => [x - a, y - a, text])
        );
    }
    for (const { inline, d } of slots)
        if (inline) {
            const block = d.initializer.body;
            const code = fragment(block, block.getStart() + 1, block.end - 1);
            edits.push([
                inline.getStart(),
                inline.end,
                marked(ts.isBlock(inline.parent) && inline.parent.statements.length === 1 ? code : '{' + code + '}', d.parent.parent)
            ]);
        }
    const { skipped, guards } = constructorOptions(c, checker);
    const fields = [],
        init = [],
        body = [];
    const params = fn.parameters.map((p) => fragment(p)).join(', ');
    for (const slot of slots)
        if (ts.isParameter(slot.d) && slot.label) {
            fields.push(slot.label + (slot.d.type ? ': ' + fragment(slot.d.type) : '') + ';');
            init.push(slot.ref + ' = ' + slot.d.name.text + ';');
        }
    for (const p of value.properties) {
        const member = members.get(p.name.text);
        if (methods.has(p)) body.push(marked(fragment(p), member, p));
        else fields.push(marked(p.name.text + ': ' + fragment(member.type) + ';', member, p));
    }
    for (const s of fn.body.statements) {
        if (skipped.has(s)) continue;
        if (guards.has(s)) {
            const { keys, drop } = guards.get(s);
            init.push(marked('if (' + keys.map((k) => k + ' === undefined').join(' || ') + ') ' + fragment(s.elseStatement), s));
            const block = s.thenStatement;
            const statements = block.statements.filter((st) => !drop.has(st));
            // Maintain nested block scope when a constructor local has
            // the same name as another declaration outside the check.
            if (statements.length) {
                const code = statements.map((st) => marked(fragment(st), st)).join('\n');
                const names = new Set(
                    statements
                        .map(single)
                        .filter(Boolean)
                        .map((d) => d.name.text)
                );
                const collision =
                    fn.body.statements.some(
                        (t) => ts.isVariableStatement(t) && t.declarationList.declarations.some((d) => names.has(d.name.text))
                    ) || fn.parameters.some((p) => names.has(p.name.text));
                init.push(collision ? '{' + code + '}' : code);
            }
            continue;
        }
        const d = single(s);
        if (s === last || (d && d === local)) {
            if (d || !local)
                for (const p of value.properties)
                    if (!methods.has(p)) {
                        const val = ts.isShorthandPropertyAssignment(p)
                            ? (slots.find((slot) => slot.uses.includes(p.name))?.ref ?? p.name.text)
                            : fragment(p.initializer);
                        init.push('this.' + p.name.text + ' = ' + val + ';');
                    }
            continue;
        }
        if (!ts.isVariableStatement(s)) {
            init.push(marked(fragment(s), s));
            continue;
        }
        for (const d of s.declarationList.declarations) {
            const slot = slots.find((slot) => slot.d === d);
            if (slot?.alias || slot?.inline) continue;
            if (!slot?.label) {
                init.push(
                    marked(
                        s.declarationList.declarations.length === 1
                            ? fragment(s)
                            : (s.declarationList.flags & ts.NodeFlags.Const ? 'const ' : 'let ') + fragment(d) + ';',
                        s
                    )
                );
                continue;
            }
            const { label, ref, method } = slot;
            const expr = d.initializer;
            if (method) {
                const args = expr.parameters.map((p) => fragment(p)).join(', ');
                body.push(marked(label + '(' + args + ')' + (expr.type ? ': ' + fragment(expr.type) : '') + ' ' + fragment(expr.body), s));
                continue;
            }
            const writeOnly =
                !expr &&
                slot.uses.every(
                    (n) => ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === K.EqualsToken
                );
            const type = slot.narrow
                ? ': ' +
                  d.type.types
                      .filter((t) => !['null', 'undefined'].includes(t.getText()))
                      .map((t) => fragment(t))
                      .join(' | ')
                : writeOnly && d.type && !d.type.getText().includes('undefined')
                  ? ': ' + fragment(d.type) + ' | undefined'
                  : d.type
                    ? ': ' + fragment(d.type)
                    : '';
            const simple =
                !slot.narrow &&
                expr &&
                (ts.isLiteralExpression(expr) ||
                    expr.kind === K.NullKeyword ||
                    expr.kind === K.TrueKeyword ||
                    expr.kind === K.FalseKeyword ||
                    (ts.isPrefixUnaryExpression(expr) && ts.isNumericLiteral(expr.operand)));
            const empty = slot.narrow || !expr || (expr.getText() === 'undefined' && d.type);
            fields.push(marked(label + type + (simple ? ' = ' + fragment(expr) : '') + ';', s));
            if (!simple && !empty) init.push(ref + ' = ' + fragment(expr) + ';');
        }
    }
    for (const s of file.statements) {
        if (!ts.isExpressionStatement(s) || !ts.isBinaryExpression(s.expression)) continue;
        const { left, right } = s.expression;
        if (
            ts.isPropertyAccessExpression(left) &&
            left.expression.getText() === name &&
            ts.isCallExpression(right) &&
            right.expression.getText() === name
        )
            fields.push('static ' + left.name.text + ': ' + name + ';');
    }
    const ctor = init.length || params ? 'constructor(' + params + ') {\n' + init.join('\n') + '\n}' : '';
    return marked(
        'export class ' + name + ' {\n' + [fields.join('\n'), ctor, ...body].filter(Boolean).join('\n\n') + '\n}',
        api,
        statement
    );
}

// A method passed as a callback loses its receiver when invoked. Preserve
// lexical captures for those instances, including aliased imports.
function callbacks(files, checker, candidates) {
    const methods = new Map(),
        keys = new Set(),
        aliases = new Set();
    for (const c of candidates.values()) {
        for (const [m, member] of c.methods) {
            keys.add(m.name.text);
            methods.set(member, c);
            methods.set(m, c);
        }
        for (const slot of c.slots) if (slot.alias) aliases.add(slot.d.initializer);
    }
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isPropertyAccessExpression(n) || !keys.has(n.name.text) || aliases.has(n)) return;
            if (ts.isCallExpression(n.parent) && n.parent.expression === n) return;
            if (ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === K.EqualsToken) return;
            if (
                !ts.isVariableDeclaration(n.parent) &&
                !ts.isCallExpression(n.parent) &&
                !ts.isPropertyAssignment(n.parent) &&
                !ts.isReturnStatement(n.parent) &&
                !ts.isBinaryExpression(n.parent)
            )
                return;
            const member = checker.getSymbolAtLocation(n.name)?.valueDeclaration;
            const owner = methods.get(member);
            if (owner) owner.deferred = true;
        });
}

export function instanceClasses(program, files, captureLocals = false) {
    const checker = program.getTypeChecker();
    const candidates = new Map();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('export const')) continue;
        for (const stmt of file.statements) {
            const c = factory(file, stmt, checker);
            if (!c) continue;
            c.slots = bindings(c, checker);
            if (!c.slots && captureLocals && c.local) {
                const self = checker.getSymbolAtLocation(c.local.name);
                const uses = [];
                let safe = true;
                walk(c.fn.body, (n) => {
                    if (n.kind === K.ThisKeyword && ts.findAncestor(n, (fn) => c.methods.has(fn))) safe = false;
                    if (!ts.isIdentifier(n) || n === c.local.name || symbol(checker, n) !== self) return;
                    if (ts.findAncestor(n, ts.isTypeQueryNode)) safe = false;
                    uses.push(n);
                });
                if (safe) {
                    c.slots = [{ d: c.local, uses }];
                    c.deferred = true;
                }
            }
            if (c.slots) candidates.set(c.decl, c);
        }
    }
    callbacks(files, checker, candidates);
    for (const [decl, c] of candidates)
        if (c.deferred && !c.api.members.every((m) => ts.isPropertySignature(m) && m.type)) candidates.delete(decl);
    const uses = factoryUsers(files, checker, candidates);
    const result = new Map();
    function add(file, edit) {
        if (!result.has(file)) result.set(file, []);
        result.get(file).push(edit);
    }
    for (const sites of uses.values()) for (const [file, edit] of sites) add(file, edit);
    for (const decl of uses.keys()) {
        const c = candidates.get(decl);
        const { file, statement, api } = c;
        const inner = ([a, b]) => [statement, api].some((n) => a >= n.getStart() && b <= n.end);
        const sites = result.get(file) ?? [];
        result.set(
            file,
            sites.filter((e) => !inner(e))
        );
        add(file, [api.pos, api.end, '\n']);
        add(file, [statement.pos, statement.end, '\n\n' + render(c, sites.filter(inner), checker)]);
    }
    return [...result].map(([file, edits]) => ({ file, edits }));
}
