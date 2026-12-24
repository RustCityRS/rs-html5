import { applyEdits, K, ts } from './compiler.mjs';
import { factoryUsers } from './factory-users.mjs';
import { compiler } from './nominal.mjs';

const single = (s) => ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 && s.declarationList.declarations[0];
const assignment = (s) =>
    s &&
    ts.isExpressionStatement(s) &&
    ts.isBinaryExpression(s.expression) &&
    s.expression.operatorToken.kind === K.EqualsToken &&
    s.expression;
const replace = (n, text) => [n.getStart(), n.end, text];
const comments = (n) =>
    n
        ? (ts.getLeadingCommentRanges(n.getSourceFile().text, n.pos) ?? [])
              .map(({ pos, end }) => n.getSourceFile().text.slice(pos, end) + '\n')
              .join('')
        : '';

function invert(test) {
    if (ts.isBinaryExpression(test)) {
        if (test.operatorToken.kind === K.AmpersandAmpersandToken) return invert(test.left) + ' || ' + invert(test.right);
        if (test.operatorToken.kind === K.ExclamationEqualsEqualsToken) return test.left.getText() + ' === ' + test.right.getText();
        if (test.operatorToken.kind === K.ExclamationEqualsToken) return test.left.getText() + ' == ' + test.right.getText();
    }
    return '!(' + test.getText() + ')';
}

function checkedBlock(s) {
    return (
        s &&
        ts.isIfStatement(s) &&
        ts.isBlock(s.thenStatement) &&
        s.elseStatement &&
        ts.isBlock(s.elseStatement) &&
        s.elseStatement.statements.length === 1 &&
        ts.isThrowStatement(s.elseStatement.statements[0])
    );
}

// A guard can precede pure initializers. Keep potentially observable
// expressions (including function calls) in their original order.
function canHoist(fn, guard, local, assignments) {
    const error = guard.elseStatement.statements[0].expression;
    if (!ts.isNewExpression(error) || !error.arguments?.every(ts.isStringLiteral)) return false;
    const params = new Set(fn.parameters.map((p) => p.name.getText()));
    const condition = (test) =>
        ts.isBinaryExpression(test) &&
        (test.operatorToken.kind === K.AmpersandAmpersandToken
            ? condition(test.left) && condition(test.right)
            : ts.isPropertyAccessExpression(test.left) &&
              params.has(test.left.expression.getText()) &&
              (test.right.kind === K.NullKeyword || test.right.getText() === 'undefined'));
    if (!condition(guard.expression)) return false;
    return fn.body.statements.every((s) => {
        if (s.pos >= guard.pos || s === local.parent.parent || assignments.has(s)) return true;
        const d = single(s);
        if (!d || !ts.isIdentifier(d.name)) return false;
        const n = d.initializer;
        return (
            !n ||
            ts.isLiteralExpression(n) ||
            (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken && ts.isNumericLiteral(n.operand)) ||
            [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(n.kind) ||
            n.getText() === 'undefined'
        );
    });
}

function hookMember(cast) {
    const receiver = cast.parent;
    const access = receiver.parent;
    if (
        !ts.isParenthesizedExpression(receiver) ||
        !ts.isPropertyAccessExpression(access) ||
        access.expression !== receiver ||
        !ts.isIntersectionTypeNode(cast.type)
    )
        return;
    const member = cast.type.types.find(ts.isTypeLiteralNode)?.members[0];
    if (member && ts.isPropertySignature(member) && member.name.getText() === access.name.text && member.type) return member;
}

// A literal returned directly by a factory can become public data fields.
// Keep the original parameter list, and put the type on the field itself.
function record(file, stmt, decl, literal) {
    const fn = decl.initializer;
    if (fn.body.statements.length !== 1 || !literal.properties.length || fn.type) return;
    const fields = [];
    const keys = new Set();
    for (const p of literal.properties) {
        if (
            !ts.isPropertyAssignment(p) ||
            !ts.isIdentifier(p.name) ||
            ['constructor', '__proto__'].includes(p.name.text) ||
            keys.has(p.name.text)
        )
            return;
        keys.add(p.name.text);
        const cast = ts.isAsExpression(p.initializer) ? p.initializer : undefined;
        const value = cast?.expression ?? p.initializer;
        if (
            !ts.isLiteralExpression(value) &&
            ![K.NullKeyword, K.TrueKeyword, K.FalseKeyword].includes(value.kind) &&
            !(ts.isPrefixUnaryExpression(value) && value.operator === K.MinusToken && ts.isNumericLiteral(value.operand))
        )
            return;
        fields.push(comments(p) + p.name.text + (cast ? ': ' + cast.type.getText() : '') + ' = ' + value.getText() + ';');
    }
    if (fn.parameters.length) fields.push('constructor(' + fn.parameters.map((p) => p.getText()).join(', ') + ') {}');
    const text = 'export class ' + decl.name.text + ' {\n' + fields.join('\n') + '\n}';
    return { file, decl, edits: [], standalone: true, header: () => replace(stmt, text) };
}

// A generated base may consist entirely of placeholder callbacks. A
// replacement supplies a real signature only if the original body was empty.
function placeholders(parent) {
    if (!parent || !ts.isClassDeclaration(parent) || parent.heritageClauses || parent.getSourceFile().isDeclarationFile) return;
    const ctor = parent.members.find(ts.isConstructorDeclaration);
    if (!ctor?.body) return;
    const slots = new Map();
    for (const stmt of ctor.body.statements) {
        const a = assignment(stmt);
        if (
            !a ||
            !ts.isPropertyAccessExpression(a.left) ||
            a.left.expression.kind !== K.ThisKeyword ||
            !ts.isArrowFunction(a.right) ||
            !ts.isBlock(a.right.body) ||
            a.right.body.statements.length
        )
            return;
        const key = a.left.name.text;
        const property = parent.members.find((m) => ts.isPropertyDeclaration(m) && m.name.getText() === key);
        if (!property?.type || !ts.isFunctionTypeNode(property.type) || property.initializer || property.type.type.kind !== K.VoidKeyword)
            return;
        slots.set(key, property);
    }
    if (parent.members.length === slots.size + 1) return slots;
}

function installation(s, same, checker) {
    const a = assignment(s);
    if (a) {
        const access = ts.skipOuterExpressions(a.left);
        if (!ts.isPropertyAccessExpression(access)) return;
        const receiver = ts.skipOuterExpressions(access.expression);
        const key = access.name.text;
        if (same(receiver)) return { receiver, key, value: a.right, changes: [replace(a.left, 'this.' + key)] };
        return;
    }
    if (!ts.isExpressionStatement(s) || !ts.isCallExpression(s.expression) || s.expression.expression.getText() !== 'Object.defineProperty')
        return;
    const target = s.expression.expression;
    if (
        !ts.isPropertyAccessExpression(target) ||
        !checker.getSymbolAtLocation(target.expression)?.valueDeclaration?.getSourceFile().isDeclarationFile
    )
        return;
    const [receiver, name, descriptor] = s.expression.arguments;
    if (s.expression.arguments.length !== 3 || !same(receiver) || !ts.isStringLiteral(name) || !ts.isObjectLiteralExpression(descriptor))
        return;
    const properties = descriptor.properties;
    if (properties.length !== 4 || !properties.every(ts.isPropertyAssignment)) return;
    const data = new Map(properties.map((p) => [p.name.getText(), p.initializer]));
    if (!['writable', 'configurable', 'enumerable'].every((k) => data.get(k)?.kind === K.TrueKeyword)) return;
    const value = data.get('value');
    const key = name.text;
    if (!value || !ts.isIdentifierText(key, ts.ScriptTarget.ESNext)) return;
    return {
        receiver,
        key,
        value,
        changes: [
            [s.getStart(), value.getStart(), 'this.' + key + ' = '],
            [value.end, s.end, ';']
        ]
    };
}

// A factory may build a fresh object or obtain it from another factory before
// installing its own callbacks. Only link the exact returned local by symbol.
function candidate(file, stmt, checker) {
    const decl = single(stmt);
    const fn = decl?.initializer;
    if (
        !fn ||
        !ts.isArrowFunction(fn) ||
        !ts.isBlock(fn.body) ||
        fn.typeParameters ||
        fn.modifiers ||
        decl.type ||
        !(stmt.declarationList.flags & ts.NodeFlags.Const) ||
        !stmt.modifiers?.some((m) => m.kind === K.ExportKeyword) ||
        !ts.isIdentifier(decl.name)
    )
        return;
    const name = decl.name.text;
    const ss = fn.body.statements;
    const last = ss.at(-1);
    if (!last || !ts.isReturnStatement(last) || !last.expression) return;
    if (ts.isObjectLiteralExpression(last.expression)) return record(file, stmt, decl, last.expression);
    if (!ts.isIdentifier(last.expression)) return;
    const self = checker.getSymbolAtLocation(last.expression);
    const local = self?.valueDeclaration;
    if (!local || !ts.isVariableDeclaration(local) || local.parent.parent.parent !== fn.body || single(local.parent.parent) !== local)
        return;
    const same = (n) => ts.isIdentifier(n) && checker.getSymbolAtLocation(n) === self;
    const api = file.statements.find((s) => (ts.isTypeAliasDeclaration(s) || ts.isInterfaceDeclaration(s)) && s.name.text === name);
    const edits = [replace(local.parent.parent, ''), [last.getStart(), stmt.end, '}\n}']];
    const installed = new Map();
    const callbacks = new Set();
    const ignore = new Set();
    let prefix = '';
    let parent, call, shape, slots;
    const contracts = new Map();
    const guard = ss.find(ts.isIfStatement);
    if (local.initializer && ts.isAsExpression(local.initializer) && ts.isNewExpression(local.initializer.expression)) {
        const init = local.initializer;
        call = init.expression;
        if (api || !ts.isIdentifier(call.expression) || call.typeArguments || !ts.isIntersectionTypeNode(init.type)) return;
        shape = init.type.types.find(ts.isTypeLiteralNode);
        let symbol = checker.getSymbolAtLocation(call.expression);
        if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        parent = symbol?.valueDeclaration;
        slots = placeholders(parent);
        if (!slots) return;
        edits[0] = replace(local.parent.parent, 'super(' + call.arguments.map((a) => a.getText()).join(', ') + ');');
    } else if (local.initializer) {
        if (
            !ts.isObjectLiteralExpression(local.initializer) ||
            local.initializer.properties.length ||
            !api ||
            api.typeParameters ||
            api.heritageClauses
        )
            return;
        shape = api.type ?? api;
        edits.push(replace(api, ''));
    } else {
        if (api || !local.type || !ts.isIntersectionTypeNode(local.type)) return;
        shape = local.type.types.find(ts.isTypeLiteralNode);
        if (!checkedBlock(guard)) return;
        const init = assignment(guard.thenStatement.statements[0]);
        if (!init || !same(init.left)) return;
        call = ts.skipOuterExpressions(init.right);
        if (!ts.isCallExpression(call) || !ts.isIdentifier(call.expression) || call.questionDotToken || call.typeArguments) return;
        let symbol = checker.getSymbolAtLocation(call.expression);
        if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        parent = symbol?.valueDeclaration;
        if (!parent) return;
        ignore.add(init.left);
    }
    if (!shape?.members?.length || !shape.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type)) return;
    const signatures = new Map(shape.members.map((m) => [m.name.text, m]));
    const fields = [];
    const hooks = new Map();

    for (const s of ss) {
        const item = installation(s, same, checker);
        if (!item) continue;
        const { receiver, key, value, changes } = item;
        if (['__proto__', 'constructor'].includes(key) || (call && s.pos < (slots ? local.parent.parent.end : guard.end))) return;
        const previous = installed.has(key);
        if (!previous) installed.set(key, s);
        if (ts.isArrowFunction(value) || ts.isFunctionExpression(value)) callbacks.add(s);
        const member = signatures.get(key);
        // A descriptor's initializer can be more precise than the earlier
        // asserted shape. Let TypeScript infer that implementation directly.
        const infer =
            member &&
            ts.isArrowFunction(value) &&
            value.parameters.every((p) => p.type) &&
            !checker.isTypeAssignableTo(checker.getTypeAtLocation(value), checker.getTypeAtLocation(member));
        const slot = slots?.get(key);
        if (slot && !checker.isTypeAssignableTo(checker.getTypeAtLocation(value), checker.getTypeAtLocation(slot))) {
            if (!ts.isArrowFunction(value) || !value.parameters.every((p) => p.type && !p.initializer)) return;
            contracts.set(slot.type, '(' + value.parameters.map((p) => p.getText()).join(', ') + ') => void');
        }
        // Repeated writes keep their order but create only one own key.
        if (!previous)
            fields.push(
                (overrides) =>
                    comments(member) +
                    (overrides?.has(key) ? 'override ' : '') +
                    'readonly ' +
                    key +
                    (member && !infer ? ': ' + member.type.getText() : '') +
                    ';'
            );
        edits.push(...changes);
        ignore.add(receiver);
    }
    if (![...signatures.keys()].every((k) => installed.has(k))) return;
    if (!slots && checkedBlock(guard)) {
        const fail = 'if (' + invert(guard.expression) + ') ' + guard.elseStatement.getText() + '\n';
        const hoist = canHoist(fn, guard, local, callbacks);
        if (hoist) prefix = fail;
        if (call) {
            const init = assignment(guard.thenStatement.statements[0]);
            edits.push(
                [guard.getStart(), init.right.end, (hoist ? '' : fail) + 'super' + file.text.slice(call.expression.end, call.end)],
                [guard.thenStatement.end - 1, guard.end, '']
            );
        } else if (hoist) {
            edits.push(replace(guard, guard.thenStatement.statements.map((s) => s.getText()).join('\n')));
        }
    }
    let valid = true;
    let alias = false;
    function visit(n, nested = false, dynamic = false) {
        if (n === last || n === local.parent.parent || ts.isTypeNode(n) || !valid) return;
        if (ts.isClassLike(n)) dynamic = true;
        if (ts.isFunctionLike(n)) {
            nested = true;
            dynamic ||= !ts.isArrowFunction(n);
        }
        if ((!nested && ts.isReturnStatement(n)) || (!dynamic && n.kind === K.ThisKeyword)) valid = false;
        if (!ts.isIdentifier(n) || n.text !== local.name.text) {
            ts.forEachChild(n, (child) => {
                visit(child, nested, dynamic);
            });
            return;
        }
        const shorthand = ts.isShorthandPropertyAssignment(n.parent);
        const matched = shorthand ? checker.getShorthandAssignmentValueSymbol(n.parent) === self : same(n);
        if (matched && !ignore.has(n)) {
            // Public class fields are created together. An early observer of
            // the unfinished object could see a different set of own keys.
            if (!nested) {
                const p = n.parent;
                const write = ts.isPropertyAccessExpression(p) && p.expression === n && installed.get(p.name.text);
                if (
                    !write ||
                    write.end > n.pos ||
                    !(
                        (ts.isBinaryExpression(p.parent) && p.parent.right === p) ||
                        (ts.isVariableDeclaration(p.parent) && p.parent.initializer === p)
                    )
                )
                    valid = false;
            }
            if (dynamic || shorthand) alias = true;
            else if (!call && ts.isAsExpression(n.parent)) {
                const member = hookMember(n.parent);
                if (!member) {
                    valid = false;
                    return;
                }
                const key = member.name.getText();
                // Optional method signatures emit no JS fields. Uninstalled
                // callbacks must stay absent from Object.keys(instance).
                if (ts.isFunctionTypeNode(member.type) && !installed.has(key)) {
                    hooks.set(
                        key,
                        comments(member) +
                            key +
                            '?(' +
                            member.type.parameters.map((p) => p.getText()).join(', ') +
                            '): ' +
                            member.type.type.getText() +
                            ';'
                    );
                }
                edits.push(replace(n.parent.parent, 'this'));
            } else edits.push(replace(n, 'this'));
        }
    }
    visit(fn.body);
    if (!valid) return;
    if (alias) {
        if (!call) return;
        const at = slots ? local.parent.parent.end : guard.thenStatement.statements[0].end;
        edits.push([at, at, '\nconst ' + local.name.text + ' = this;']);
    }
    const header = (overrides) =>
        'export class ' +
        name +
        (call ? ' extends ' + call.expression.text : '') +
        ' {\n' +
        [...fields.map((f) => f(overrides)), ...hooks.values()].join('\n\n') +
        '\n\nconstructor(' +
        fn.parameters.map((p) => p.getText()).join(', ') +
        ') {\n' +
        prefix;
    return {
        decl,
        file,
        edits,
        call,
        parent,
        installed,
        hooks,
        slots,
        contracts,
        header: (overrides) => [stmt.getStart(), fn.body.getStart() + 1, header(overrides)]
    };
}

function convert(sources, inspect, base, candidates) {
    const { files } = base;
    const uses = factoryUsers(files, base.program.getTypeChecker(), candidates);
    const keys = [...sources.keys()];
    const paths = new Map(files.map((file, i) => [file, keys[i]]));

    const active = new Set();
    const supers = new Map();
    const order = new Map(files.map((file, i) => [file, i]));
    for (const decl of uses.keys()) {
        const { parent, call, installed, slots, standalone } = candidates.get(decl);
        if (standalone) {
            active.add(decl);
            continue;
        }
        if (
            !slots &&
            (!parent ||
                !uses.has(parent) ||
                candidates.get(parent).standalone ||
                candidates.get(parent).parent ||
                [...installed.keys()].some((k) => candidates.get(parent).installed.has(k)))
        )
            continue;
        // "extends" evaluates the base immediately, unlike a factory body.
        // Keep the original code when the bundle defines it later.
        if (
            parent.getSourceFile() === decl.getSourceFile()
                ? parent.pos >= decl.pos
                : order.get(parent.getSourceFile()) > order.get(decl.getSourceFile())
        )
            continue;
        if (!slots) active.add(parent);
        active.add(decl);
        if (!supers.has(call.getSourceFile())) supers.set(call.getSourceFile(), new Set());
        supers.get(call.getSourceFile()).add(call.getStart());
    }
    if (!active.size) return base;
    const edits = new Map();
    function add(file, edit) {
        if (!edits.has(file)) edits.set(file, []);
        edits.get(file).push(edit);
    }
    const changesBySlot = new Map();
    for (const decl of active) {
        const c = candidates.get(decl);
        add(c.file, c.header(c.slots ?? candidates.get(c.parent)?.hooks));
        for (const [slot, contract] of c.contracts ?? []) {
            if (changesBySlot.has(slot) && changesBySlot.get(slot) !== contract) return base;
            changesBySlot.set(slot, contract);
        }
        for (const edit of c.edits) add(c.file, edit);
        for (const [file, edit] of uses.get(decl)) {
            if (!supers.get(file)?.has(edit[0])) add(file, edit);
        }
    }
    for (const [slot, contract] of changesBySlot) add(slot.getSourceFile(), replace(slot, contract));
    // A type query or a nested factory call might itself be inside a
    // replaced signature. Leave the original text intact on a conflict.
    for (const changes of edits.values()) {
        changes.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        if (changes.some(([start], i) => i > 0 && start < changes[i - 1][1])) return base;
    }
    for (const [file, changes] of edits) sources.set(paths.get(file), applyEdits(file.text, changes));
    const result = inspect();
    if (!result.diagnostics.length) return result;
    for (const file of edits.keys()) sources.set(paths.get(file), file.text);
    return base;
}

export function derivedFactories(sources, inspect = compiler(sources), base = inspect()) {
    // Existing base classes may need signature changes. Check them separately
    // so an incompatible override cannot block ordinary object factories.
    for (const subclasses of [false, true]) {
        const { files, program } = base;
        const checker = program.getTypeChecker();
        const candidates = new Map();
        for (const file of files) {
            if (file.fileName.includes('/host/') || !file.text.includes('export const')) continue;
            for (const s of file.statements) {
                const c = candidate(file, s, checker);
                if (c && !!c.slots === subclasses) candidates.set(c.decl, c);
            }
        }
        if (candidates.size) base = convert(sources, inspect, base, candidates);
    }
    return base;
}
