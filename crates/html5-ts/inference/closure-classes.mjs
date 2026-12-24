import { applyEdits, K, ts, walk } from './compiler.mjs';
import { factoryUsers } from './factory-users.mjs';
import { compiler } from './nominal.mjs';

const single = (s) =>
    ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
const comments = (n) =>
    (ts.getLeadingCommentRanges(n.getSourceFile().text, n.pos) ?? []).map(({ pos, end }) => n.getSourceFile().text.slice(pos, end));
const marked = (text, ...nodes) => [...new Set(nodes.flatMap(comments)), text].join('\n');

// Some factories build their public API in stages. Keep the lexical state
// local to the constructor, including any references to the published object.
// These methods are own, enumerable values and can be passed as callbacks.
function candidate(statement, file, checker, dataProperties, embedded, staged) {
    const decl = single(statement);
    const fn = embedded?.fn ?? decl?.initializer;
    if (
        !fn ||
        !ts.isArrowFunction(fn) ||
        !ts.isBlock(fn.body) ||
        (fn.typeParameters && (!staged || !fn.type || !ts.isTypeLiteralNode(fn.type))) ||
        fn.modifiers ||
        decl.type ||
        !(statement.declarationList.flags & ts.NodeFlags.Const) ||
        !statement.modifiers?.some((m) => m.kind === K.ExportKeyword)
    )
        return;
    const name = decl.name.text;
    const api =
        embedded?.api ??
        file.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === name) ??
        (staged && fn.type && ts.isTypeLiteralNode(fn.type) ? fn.type : undefined);
    if (fn.typeParameters && api !== fn.type) return;
    if (
        !api ||
        api.typeParameters ||
        api.heritageClauses ||
        !api.members.length ||
        !api.members.every(
            (m) =>
                (ts.isPropertySignature(m) ||
                    (staged && ts.isMethodSignature(m) && !m.typeParameters && !m.questionToken && !m.modifiers)) &&
                m.type &&
                ts.isIdentifier(m.name) &&
                m.name.text !== 'constructor'
        ) ||
        new Set(api.members.map((m) => m.name.text)).size !== api.members.length
    )
        return;
    const members = new Map(api.members.map((m) => [m.name.text, m]));
    const statements = fn.body.statements;
    const last = statements.at(-1);
    if (!last || !ts.isReturnStatement(last) || !last.expression || !ts.isIdentifier(last.expression)) return;
    const self = checker.getSymbolAtLocation(last.expression);
    const local = self?.valueDeclaration;
    if (
        !local ||
        !ts.isVariableDeclaration(local) ||
        !local.initializer ||
        local.parent.parent.parent !== fn.body ||
        single(local.parent.parent) !== local ||
        !(local.parent.flags & ts.NodeFlags.Const)
    )
        return;
    const literal = ts.skipOuterExpressions(local.initializer);
    if (!ts.isObjectLiteralExpression(literal)) return;
    const isSelf = (n) => ts.isIdentifier(n) && checker.getSymbolAtLocation(n) === self;
    const assignments = new Map();
    const descriptors = new Map();
    const fields = new Map();
    const replaced = new Set([local.name, last.expression]);
    const indexed = [];
    const removed = new Set();
    const aliases = new Map();
    const references = new Map();
    walk(fn.body, (n) => {
        if (!ts.isIdentifier(n)) return;
        const symbol = ts.isShorthandPropertyAssignment(n.parent)
            ? checker.getShorthandAssignmentValueSymbol(n.parent)
            : checker.getSymbolAtLocation(n);
        if (symbol) references.set(symbol, (references.get(symbol) ?? 0) + 1);
    });
    let hasData = false;
    function install(stmt, obj) {
        for (const p of obj.properties) {
            if (!p.name || !ts.isIdentifier(p.name) || !members.has(p.name.text) || p.name.text === '__proto__') return false;
            if (ts.isMethodDeclaration(p)) {
                if (p.modifiers || p.typeParameters || p.asteriskToken || !p.body) return false;
            } else {
                // Keep property reads, calls, computed keys and spreads in
                // the original factory. They can observe staged installation.
                if (!dataProperties || !(ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p))) return false;
                const value = ts.isPropertyAssignment(p) ? p.initializer : p.name;
                const signed = ts.isPrefixUnaryExpression(value) && value.operator === K.MinusToken && ts.isNumericLiteral(value.operand);
                if (
                    !signed &&
                    !ts.isArrowFunction(value) &&
                    !ts.isIdentifier(value) &&
                    !ts.isLiteralExpression(value) &&
                    ![K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(value.kind)
                )
                    return false;
                if (ts.isShorthandPropertyAssignment(p) && p.objectAssignmentInitializer) return false;
                hasData = true;
            }
            if (!fields.has(p.name.text)) fields.set(p.name.text, p);
        }
        assignments.set(stmt, obj);
        return true;
    }
    if (!install(local.parent.parent, literal)) return;
    const after = statements.slice(statements.indexOf(local.parent.parent) + 1, -1);
    const flattened = function* (list) {
        for (const s of list) {
            if (ts.isBlock(s)) yield* flattened(s.statements);
            else yield s;
        }
    };
    for (const s of flattened(after)) {
        const d = single(s);
        if (
            d?.initializer &&
            ts.isPropertyAccessExpression(d.initializer) &&
            isSelf(d.initializer.expression) &&
            fields.has(d.initializer.name.text) &&
            ts.isIdentifier(d.name) &&
            !comments(s).length &&
            references.get(checker.getSymbolAtLocation(d.name)) === 1
        ) {
            removed.add(s);
            replaced.add(d.initializer.expression);
            continue;
        }
        const expr = ts.isExpressionStatement(s) && s.expression;
        const descriptor = staged && expr && staged.callableDescriptor(expr, checker, isSelf);
        if (descriptor) {
            const { key, value } = descriptor;
            if (!members.has(key) || fields.has(key)) return;
            descriptors.set(s, descriptor);
            fields.set(key, value);
            replaced.add(expr.arguments[0]);
        } else if (
            expr &&
            ts.isBinaryExpression(expr) &&
            expr.operatorToken.kind === K.EqualsToken &&
            ts.isPropertyAccessExpression(expr.left) &&
            isSelf(expr.left.expression)
        ) {
            const key = expr.left.name.text;
            if (!members.has(key)) return;
            if (!fields.has(key)) fields.set(key, expr.left);
            replaced.add(expr.left.expression);
            assignments.set(s, expr);
            if (ts.isIdentifier(expr.right)) {
                const symbol = checker.getSymbolAtLocation(expr.right);
                const helper = symbol?.valueDeclaration;
                if (
                    helper &&
                    ts.isVariableDeclaration(helper) &&
                    helper.initializer &&
                    ts.isArrowFunction(helper.initializer) &&
                    helper.parent.flags & ts.NodeFlags.Const &&
                    single(helper.parent.parent) === helper &&
                    helper.parent.parent.parent === s.parent &&
                    helper.parent.parent.end === s.pos &&
                    references.get(symbol) === 2 &&
                    !comments(helper.parent.parent).length
                ) {
                    aliases.set(s, helper.initializer);
                    removed.add(helper.parent.parent);
                }
            }
        } else if (
            expr &&
            ts.isCallExpression(expr) &&
            expr.expression.getText() === 'Object.assign' &&
            expr.arguments.length === 2 &&
            isSelf(expr.arguments[0])
        ) {
            if (checker.getSymbolAtLocation(expr.expression.expression)?.declarations?.some((d) => !d.getSourceFile().isDeclarationFile))
                return;
            if (!ts.isObjectLiteralExpression(expr.arguments[1]) || !install(s, expr.arguments[1])) return;
            replaced.add(expr.arguments[0]);
        }
    }
    if (fields.size !== members.size) return;
    // A class initializes its own fields up front. Do not expose extra
    // keys while the original object is still being assembled.
    const complete = Math.max(...[...fields.values()].map((p) => (hasData ? p.parent.end : p.end)));
    const installed = new Set(fields.values());
    let safe = true,
        needsSelf = false;
    walk(fn.body, (n) => {
        if (ts.isReturnStatement(n) && n !== last && ts.findAncestor(n, ts.isFunctionLike) === fn) safe = false;
        if (
            (n.kind === K.ThisKeyword && !staged?.dynamicReceiver(n, fn)) ||
            n.kind === K.SuperKeyword ||
            (ts.isIdentifier(n) && n.text === 'arguments')
        )
            safe = false;
        if (ts.isIdentifier(n) && n.text === local.name.text && !replaced.has(n)) {
            const symbol = ts.isShorthandPropertyAssignment(n.parent)
                ? checker.getShorthandAssignmentValueSymbol(n.parent)
                : checker.getSymbolAtLocation(n);
            if (symbol === self) {
                if (n.pos < complete && !ts.findAncestor(n, ts.isTypeQueryNode)) {
                    if (ts.findAncestor(n, ts.isFunctionLike) !== fn) {
                        // Only captured references inside the object's own
                        // methods are inaccessible during initial assembly.
                        if (hasData && !ts.findAncestor(n, (node) => installed.has(node)) && !staged?.installedRead(n, fields))
                            safe = false;
                        needsSelf = true;
                        return;
                    }
                    const read = n.parent;
                    if (!ts.isPropertyAccessExpression(read) || !(fields.get(read.name.text)?.end <= n.pos)) {
                        safe = false;
                    } else if (hasData || !(ts.isVariableDeclaration(read.parent) && read.parent.initializer === read)) {
                        // A previously allocated buffer can be filled before
                        // the remaining fields exist, without exposing this.
                        const index = read.parent,
                            write = index.parent;
                        if (
                            hasData &&
                            ts.isElementAccessExpression(index) &&
                            index.expression === read &&
                            ts.isBinaryExpression(write) &&
                            write.left === index &&
                            write.operatorToken.kind === K.EqualsToken
                        ) {
                            indexed.push(n);
                            return;
                        }
                        safe = false;
                    }
                }
                needsSelf = true;
            }
        }
    });
    if (!safe) return;
    const inferred = staged?.inferredMembers(checker, fields, members);
    return {
        statement,
        decl,
        fn,
        api,
        name,
        local,
        assignments,
        fields,
        members,
        needsSelf,
        removed,
        aliases,
        file,
        indexed,
        descriptors,
        inferred
    };
}

function render(c, sites, statics = []) {
    const { file, statement, fn, name, api, local, fields, members, assignments, needsSelf, removed, aliases } = c;
    for (const n of c.indexed) sites.push([n.getStart(), n.end, 'this']);
    const fragment = (n, a = n.getStart(), b = n.end) =>
        applyEdits(
            file.text.slice(a, b),
            sites.filter(([x, y]) => x >= a && y <= b).map(([x, y, text]) => [x - a, y - a, text])
        );
    const generics = fn.typeParameters ? '<' + fn.typeParameters.map((t) => fragment(t)).join(', ') + '>' : '';
    const instance = name + (fn.typeParameters ? '<' + fn.typeParameters.map((t) => t.name.text).join(', ') + '>' : '');
    const declarations = [...statics];
    for (const [key, p] of fields) {
        const member = members.get(key);
        const inferred =
            c.inferred?.has(key) ||
            member.type.kind === K.UnknownKeyword ||
            (ts.isMethodDeclaration(p) &&
                p.parameters.length === 0 &&
                ts.isFunctionTypeNode(member.type) &&
                (member.type.type.kind === K.UnknownKeyword ||
                    ts.isTypeLiteralNode(member.type.type) ||
                    (ts.isUnionTypeNode(member.type.type) && member.type.type.types.some(ts.isTypeLiteralNode))));
        const type = ts.isMethodSignature(member)
            ? ': (' + member.parameters.map((p) => fragment(p)).join(', ') + ') => ' + fragment(member.type)
            : inferred
              ? ''
              : ': ' + fragment(member.type);
        const readonly = member.modifiers?.some((m) => m.kind === K.ReadonlyKeyword) ? 'readonly ' : '';
        declarations.push(marked(readonly + key + type + ';', member, p));
    }
    const body = [];
    // Only coalesce successive pure function installations. A statement
    // between them can observe the first value or store its identity.
    const pending = new Map();
    function install(key, value) {
        if (pending.has(key)) body[pending.get(key)] = '';
        pending.set(key, body.length);
        body.push('this.' + key + ' = ' + value + ';');
    }
    function append(s) {
        if (removed.has(s)) return;
        if (ts.isBlock(s)) {
            pending.clear();
            body.push(marked('{', s));
            s.statements.forEach(append);
            body.push('}');
            pending.clear();
            return;
        }
        const descriptor = c.descriptors?.get(s);
        if (descriptor) {
            pending.clear();
            body.push(marked('this.' + descriptor.key + ' = ' + fragment(descriptor.value) + ';', s));
            return;
        }
        const assignment = assignments.get(s);
        if (!assignment) {
            pending.clear();
            body.push(marked(fragment(s), s));
            return;
        }
        if (s === local.parent.parent && needsSelf) body.push('const ' + local.name.text + ': ' + instance + ' = this;');
        if (ts.isBinaryExpression(assignment)) {
            const value = aliases.get(s) ?? assignment.right;
            if (ts.isArrowFunction(value) && !comments(s).length) install(assignment.left.name.text, fragment(value));
            else {
                pending.clear();
                body.push(marked('this.' + assignment.left.name.text + ' = ' + fragment(value) + ';', s));
            }
            return;
        }
        for (const p of assignment.properties) {
            if (!ts.isMethodDeclaration(p)) {
                const value = ts.isPropertyAssignment(p) ? p.initializer : p.name;
                if (ts.isArrowFunction(value)) install(p.name.text, fragment(value));
                else {
                    pending.clear();
                    body.push('this.' + p.name.text + ' = ' + fragment(value) + ';');
                }
                continue;
            }
            const signature = fragment(p, p.name.end, p.body.getStart()).trim();
            install(p.name.text, signature + ' => ' + fragment(p.body));
        }
    }
    fn.body.statements.slice(0, -1).forEach(append);
    const params = fn.parameters.map((p) => fragment(p)).join(', ');
    return marked(
        'export class ' +
            name +
            generics +
            ' {\n' +
            declarations.join('\n\n') +
            '\n\nconstructor(' +
            params +
            ') {\n' +
            body.join('\n') +
            '\n}\n}',
        api,
        statement
    );
}

export { candidate as closureCandidate, render as renderClosure };

export function closureClasses(sources, inspect = compiler(sources), base = inspect(), dataProperties = false, staged) {
    const { program, files } = base;
    const checker = program.getTypeChecker();
    const candidates = new Map();
    const keys = [...sources.keys()];
    const paths = new Map(files.map((file, i) => [file, keys[i]]));
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('export const')) continue;
        for (const stmt of file.statements) {
            const c = candidate(stmt, file, checker, dataProperties, undefined, staged);
            if (c) candidates.set(c.decl, c);
        }
    }
    const uses = factoryUsers(files, checker, candidates, undefined, !!staged);
    while (uses.size) {
        const edits = new Map();
        function add(file, edit) {
            if (!edits.has(file)) edits.set(file, []);
            edits.get(file).push(edit);
        }
        for (const sites of uses.values()) for (const [file, edit] of sites) add(file, edit);
        for (const decl of uses.keys()) {
            const c = candidates.get(decl);
            const { file, api, statement } = c;
            const inner = ([a, b]) => [api, statement].some((n) => a >= n.getStart() && b <= n.end);
            const sites = edits.get(file) ?? [];
            edits.set(
                file,
                sites.filter((edit) => !inner(edit))
            );
            if (api !== c.fn.type) add(file, [api.pos, api.end, '\n']);
            add(file, [statement.pos, statement.end, '\n\n' + render(c, sites.filter(inner))]);
        }
        for (const [file, changes] of edits) sources.set(paths.get(file), applyEdits(file.text, changes));
        const result = inspect();
        const { diagnostics } = result;
        if (!diagnostics.length) return result;
        const invalid = new Set(diagnostics.map((d) => d.file?.fileName));
        for (const file of edits.keys()) sources.set(paths.get(file), file.text);
        const count = uses.size;
        for (const decl of uses.keys()) if (invalid.has(decl.getSourceFile().fileName)) uses.delete(decl);
        if (uses.size === count) {
            for (const [decl, sites] of uses) if (sites.some(([file]) => invalid.has(file.fileName))) uses.delete(decl);
            if (uses.size === count) break;
        }
    }
    return base;
}
