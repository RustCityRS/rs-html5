import { applyEdits, K, ts, walk } from './compiler.mjs';

const within = (n, scope) => n.pos >= scope.pos && n.end <= scope.end;
const symbol = (checker, n) =>
    ts.isShorthandPropertyAssignment(n.parent) ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n);
const comments = (n) =>
    (ts.getLeadingCommentRanges(n.getSourceFile().text, n.pos) ?? []).map((r) => n.getSourceFile().text.slice(r.pos, r.end)).join('\n');

// An installed closure can be a prototype method when its receiver is
// retained by all callers. Resolve captures by symbol, including aliases
// for the returned object and local functions published under a public key.
function lift(cls, checker) {
    const ctor = cls.members.find(ts.isConstructorDeclaration);
    if (!ctor?.body || cls.heritageClauses || cls.typeParameters || !cls.name || cls.members.length < 2) return;
    const fields = new Map();
    for (const m of cls.members) {
        if (m === ctor) continue;
        if (
            !ts.isPropertyDeclaration(m) ||
            !ts.isIdentifier(m.name) ||
            m.initializer ||
            m.questionToken ||
            ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static
        )
            return;
        fields.set(m.name.text, m);
    }
    const locals = new Map();
    const definitions = new Map();
    const methods = new Map();
    const removed = new Set();
    for (const stmt of ctor.body.statements) {
        if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations.length === 1) {
            const d = stmt.declarationList.declarations[0];
            if (ts.isIdentifier(d.name)) locals.set(symbol(checker, d.name), { d, stmt, uses: [] });
        }
        const e = ts.isExpressionStatement(stmt) && stmt.expression;
        if (!e || !ts.isBinaryExpression(e) || e.operatorToken.kind !== K.EqualsToken) continue;
        if (ts.isIdentifier(e.left) && ts.isArrowFunction(e.right)) definitions.set(symbol(checker, e.left), e);
        if (!ts.isPropertyAccessExpression(e.left) || e.left.expression.kind !== K.ThisKeyword) continue;
        const key = e.left.name.text;
        if (!fields.has(key) || methods.has(key)) return;
        let fn = e.right;
        if (ts.isIdentifier(fn)) {
            const id = symbol(checker, fn);
            const assignment = definitions.get(id);
            const local = locals.get(id);
            if (!assignment || !local || local.method || local.d.initializer) return;
            local.method = key;
            local.publish = fn;
            local.assigned = assignment.left;
            removed.add(local.stmt);
            removed.add(assignment.parent);
            fn = assignment.right;
        }
        if (!ts.isArrowFunction(fn) || fn.typeParameters || fn.modifiers || fn.parameters.some((p) => !p.type)) return;
        methods.set(key, { fn, field: fields.get(key) });
        removed.add(stmt);
    }
    if (methods.size !== fields.size) return;
    walk(ctor.body, (n) => {
        if (!ts.isIdentifier(n)) return;
        const slot = locals.get(symbol(checker, n));
        if (!slot || slot.d.name === n || slot.publish === n || slot.assigned === n) return;
        slot.uses.push(n);
        if ([...methods.values()].some(({ fn }) => within(n, fn))) slot.captured = true;
    });
    const edits = [];
    const storage = [];
    const inferred = new Set();
    const names = new Set();
    for (const { d, stmt, uses, method, captured } of locals.values()) {
        if (!method && !captured) continue;
        const self = d.initializer?.kind === K.ThisKeyword;
        const key = d.name.text.replace(/^var(?=\d)/, 'field_');
        if (!self && !method) {
            if (names.has(key)) return;
            names.add(key);
            // A local initialized with null and immediately assigned from a
            // checked input is never observed with its provisional value.
            const first = uses[0];
            if (
                d.initializer?.kind === K.NullKeyword &&
                first &&
                ts.isBinaryExpression(first.parent) &&
                first.parent.left === first &&
                first.parent.operatorToken.kind === K.EqualsToken &&
                ts.findAncestor(first, ts.isFunctionLike) === ctor &&
                ts.isPropertyAccessExpression(first.parent.right) &&
                !uses.slice(1).some(ts.isAssignmentTarget)
            ) {
                inferred.add(d);
                removed.add(stmt);
            }
            storage.push(
                (!d.initializer && comments(stmt) ? comments(stmt) + '\n' : '') +
                    '#' +
                    key +
                    (d.type && !inferred.has(d) ? ': ' + d.type.getText() : '') +
                    ';'
            );
        }
        if (self) removed.add(stmt);
        for (const n of uses) {
            if (ts.findAncestor(n, (a) => a !== ctor && a.body && ts.isFunctionLike(a) && !ts.isArrowFunction(a))) return;
            if (ts.isTypeQueryNode(n.parent) && self) {
                edits.push([n.parent.getStart(), n.parent.end, cls.name.text]);
                continue;
            }
            if (ts.findAncestor(n, ts.isTypeQueryNode)) return;
            if (method && (!ts.isCallExpression(n.parent) || n.parent.expression !== n)) return;
            const ref = method ? 'this.' + method : self ? 'this' : 'this.#' + key;
            edits.push([n.getStart(), n.end, ts.isShorthandPropertyAssignment(n.parent) ? n.text + ': ' + ref : ref]);
        }
    }
    function part(n) {
        const start = n.getStart();
        return applyEdits(
            n.getText(),
            edits.filter(([a, b]) => a >= start && b <= n.end).map(([a, b, v]) => [a - start, b - start, v])
        );
    }
    const body = [];
    for (const stmt of ctor.body.statements) {
        if (removed.has(stmt)) continue;
        const local = ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0];
        const slot = local && locals.get(symbol(checker, local.name));
        const text = slot?.captured
            ? local.initializer
                ? 'this.#' + local.name.text.replace(/^var(?=\d)/, 'field_') + ' = ' + part(local.initializer) + ';'
                : ''
            : part(stmt);
        if (text) body.push(comments(stmt) + '\n' + text);
    }
    const members = [];
    for (const [key, { field, fn }] of methods) {
        let result = fn.type;
        if (!result && field.type && ts.isFunctionTypeNode(field.type)) {
            const type = field.type.type;
            if (type.kind !== K.UnknownKeyword) result = type;
        }
        let returnType = result ? ': ' + result.getText() : '';
        // Preserve generic cache results inferred from their construction.
        if (
            result &&
            ts.isTypeReferenceNode(result) &&
            !result.typeArguments &&
            checker.getTypeFromTypeNode(result).target?.typeParameters?.length
        )
            returnType = '';
        const impl = ts.isBlock(fn.body) ? part(fn.body) : '{ return ' + part(fn.body) + '; }';
        members.push(comments(field) + '\n' + key + '(' + fn.parameters.map(part).join(', ') + ')' + returnType + ' ' + impl);
    }
    const file = cls.getSourceFile();
    const init = file.text.slice(ctor.getStart(), ctor.body.getStart()) + '{\n' + body.join('\n') + '\n}';
    return { file, edits: [[cls.members.pos, cls.members.end, '\n' + [...storage, init, ...members].join('\n\n') + '\n']], methods };
}

export function classState(program, files, converted) {
    const checker = program.getTypeChecker();
    const owners = new Map();
    const groups = new Set();
    for (const file of files) {
        if (!converted.has(file.fileName)) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            const group = lift(cls, checker);
            if (!group) continue;
            groups.add(group);
            for (const { field } of group.methods.values()) owners.set(field, group);
        }
    }
    if (!groups.size) return [];
    for (const file of files)
        walk(file, (n) => {
            if (ts.isPropertyAccessExpression(n) || ts.isElementAccessExpression(n)) {
                const group = owners.get(checker.getSymbolAtLocation(n)?.valueDeclaration);
                if (!group) return;
                if (ts.isCallExpression(n.parent) && n.parent.expression === n) return;
                if (
                    ts.isBinaryExpression(n.parent) &&
                    n.parent.left === n &&
                    n.expression.kind === K.ThisKeyword &&
                    ts.findAncestor(n, ts.isConstructorDeclaration)
                )
                    return;
                if (
                    ts.isAsExpression(n.parent) &&
                    ts.isCallExpression(n.parent.parent?.parent ?? n) &&
                    ts.skipOuterExpressions(n.parent.parent.parent.expression) === n
                )
                    return;
                groups.delete(group);
            }
        });
    return [...groups];
}

// A private capture sometimes survives as an asserted empty bag in the
// constructor. Split it only when every use is a direct data read or
// write. Reject aliases and closure shadowing, and keep field mappings.
export function capturedStorage(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes('{} as') || file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            const ctor = cls.members.find(ts.isConstructorDeclaration);
            if (!ctor?.body) continue;
            const candidates = [];
            for (const stmt of ctor.body.statements) {
                if (!ts.isVariableStatement(stmt) || !(stmt.declarationList.flags & ts.NodeFlags.Const)) continue;
                const [slot, extra] = stmt.declarationList.declarations;
                const cast = slot.initializer;
                if (
                    extra ||
                    !cast ||
                    !ts.isIdentifier(slot.name) ||
                    !ts.isAsExpression(cast) ||
                    !ts.isObjectLiteralExpression(cast.expression) ||
                    cast.expression.properties.length ||
                    !ts.isTypeLiteralNode(cast.type) ||
                    !cast.type.members.length
                )
                    continue;
                if (
                    !cast.type.members.every(
                        (m) =>
                            ts.isPropertySignature(m) &&
                            !m.questionToken &&
                            !m.modifiers &&
                            m.type &&
                            ts.isIdentifier(m.name) &&
                            !ts.isIdentifierANonContextualKeyword(m.name) &&
                            !Object.hasOwn(Object.prototype, m.name.text)
                    )
                )
                    continue;
                candidates.push({ stmt, slot, members: cast.type.members });
            }
            if (candidates.length !== 1) continue;
            const [{ stmt, slot, members }] = candidates;
            const keys = new Set(members.map((m) => m.name.text));
            if (keys.size !== members.length) continue;
            const edits = [],
                writes = new Set();
            let valid = true;
            walk(ctor, (n) => {
                if (!valid || !ts.isIdentifier(n) || n === slot.name) return;
                const p = n.parent;
                if (
                    keys.has(n.text) &&
                    !(p.name === n && (ts.isPropertyAccessExpression(p) || ts.isPropertySignature(p) || ts.isPropertyAssignment(p)))
                )
                    valid = false;
                if (n.text !== slot.name.text || symbol(checker, n)?.valueDeclaration !== slot) return;
                const use = p.parent;
                if (
                    !ts.isPropertyAccessExpression(p) ||
                    p.expression !== n ||
                    p.questionDotToken ||
                    !keys.has(p.name.text) ||
                    ts.isDeleteExpression(use) ||
                    ts.isTaggedTemplateExpression(use) ||
                    (ts.isCallExpression(use) && use.expression === p) ||
                    ts.findAncestor(n, ts.isTypeNode)
                ) {
                    valid = false;
                    return;
                }
                if (ts.isBinaryExpression(use) && use.operatorToken.kind === K.EqualsToken && use.left === p) writes.add(p.name.text);
                edits.push([p.getStart(), p.end, p.name.text]);
            });
            if (!valid || writes.size !== keys.size) continue;
            const storage = members.map((m) => comments(m) + '\nlet ' + m.name.text + ': ' + m.type.getText() + ';').join('\n');
            edits.push([stmt.getStart(), stmt.end, storage]);
            groups.push({ file, edits });
        }
    }
    return groups;
}
