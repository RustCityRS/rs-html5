import { K, ts, walk } from './compiler.mjs';

function value(node) {
    while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

// Invert strict presence checks without changing the order or number of reads.
// In particular, null is a valid explicit argument to many constructors.
function missing(expression, parameter, checks) {
    const test = ts.skipParentheses(expression);
    if (!ts.isBinaryExpression(test)) return false;
    if (test.operatorToken.kind === K.AmpersandAmpersandToken)
        return missing(test.left, parameter, checks) && missing(test.right, parameter, checks);
    if (test.operatorToken.kind !== K.ExclamationEqualsEqualsToken || !ts.isIdentifier(test.right) || test.right.text !== 'undefined')
        return false;
    const key = value(test.left);
    if (!parameter(key) && !(ts.isPropertyAccessExpression(key) && parameter(value(key.expression)))) return false;
    checks.push(test.left.getText() + ' === undefined');
    return true;
}

function simple(node, parameter) {
    return (
        parameter(node) ||
        (ts.isArrayLiteralExpression(node) && !node.elements.length) ||
        (ts.isObjectLiteralExpression(node) && !node.properties.length) ||
        ts.isStringLiteralLike(node) ||
        ts.isNumericLiteral(node) ||
        (ts.isPrefixUnaryExpression(node) && node.operator === K.MinusToken && ts.isNumericLiteral(node.operand)) ||
        (ts.isIdentifier(node) && node.text === 'undefined') ||
        [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(node.kind)
    );
}

// On a fresh receiver a run of plain field stores can be delayed until
// validation succeeds. Keep the first insertion position and last value of
// each key so enumeration and serialization see the original field order.
export function constructorGuard(ctor, checker, accessors, edits) {
    const statements = ctor.body.statements;
    const guard = statements.find(ts.isIfStatement);
    if (!guard?.elseStatement || !ts.isBlock(guard.thenStatement) || !ts.isBlock(guard.elseStatement)) return;
    const [failure, extra] = guard.elseStatement.statements;
    if (extra || !failure || !ts.isThrowStatement(failure)) return;
    const error = failure.expression;
    if (
        !ts.isNewExpression(error) ||
        !ts.isIdentifier(error.expression) ||
        error.expression.text !== 'Error' ||
        !error.arguments?.every(ts.isStringLiteralLike)
    )
        return;
    const parameter = (node) => ts.isIdentifier(node) && ctor.parameters.includes(checker.getSymbolAtLocation(node)?.valueDeclaration);
    const checks = [];
    if (!missing(guard.expression, parameter, checks)) return;
    const then = guard.thenStatement;
    const opening = 'if (' + checks.join(' || ') + ') ' + guard.elseStatement.getText() + '\n';
    const removed = new Set(edits.map(([start]) => start));
    const writes = new Map();
    function store(expression, prefix) {
        const expr = ts.skipParentheses(expression);
        if (!ts.isBinaryExpression(expr)) return false;
        if (prefix && expr.operatorToken.kind === K.CommaToken) return store(expr.left, true) && store(expr.right, true);
        if (expr.operatorToken.kind !== K.EqualsToken) return false;
        const field = value(expr.left);
        if (
            !ts.isPropertyAccessExpression(field) ||
            field.expression.kind !== K.ThisKeyword ||
            !ts.isIdentifier(field.name) ||
            field.name.text === '__proto__' ||
            accessors.has(field.name.text)
        )
            return false;
        const property = checker.getSymbolAtLocation(field.name);
        if (!property?.declarations?.every((d) => ts.isPropertySignature(d) || ts.isPropertyDeclaration(d))) return false;
        const rhs = value(expr.right);
        // An options getter can have effects. Only fold it into the immediately
        // preceding default, never reorder it relative to any other read.
        if (!simple(rhs, parameter)) {
            if (
                prefix ||
                !ts.isPropertyAccessExpression(rhs) ||
                !parameter(value(rhs.expression)) ||
                [...writes.keys()].at(-1) !== field.name.text
            )
                return false;
            writes.set(field.name.text, expr.getText() + ';');
            return 'stop';
        }
        writes.set(field.name.text, expr.getText() + ';');
        return true;
    }

    const prefix = statements.slice(0, statements.indexOf(guard));
    const scoped = then.statements.some((s) => ts.isDeclarationStatement(s) || ts.isVariableStatement(s));
    // A call, computed access or other observable initializer is a barrier.
    // We can still remove the nesting without crossing it or a lexical scope.
    if (!scoped && prefix.every((s) => removed.has(s.getStart()) || (ts.isExpressionStatement(s) && store(s.expression, true)))) {
        let end = then.getStart() + 1;
        for (const statement of then.statements) {
            if (!ts.isExpressionStatement(statement)) break;
            const stored = removed.has(statement.getStart()) || store(statement.expression, false);
            if (!stored) break;
            end = statement.end;
            if (stored === 'stop') break;
        }
        const start = statements[0].getStart();
        for (let i = edits.length - 1; i >= 0; i--) {
            if (start <= edits[i][0] && edits[i][1] <= end) edits.splice(i, 1);
        }
        const complete = end === then.statements.at(-1)?.end;
        edits.push([start, complete ? guard.end : end, opening + [...writes.values()].join('\n')]);
        if (complete) return;
    } else {
        edits.push([guard.getStart(), then.getStart() + (scoped ? 0 : 1), opening]);
    }
    edits.push([then.end - (scoped ? 0 : 1), guard.end, '']);
}

// Later class conversion also creates constructors from closure factories.
// Match only checks on constructor arguments, never data already read by a
// packet decoder. Negating the tree retains left-to-right short circuiting.
function invalid(test, parameter) {
    const node = ts.skipParentheses(test);
    if (!ts.isBinaryExpression(node)) return;
    const op = node.operatorToken.kind;
    if (op === K.AmpersandAmpersandToken || op === K.BarBarToken) {
        const left = invalid(node.left, parameter);
        const right = invalid(node.right, parameter);
        if (!left || !right) return;
        if (op === K.AmpersandAmpersandToken) return left + ' || ' + right;
        return '(' + left + ') && (' + right + ')';
    }
    if (op !== K.ExclamationEqualsEqualsToken && op !== K.EqualsEqualsEqualsToken) return;
    const key = value(node.left);
    if (!parameter(key) && !(ts.isPropertyAccessExpression(key) && parameter(value(key.expression)))) return;
    if (!['undefined', 'null', 'true', 'false'].includes(node.right.getText())) return;
    return node.left.getText() + (op === K.ExclamationEqualsEqualsToken ? ' === ' : ' !== ') + node.right.getText();
}

function throwsOnly(block) {
    const s = ts.isBlock(block) && block.statements.length === 1 ? block.statements[0] : block;
    if (!ts.isThrowStatement(s)) return false;
    const error = s.expression;
    return (
        ts.isNewExpression(error) &&
        ts.isIdentifier(error.expression) &&
        ['Error', 'TypeError', 'RangeError'].includes(error.expression.text) &&
        error.arguments?.every(ts.isStringLiteralLike)
    );
}

function data(node) {
    return (
        simple(node, () => false) ||
        (ts.isArrayLiteralExpression(node) && node.elements.every((element) => data(value(element)))) ||
        ts.isArrowFunction(node) ||
        ts.isFunctionExpression(node) ||
        (ts.isObjectLiteralExpression(node) &&
            node.properties.every(
                (p) =>
                    p.name &&
                    !ts.isComputedPropertyName(p.name) &&
                    p.name.text !== '__proto__' &&
                    (ts.isMethodDeclaration(p) || (ts.isPropertyAssignment(p) && data(value(p.initializer))))
            ))
    );
}

function declaration(checker, id) {
    const symbol = checker.getSymbolAtLocation(id);
    return (symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)?.valueDeclaration;
}

function ownField(checker, ctor, name) {
    const prop = checker.getSymbolAtLocation(name)?.valueDeclaration;
    return (
        prop &&
        ts.isPropertyDeclaration(prop) &&
        prop.parent === ctor.parent &&
        !(ts.getCombinedModifierFlags(prop) & ts.ModifierFlags.Declare)
    );
}

// Follow local allocation-only constructors, including factories returning
// a fresh list. Options must be literal data. Skip an error path only when
// its required option is visibly supplied, never on the strength of a type.
function allocation(node, checker, program, depth = 0) {
    if (depth > 4 || !(ts.isNewExpression(node) || ts.isCallExpression(node)) || !ts.isIdentifier(node.expression)) return false;
    const target = declaration(checker, node.expression);
    if (!target) return false;
    const args = node.arguments ?? [];
    if (target.getSourceFile().isDeclarationFile) {
        if (
            !program.isSourceFileDefaultLibrary(target.getSourceFile()) ||
            !/^(?:Array|(?:Int|Uint)(?:8|16|32)Array|Float(?:32|64)Array)$/.test(node.expression.text)
        )
            return false;
        return (
            args.length === 0 ||
            (args.length === 1 &&
                ts.isNumericLiteral(args[0]) &&
                Number.isSafeInteger(Number(args[0].text)) &&
                Number(args[0].text) <= 65536)
        );
    }
    if (!ts.isNewExpression(node)) {
        if (args.length || !ts.isVariableDeclaration(target) || !target.initializer || !(target.parent.flags & ts.NodeFlags.Const))
            return false;
        const fn = value(target.initializer);
        if (!(ts.isFunctionExpression(fn) || ts.isArrowFunction(fn)) || fn.parameters.length) return false;
        const body = fn.body;
        if (!ts.isBlock(body)) return allocation(value(body), checker, program, depth + 1);
        const [ret, extra] = body.statements;
        return (
            !extra && ret && ts.isReturnStatement(ret) && ret.expression && allocation(value(ret.expression), checker, program, depth + 1)
        );
    }
    if (!ts.isClassDeclaration(target) || target.heritageClauses || args.some((a) => !data(value(a)))) return false;
    if (target.members.some((m) => ts.isPropertyDeclaration(m) && m.initializer && !data(value(m.initializer)))) return false;
    const ctor = target.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (!ctor) return true;
    if (ctor.parameters.some((p) => p.initializer || !ts.isIdentifier(p.name) || p.dotDotDotToken)) return false;
    const objects = new Set();
    const option = (access) => {
        if (!ts.isPropertyAccessExpression(access) || !ts.isIdentifier(access.expression)) return;
        const input = args[ctor.parameters.indexOf(declaration(checker, access.expression))];
        if (!input || !ts.isObjectLiteralExpression(input)) return;
        return input.properties.find((p) => p.name?.text === access.name.text) ?? null;
    };
    const test = (expr) => {
        if (!ts.isBinaryExpression(expr)) return;
        const op = expr.operatorToken.kind;
        if (op === K.AmpersandAmpersandToken) {
            const left = test(expr.left);
            return left === true ? test(expr.right) : left;
        }
        if (
            ![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(op) ||
            !['null', 'undefined'].includes(expr.right.getText())
        )
            return;
        const field = option(expr.left);
        if (field === undefined) return;
        const actual = field === null ? 'undefined' : ts.isPropertyAssignment(field) ? value(field.initializer).getText() : 'method';
        return (actual === expr.right.getText()) === (op === K.EqualsEqualsEqualsToken);
    };
    const check = (stmt) => {
        if (ts.isBlock(stmt)) return stmt.statements.every(check);
        if (ts.isIfStatement(stmt)) {
            const result = test(stmt.expression);
            return result === true ? check(stmt.thenStatement) : result === false && (!stmt.elseStatement || check(stmt.elseStatement));
        }
        if (
            !ts.isExpressionStatement(stmt) ||
            !ts.isBinaryExpression(stmt.expression) ||
            stmt.expression.operatorToken.kind !== K.EqualsToken
        )
            return false;
        const left = value(stmt.expression.left),
            right = value(stmt.expression.right);
        if (!ts.isPropertyAccessExpression(left) || left.name.text === '__proto__') return false;
        if (left.expression.kind === K.ThisKeyword) {
            if (!ownField(checker, ctor, left.name)) return false;
            if (ts.isObjectLiteralExpression(right)) objects.add(left.name.text);
            else objects.delete(left.name.text);
        } else if (
            !ts.isPropertyAccessExpression(left.expression) ||
            left.expression.expression.kind !== K.ThisKeyword ||
            !objects.has(left.expression.name.text)
        )
            return false;
        return (
            data(right) ||
            option(right) !== undefined ||
            (ts.isPropertyAccessExpression(right) && right.expression.kind === K.ThisKeyword && ownField(checker, ctor, right.name)) ||
            (ts.isIdentifier(right) && ctor.parameters.includes(declaration(checker, right))) ||
            allocation(right, checker, program, depth + 1)
        );
    };
    return ctor.body.statements.every(check);
}

function earlyGuard(ctor, checker, edits, program) {
    const statements = ctor.body.statements;
    const params = new Set(ctor.parameters.map((p) => checker.getSymbolAtLocation(p.name)));
    const parameter = (n) => ts.isIdentifier(n) && params.has(checker.getSymbolAtLocation(n));
    const locals = new Set();
    const initialized = new Set();
    const constant = (node) => {
        if (ts.isPropertyAccessExpression(node) && node.expression.kind === K.ThisKeyword)
            return initialized.has(checker.getSymbolAtLocation(node.name));
        if (simple(node, parameter) || data(node) || allocation(node, checker, program)) return true;
        if (!ts.isIdentifier(node)) return false;
        const decl = checker.getSymbolAtLocation(node)?.valueDeclaration;
        if (locals.has(decl)) return true;
        return (
            decl &&
            ts.isVariableDeclaration(decl) &&
            decl.parent.flags & ts.NodeFlags.Const &&
            decl.getSourceFile() === ctor.getSourceFile() &&
            decl.end < ctor.pos &&
            decl.initializer &&
            simple(value(decl.initializer), () => false)
        );
    };
    // Only the constructor's own data fields can be postponed. A setter, a
    // super() call or an initializer invoking user code ends the safe prefix.
    function store(expression) {
        const expr = value(expression);
        if (!ts.isBinaryExpression(expr)) return false;
        if (expr.operatorToken.kind === K.CommaToken) return store(expr.left) && store(expr.right);
        const field = value(expr.left);
        const stored =
            expr.operatorToken.kind === K.EqualsToken &&
            ts.isPropertyAccessExpression(field) &&
            field.expression.kind === K.ThisKeyword &&
            field.name.text !== '__proto__' &&
            ownField(checker, ctor, field.name) &&
            constant(value(expr.right));
        if (stored) initialized.add(checker.getSymbolAtLocation(field.name));
        return stored;
    }
    function inert(stmt) {
        if (ts.isVariableStatement(stmt)) {
            for (const d of stmt.declarationList.declarations) {
                if (!ts.isIdentifier(d.name) || (d.initializer && !constant(value(d.initializer)))) return false;
                locals.add(d);
            }
            return true;
        }
        if (ts.isClassDeclaration(stmt))
            return (
                !stmt.heritageClauses &&
                !stmt.modifiers &&
                stmt.members.every(
                    (m) =>
                        !ts.isClassStaticBlockDeclaration(m) &&
                        !(m.name && ts.isComputedPropertyName(m.name)) &&
                        !(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static)
                )
            );
        if (!ts.isExpressionStatement(stmt)) return false;
        return store(stmt.expression);
    }
    const index = statements.findIndex((s) => !inert(s));
    const first = statements[index];
    if (!first || !ts.isIfStatement(first) || !invalid(first.expression, parameter)) return;
    // An earlier field initializer can expose this receiver to the caller.
    // In that case failed construction can leave observable partial writes.
    if (
        index &&
        ctor.parent.members.some(
            (m) =>
                ts.isPropertyDeclaration(m) &&
                m.initializer &&
                !(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static) &&
                !data(value(m.initializer))
        )
    )
        return;
    const at = statements[0].getStart();
    if (!first.elseStatement) {
        if (!index || !throwsOnly(first.thenStatement)) return;
        edits.push([at, at, first.getText() + '\n'], [first.getStart(), first.end, '']);
        return;
    }
    if (throwsOnly(first.thenStatement) && ts.isBlock(first.elseStatement)) {
        const guard = 'if (' + first.expression.getText() + ') ' + first.thenStatement.getText() + '\n';
        if (index) edits.push([at, at, guard]);
        edits.push([first.getStart(), first.elseStatement.getStart(), index ? '' : guard]);
        return;
    }
    // Do not combine overload tests: each success block depends on the
    // narrowing performed by the test immediately enclosing it. Delay a
    // common prefix only when neither branch can read it or expose this.
    if (index && ts.isBlock(first.thenStatement) && first.thenStatement.statements.length === 1) {
        const inner = first.thenStatement.statements[0];
        const prefix = statements.slice(0, index);
        if (
            ts.isIfStatement(inner) &&
            inner.elseStatement &&
            throwsOnly(inner.thenStatement) &&
            invalid(inner.expression, parameter) &&
            prefix.every(
                (s) => ts.isExpressionStatement(s) && ts.isBinaryExpression(s.expression) && simple(s.expression.right, () => false)
            )
        ) {
            let independent = true;
            walk(first, (n) => {
                if (ts.isReturnStatement(n)) independent = false;
                if (n.kind !== K.ThisKeyword) return;
                const access = n.parent;
                if (
                    !ts.isPropertyAccessExpression(access) ||
                    (ts.isCallExpression(access.parent) && access.parent.expression === access) ||
                    !ownField(checker, ctor, access.name) ||
                    initialized.has(checker.getSymbolAtLocation(access.name))
                )
                    independent = false;
            });
            if (independent) {
                edits.push(
                    [prefix[0].getStart(), prefix.at(-1).end, ''],
                    [first.end, first.end, '\n' + prefix.map((s) => s.getText()).join('\n')]
                );
            }
            return;
        }
    }
    const branches = [];
    let next = first;
    while (ts.isIfStatement(next) && next.elseStatement && ts.isBlock(next.thenStatement)) {
        const condition = invalid(next.expression, parameter);
        if (!condition) return;
        branches.push({ condition, body: next.thenStatement });
        next = next.elseStatement;
    }
    if (!branches.length || !throwsOnly(next)) return;
    const failure = ts.isBlock(next) ? next.getText() : '{ ' + next.getText() + ' }';
    if (branches.length === 1) {
        const [{ condition, body }] = branches;
        const scoped = body.statements.some((s) => ts.isVariableStatement(s) || ts.isDeclarationStatement(s));
        const opening = 'if (' + condition + ') ' + failure + '\n';
        if (index) edits.push([at, at, opening]);
        edits.push(
            [first.getStart(), body.getStart() + (scoped ? 0 : 1), index ? '' : opening],
            [body.end - (scoped ? 0 : 1), first.end, '']
        );
        return;
    }
    // Probe overloads in the original order, once each. Keeping the
    // successful paths exhaustive also preserves strict field initialization.
    let text = failure;
    for (const { condition, body } of branches.reverse()) {
        text = 'if (' + condition + ') ' + text + ' else ' + body.getText();
        if (branches[branches.length - 1].body !== body) text = '{\n' + text + '\n}';
    }
    edits.push([first.getStart(), first.end, text]);
}

export function constructorGuards(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('constructor') || !file.text.includes('throw')) continue;
        const edits = [];
        walk(file, (n) => {
            if (!ts.isConstructorDeclaration(n) || !n.body || !n.parameters.length || !n.body.statements.length) return;
            if (edits.some(([start, end]) => n.getStart() >= start && n.end <= end)) return;
            earlyGuard(n, checker, edits, program);
        });
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}

// A successful branch can leave a standalone scope after its guard is
// inverted. Check after defaults have been removed and locals relocated.
// Even a read before the block could now refer to an uninitialized local.
function canLift(ctor, block) {
    const names = new Set();
    for (const stmt of block.statements) {
        if (ts.isDeclarationStatement(stmt)) return false;
        if (!ts.isVariableStatement(stmt)) continue;
        if (stmt.declarationList.flags & ts.NodeFlags.Using) return false;
        for (const d of stmt.declarationList.declarations) {
            if (!ts.isIdentifier(d.name)) return false;
            names.add(d.name.text);
        }
    }
    if (!names.size) return true;
    function conflict(n) {
        if (n === block) return false;
        if (ts.isIdentifier(n) && (n.text === 'eval' || names.has(n.text))) return true;
        return ts.forEachChild(n, conflict);
    }
    return !conflict(ctor);
}

export function constructorBlocks(program, files) {
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('constructor') || file.fileName.includes('/host/')) continue;
        const edits = [];
        walk(file, (ctor) => {
            if (!ts.isConstructorDeclaration(ctor) || !ctor.body) return;
            for (const block of ctor.body.statements) {
                if (!ts.isBlock(block) || !canLift(ctor, block)) continue;
                edits.push([block.getStart(), block.getStart() + 1, '\n'], [block.end - 1, block.end, '\n']);
            }
        });
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
