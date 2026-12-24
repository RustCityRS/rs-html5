import { K, ts, walk } from './compiler.mjs';

const symbol = (n, checker) =>
    ts.isShorthandPropertyAssignment(n.parent) ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n);
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const discard = (s) => [s.getStart(), s.end, ''];
function called(access) {
    let n = access;
    while (ts.isAsExpression(n.parent) || ts.isParenthesizedExpression(n.parent) || ts.isNonNullExpression(n.parent)) n = n.parent;
    return (ts.isCallExpression(n.parent) && n.parent.expression === n) || (ts.isTaggedTemplateExpression(n.parent) && n.parent.tag === n);
}
const primitive = (value, checker) => {
    const n = ts.skipOuterExpressions(value);
    return (
        ts.isStringLiteralLike(n) ||
        ts.isNumericLiteral(n) ||
        ts.isBigIntLiteral(n) ||
        [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(n.kind) ||
        (ts.isIdentifier(n) && n.text === 'undefined' && !checker.getSymbolAtLocation(n)?.declarations?.length) ||
        (ts.isPrefixUnaryExpression(n) && [K.MinusToken, K.PlusToken].includes(n.operator) && ts.isNumericLiteral(n.operand))
    );
};

// A read on an arbitrary options object can invoke a getter. A direct
// object literal with an own data property at every call cannot.
function constructionSites(files, checker, classes) {
    const names = new Set([...classes].map((c) => c.name.text));
    const sites = new Map([...classes].map((c) => [c, []]));
    if (!classes.size) return sites;
    for (const file of files) {
        const local = new Set(names);
        for (const stmt of file.statements) {
            if (!ts.isImportDeclaration(stmt)) continue;
            for (const spec of stmt.importClause?.namedBindings?.elements ?? [])
                if (spec.propertyName && names.has(spec.propertyName.text)) local.add(spec.name.text);
        }
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || !local.has(n.text)) return;
            let s = symbol(n, checker);
            if (s?.flags & ts.SymbolFlags.Alias) s = checker.getAliasedSymbol(s);
            const cls = s?.valueDeclaration;
            if (
                !sites.has(cls) ||
                n === cls.name ||
                ts.isImportSpecifier(n.parent) ||
                ts.isTypeReferenceNode(n.parent) ||
                ts.isTypeQueryNode(n.parent)
            )
                return;
            let use = n;
            while (ts.isAsExpression(use.parent) || ts.isParenthesizedExpression(use.parent) || ts.isNonNullExpression(use.parent))
                use = use.parent;
            const call = use.parent;
            if (ts.isNewExpression(call) && call.expression === use && call.arguments && !call.arguments.some(ts.isSpreadElement))
                sites.get(cls).push(call);
            else sites.delete(cls);
        });
    }
    return sites;
}

function dataRead(value, ctor, checker, sites, escaped) {
    const n = ts.skipOuterExpressions(value);
    if (primitive(n, checker)) return true;
    const receiver = ts.isPropertyAccessExpression(n) ? n.expression : n;
    if (!ts.isIdentifier(receiver)) return false;
    const param = checker.getSymbolAtLocation(receiver)?.valueDeclaration;
    const index = ctor.parameters.indexOf(param);
    if (index < 0) return false;
    if (n === receiver) return true;
    if (!sites?.length || escaped.has(param)) return false;
    return sites.every((call) => {
        const arg = call.arguments[index];
        if (!arg) return false;
        const obj = ts.skipOuterExpressions(arg);
        return (
            ts.isObjectLiteralExpression(obj) &&
            obj.properties.every(
                (p) =>
                    (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) &&
                    !ts.isComputedPropertyName(p.name) &&
                    p.name.text !== '__proto__'
            ) &&
            obj.properties.some((p) => p.name.text === n.name.text)
        );
    });
}

function inspect(ctor, checker) {
    const cls = ctor.parent;
    const fields = new Set(
        cls.members.filter(
            (m) =>
                ts.isPropertyDeclaration(m) &&
                !(ts.getCombinedModifierFlags(m) & (ts.ModifierFlags.Static | ts.ModifierFlags.Declare | ts.ModifierFlags.Accessor))
        )
    );
    const own = (n) =>
        ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword && checker.getSymbolAtLocation(n.name)?.valueDeclaration;
    const locals = new Map();
    const escaped = new Set();
    const closures = new Set();
    let limit = ctor.body.end;
    let dynamic = false;
    // super() may hand back a proxy. An earlier field initializer or a
    // constructor argument may already have exposed the new instance.
    if (
        cls.heritageClauses?.some((h) => h.token === K.ExtendsKeyword) ||
        ctor.parameters.some((p) => p.initializer) ||
        [...fields].some((f) => (f.initializer && !primitive(f.initializer, checker)) || ts.getDecorators(f)?.length)
    )
        limit = 0;
    walk(ctor.body, (n) => {
        if (ts.isIdentifier(n) && ((n.text === 'eval' && called(n)) || n.text === 'arguments')) dynamic = true;
        if (n.kind === K.ThisKeyword) {
            // Installing a closure on a fresh object does not publish the
            // object. Accessing that closure later can expose its receiver.
            const fn = ts.findAncestor(n, ts.isFunctionLike);
            if (
                fn &&
                ts.isArrowFunction(fn) &&
                assignment(fn.parent) &&
                fn.parent.right === fn &&
                ts.isExpressionStatement(fn.parent.parent) &&
                fields.has(own(fn.parent.left))
            ) {
                closures.add(own(fn.parent.left));
                return;
            }
            const access = n.parent;
            const field = own(access);
            if (!fields.has(field) || fn !== ctor || called(access) || closures.has(field)) limit = Math.min(limit, n.pos);
        }
        if (
            !ts.isVariableStatement(n) ||
            !ts.isBlock(n.parent) ||
            ts.findAncestor(n, ts.isFunctionLike) !== ctor ||
            !(n.declarationList.flags & ts.NodeFlags.Let)
        )
            return;
        const [d, extra] = n.declarationList.declarations;
        if (!extra && ts.isIdentifier(d.name) && (!d.initializer || primitive(d.initializer, checker)))
            locals.set(d, { decl: d, stmt: n, reads: [], writes: [] });
    });
    if (dynamic) return;
    walk(ctor.body, (n) => {
        if (!ts.isIdentifier(n)) return;
        const decl = symbol(n, checker)?.valueDeclaration;
        if (ctor.parameters.includes(decl)) {
            const parent = n.parent;
            if (
                !ts.isPropertyAccessExpression(parent) ||
                parent.expression !== n ||
                ts.isAssignmentTarget(parent) ||
                ts.isDeleteExpression(parent.parent) ||
                called(parent)
            )
                escaped.add(decl);
        }
        const slot = locals.get(decl);
        if (!slot || n === decl.name) return;
        if (ts.findAncestor(n, ts.isFunctionLike) !== ctor || ts.findAncestor(n, ts.isTypeQueryNode)) {
            locals.delete(decl);
            return;
        }
        const write = n.parent;
        if (assignment(write) && write.left === n && ts.isExpressionStatement(write.parent) && ts.isBlock(write.parent.parent))
            slot.writes.push(write);
        else if (ts.isAssignmentTarget(n)) locals.delete(decl);
        else slot.reads.push(n);
    });
    return { ctor, cls, fields, own, locals, escaped, limit };
}

// Walk back from the end of each block. A slot is in the set only if every
// continuing path writes it before the next possible read.
function defaults(info, checker, sites) {
    const { ctor, fields, own, locals, escaped, limit } = info;
    const file = ctor.getSourceFile();
    const changes = [];
    const add = (edits) => changes.push({ file, edits });
    for (const [d, slot] of locals) {
        const { reads, writes, stmt } = slot;
        if (!reads.length) {
            if (writes.every((w) => dataRead(w.right, ctor, checker, sites, escaped)))
                add([discard(stmt), ...writes.map((w) => discard(w.parent))]);
            locals.delete(d);
        }
    }
    const resolve = (n) => (ts.isIdentifier(n) ? symbol(n, checker)?.valueDeclaration : own(n));
    const read = (expr, next) => {
        walk(expr, (n) => {
            if (ts.isIdentifier(n) || ts.isPropertyAccessExpression(n)) next.delete(resolve(n));
        });
        return next;
    };
    function branch(stmt, next) {
        if (ts.isBlock(stmt)) {
            let live = next;
            for (let i = stmt.statements.length - 1; i >= 0; i--) live = branch(stmt.statements[i], live);
            return live;
        }
        if (ts.isIfStatement(stmt)) {
            const a = branch(stmt.thenStatement, new Set(next));
            const b = stmt.elseStatement ? branch(stmt.elseStatement, new Set(next)) : next;
            return read(stmt.expression, new Set([...a].filter((d) => b.has(d))));
        }
        if (ts.isThrowStatement(stmt)) return read(stmt.expression, new Set([...(stmt.end <= limit ? fields : []), ...locals.keys()]));
        if (ts.isEmptyStatement(stmt)) return next;
        if (ts.isVariableStatement(stmt)) {
            for (const d of [...stmt.declarationList.declarations].reverse()) {
                const slot = locals.get(d);
                if (slot && next.has(d)) {
                    const [write, extra] = slot.writes;
                    const scope = write?.parent.parent;
                    if (
                        write &&
                        !extra &&
                        slot.reads.every((n) => n.pos >= write.end && n.end <= scope.end) &&
                        !ts.findAncestor(scope, (n) => ts.isIterationStatement(n, false))
                    ) {
                        const annotation =
                            d.type && checker.getTypeFromTypeNode(d.type) !== checker.getTypeAtLocation(write.right)
                                ? ': ' + d.type.getText()
                                : '';
                        add([discard(stmt), [write.left.getStart(), write.left.end, 'const ' + d.name.text + annotation]]);
                    } else if (d.initializer) add([[(d.type ?? d.name).end, d.initializer.end, '']]);
                }
                next.delete(d);
                read(d, next);
            }
            return next;
        }
        if (!ts.isExpressionStatement(stmt)) return new Set();
        const e = ts.skipParentheses(stmt.expression);
        if (assignment(e)) {
            const target = resolve(e.left);
            if (locals.has(target) || (stmt.end <= limit && fields.has(target))) {
                if (next.has(target) && primitive(e.right, checker) && ts.isBlock(stmt.parent)) add([discard(stmt)]);
                next.add(target);
                if (fields.has(target) && ts.isArrowFunction(e.right)) return next;
                return read(e.right, next);
            }
        }
        return read(e, next);
    }
    const entry = branch(ctor.body, new Set());
    if (limit)
        for (const field of fields) {
            if (field.initializer && entry.has(field))
                add([[(field.type ?? field.questionToken ?? field.name).end, field.initializer.end, '']]);
        }
    return changes;
}

export function constructorDefaults(program, files) {
    const checker = program.getTypeChecker();
    const constructors = [];
    const classes = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name) continue;
            for (const ctor of cls.members) {
                if (!ts.isConstructorDeclaration(ctor) || !ctor.body) continue;
                const info = inspect(ctor, checker);
                if (!info) continue;
                constructors.push(info);
                for (const slot of info.locals.values())
                    if (!slot.reads.length && slot.writes.some((w) => ts.isPropertyAccessExpression(ts.skipOuterExpressions(w.right))))
                        classes.add(cls);
            }
        }
    }
    const sites = constructionSites(files, checker, classes);
    return constructors.flatMap((info) => defaults(info, checker, sites.get(info.cls)));
}

// After a constructor parameter acquires the field's real type, the
// optional input itself has exactly the same value as a provisional
// undefined followed by a guarded write. Limit this to fresh own fields.
export function optionalFields(program, files) {
    const c = program.getTypeChecker(),
        groups = [];
    const write = (s) =>
        ts.isExpressionStatement(s) &&
        ts.isBinaryExpression(s.expression) &&
        s.expression.operatorToken.kind === K.EqualsToken &&
        ts.isPropertyAccessExpression(s.expression.left) &&
        s.expression.left.expression.kind === K.ThisKeyword
            ? s.expression
            : undefined;
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || cls.heritageClauses || file.fileName.includes('/host/')) continue;
            const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
            if (!ctor) continue;
            const body = ctor.body.statements;
            for (let i = 1; i < body.length; i++) {
                const branch = body[i],
                    prev = write(body[i - 1]);
                if (
                    !prev ||
                    prev.right.getText() !== 'undefined' ||
                    !ts.isIfStatement(branch) ||
                    branch.elseStatement ||
                    !ts.isBlock(branch.thenStatement) ||
                    branch.thenStatement.statements.length !== 1 ||
                    /\/[*/]/.test(branch.getFullText())
                )
                    continue;
                const test = branch.expression,
                    next = write(branch.thenStatement.statements[0]);
                if (
                    !next ||
                    prev.left.getText() !== next.left.getText() ||
                    !ts.isIdentifier(next.right) ||
                    !ts.isBinaryExpression(test) ||
                    test.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
                    test.right.getText() !== 'undefined' ||
                    test.left.getText() !== next.right.text
                )
                    continue;
                const p = c.getSymbolAtLocation(next.right)?.valueDeclaration;
                const field = c.getSymbolAtLocation(prev.left.name)?.valueDeclaration;
                if (
                    !p ||
                    !ts.isParameter(p) ||
                    p.parent !== ctor ||
                    !p.questionToken ||
                    !p.type ||
                    p.type.kind === K.UnknownKeyword ||
                    !field ||
                    !ts.isPropertyDeclaration(field) ||
                    field.parent !== cls ||
                    field.initializer ||
                    !field.type ||
                    !c.isTypeAssignableTo(c.getTypeAtLocation(p), c.getTypeFromTypeNode(field.type))
                )
                    continue;
                let escaped = false;
                walk(ctor.body, (n) => {
                    if (n.pos >= prev.pos || n.kind !== K.ThisKeyword) return;
                    if (
                        !ts.isPropertyAccessExpression(n.parent) ||
                        !ts.isPropertyDeclaration(c.getSymbolAtLocation(n.parent.name)?.valueDeclaration ?? n)
                    )
                        escaped = true;
                });
                if (!escaped)
                    groups.push({
                        file,
                        edits: [
                            [prev.right.getStart(), prev.right.end, next.right.text],
                            [branch.getStart(), branch.end, '']
                        ]
                    });
            }
        }
    return groups;
}
