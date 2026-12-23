import { resolve } from 'node:path';
import { applyEdits, identifier, K, ts, walk } from './compiler.mjs';

// Follow parentheses and type-only assertions without losing the expression's
// role, e.g. (handler as Callback)(x) vs new (handler as Constructor)(x).
function outer(node) {
    while (
        ts.isParenthesizedExpression(node.parent) ||
        ts.isNonNullExpression(node.parent) ||
        ((ts.isAsExpression(node.parent) || ts.isTypeAssertionExpression(node.parent) || ts.isSatisfiesExpression(node.parent)) &&
            node.parent.expression === node)
    ) {
        node = node.parent;
    }
    return node;
}

function key(node) {
    if (ts.isPropertyAccessExpression(node)) return node.name.text;
    if (ts.isElementAccessExpression(node) && ts.isStringLiteralLike(node.argumentExpression)) return node.argumentExpression.text;
}

function invoked(expr) {
    return ts.isCallExpression(expr.parent) && expr.parent.expression === expr;
}

// Property names can recur on many structurally typed objects. Require an
// actual call in this script and reject the entire name on an escaping read,
// construction, prototype access, or reflection, even in a different module.
function methodUses(node, called, escaped) {
    const name = key(node);
    if (!name) return;
    const value = outer(node);
    const parent = value.parent;
    if (invoked(value)) {
        called.add(name);
        return;
    }
    if (ts.isBinaryExpression(parent)) {
        if (parent.operatorToken.kind === K.EqualsToken && (parent.left === value || key(parent.left) === name)) return;
        if (
            [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken, K.EqualsEqualsToken, K.ExclamationEqualsToken].includes(
                parent.operatorToken.kind
            )
        )
            return;
    }
    if (ts.isTypeOfExpression(parent) || (ts.isIfStatement(parent) && parent.expression === value)) return;
    escaped.add(name);
}

function bindingInfo(file, checker, called, escaped) {
    const lists = [];
    const functions = [];
    const declarations = new Map();
    const names = new Set();
    const indexed = new Set();
    let dynamic = false;
    walk(file, (node) => {
        if (ts.isWithStatement(node) || (ts.isIdentifier(node) && node.text === 'eval' && identifier(node))) dynamic = true;
        if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) methodUses(node, called, escaped);
        if (ts.isBindingElement(node) && ts.isObjectBindingPattern(node.parent)) escaped.add((node.propertyName ?? node.name).text);
        if (ts.isElementAccessExpression(node) && !key(node) && ts.isIdentifier(node.expression)) {
            const symbol = checker.resolveName(node.expression.text, node.expression, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
            if (symbol) indexed.add(symbol);
        }
        if (ts.isFunctionExpression(node)) functions.push(node);
        if (!ts.isVariableDeclarationList(node)) return;
        const variable = !(node.flags & ts.NodeFlags.BlockScoped);
        if (variable) lists.push(node);
        for (const decl of node.declarations) {
            if (!ts.isIdentifier(decl.name) || (!variable && !(decl.initializer && ts.isFunctionExpression(decl.initializer)))) continue;
            const symbol = checker.getSymbolAtLocation(decl.name);
            if (symbol?.declarations?.length !== 1 || symbol.valueDeclaration !== decl) continue;
            declarations.set(symbol, { decl, refs: [] });
            names.add(decl.name.text);
        }
    });
    if (dynamic) return;
    if (names.size || indexed.size) {
        walk(file, (node) => {
            if (
                indexed.size &&
                ts.isPropertyAccessExpression(node) &&
                ts.isIdentifier(node.expression) &&
                indexed.has(checker.resolveName(node.expression.text, node.expression, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true))
            ) {
                escaped.add(node.name.text);
            }
            if (!identifier(node) || !names.has(node.text)) return;
            const symbol = checker.resolveName(node.text, node, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
            declarations.get(symbol)?.refs.push(node);
        });
    }
    return { lists, functions, declarations };
}

function unwrapped(node) {
    while (node && (ts.isParenthesizedExpression(node) || ts.isAsExpression(node))) node = node.expression;
    return node;
}

// A local callback may refer to helpers initialized later. Only permit the
// forward reference across a run of inert declarations. A call, property
// read, or write to an unknown object can already invoke the callback.
function initialization(body) {
    const since = new Map();
    const objects = new Set();
    const locals = new Set();
    let barrier = body.pos;
    function literal(member) {
        if (!member.name || !ts.isIdentifier(member.name) || member.name.text === '__proto__') return false;
        return (
            ts.isMethodDeclaration(member) ||
            (ts.isPropertyAssignment(member) && inert(member.initializer)) ||
            (ts.isShorthandPropertyAssignment(member) && locals.has(member.name.text))
        );
    }
    function inert(node) {
        const n = unwrapped(node);
        return (
            !n ||
            ts.isFunctionExpression(n) ||
            ts.isArrowFunction(n) ||
            ts.isLiteralExpression(n) ||
            (ts.isObjectLiteralExpression(n) && n.properties.every(literal)) ||
            (ts.isArrayLiteralExpression(n) && !n.elements.length) ||
            (ts.isIdentifier(n) && (n.text === 'undefined' || locals.has(n.text))) ||
            [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(n.kind) ||
            (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken && ts.isNumericLiteral(n.operand))
        );
    }
    for (const statement of body.statements) {
        if (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) continue;
        if (ts.isVariableStatement(statement)) {
            const decls = statement.declarationList.declarations;
            if (decls.every((d) => ts.isIdentifier(d.name) && inert(d.initializer))) {
                since.set(statement, barrier);
                for (const d of decls) {
                    locals.add(d.name.text);
                    const value = unwrapped(d.initializer);
                    if (value && ts.isObjectLiteralExpression(value)) objects.add(d.name.text);
                }
                continue;
            }
        } else if (ts.isExpressionStatement(statement) && ts.isBinaryExpression(statement.expression)) {
            const { left, right, operatorToken } = statement.expression;
            if (
                operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(left) &&
                ts.isIdentifier(left.expression) &&
                objects.has(left.expression.text) &&
                left.name.text !== '__proto__' &&
                inert(right)
            )
                continue;
        }
        barrier = statement.end;
        objects.clear();
    }
    return since;
}

function visible(ref, scope, owner, start, windows, statement) {
    let closure;
    for (let p = ref.parent; p !== scope; p = p.parent) {
        if (!p || ts.isClassLike(p)) return false;
        if (!ts.isFunctionLike(p) || !p.body) continue;
        if (
            scope !== owner ||
            !(
                ts.isArrowFunction(p) ||
                ts.isFunctionExpression(p) ||
                (ts.isMethodDeclaration(p) && ts.isObjectLiteralExpression(p.parent) && ts.isIdentifier(p.name))
            )
        )
            return false;
        closure = p;
    }
    if (ref.pos >= start) return true;
    if (!closure) return false;
    if (!windows.has(scope)) windows.set(scope, initialization(scope));
    const barrier = windows.get(scope).get(statement);
    return barrier !== undefined && closure.pos >= barrier;
}

function privateScope(node) {
    const fn = ts.findAncestor(node, ts.isFunctionLike);
    if (fn) return fn.body;
    // Earlier passes can lift IIFE locals into module scope. Leave classic
    // script globals and exported bindings with their original semantics.
    const file = node.getSourceFile();
    if (!ts.isExternalModule(file)) return;
    const statement = ts.findAncestor(node, ts.isVariableStatement);
    if (statement?.modifiers?.some((m) => m.kind === K.ExportKeyword) || file.statements.some(ts.isExportDeclaration)) return;
    return file;
}

function lexical(list, info, windows, edits) {
    const parent = list.parent;
    const each = ts.isForInOrOfStatement(parent);
    const scope = ts.isVariableStatement(parent) ? parent.parent : parent;
    if (!(ts.isBlock(scope) || ts.isSourceFile(scope) || ts.isForStatement(scope) || each)) return;
    const owner = privateScope(list);
    if (!owner) return;
    let constant = true;
    for (const decl of list.declarations) {
        const refs = info.get(decl);
        if (!refs || ['arguments', 'eval', 'let'].includes(decl.name.text)) return;
        if (ts.isBlock(scope) && ts.isCatchClause(scope.parent) && scope.parent.variableDeclaration?.name.getText() === decl.name.text)
            return;
        // A bare var inside a loop retains its last value on the next pass.
        if (!each && !decl.initializer) {
            if (refs.some((ref) => ref.pos < decl.end)) return;
            for (let p = scope; p !== owner; p = p.parent) if (ts.isIterationStatement(p, false)) return;
            constant = false;
        }
        for (const ref of refs) {
            // Lexical loop counters allocate per iteration. A closure must
            // continue to see the single function-scoped binding instead.
            if (!visible(ref, scope, owner, each ? parent.expression.end : decl.end, windows, parent)) return;
            if (ts.isAssignmentTarget(outer(ref))) constant = false;
        }
    }
    edits.push([list.getStart(), list.getFirstToken().end, constant ? 'const' : 'let']);
    return true;
}

// A captured loop counter and a variable read outside a branch both need a
// single binding for the entire activation. Preserve the inferred signature
// when splitting a declaration from its initializer, especially for callbacks
// that reference each other before either is called.
function hoistedType(decl, scope, checker, refs, edits) {
    // A cast on the assignment target hides the write from definite
    // assignment analysis. Use its verified union on the binding instead.
    if (decl.type && !decl.initializer && refs && ts.isFunctionTypeNode(decl.type)) {
        const writes = refs.filter((ref) => ts.isAssignmentTarget(outer(ref)));
        if (writes.length === 1) {
            const target = outer(writes[0]);
            const cast = ts.skipParentheses(target);
            const write = target.parent;
            if (
                ts.isAsExpression(cast) &&
                ts.isUnionTypeNode(cast.type) &&
                ts.isBinaryExpression(write) &&
                write.operatorToken.kind === K.EqualsToken &&
                write.left === target
            ) {
                const type = checker.getTypeFromTypeNode(cast.type);
                if (
                    checker.isTypeAssignableTo(checker.getTypeFromTypeNode(decl.type), type) &&
                    checker.isTypeAssignableTo(checker.getTypeAtLocation(write.right), type)
                ) {
                    edits.push([target.getStart(), target.end, decl.name.text]);
                    return cast.type.getText();
                }
            }
        }
    }
    if (decl.type) return decl.type.getText();
    const type = checker.getTypeAtLocation(decl.name);
    if (type.flags & ts.TypeFlags.Any) return;
    const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseStructuralFallback;
    const text = checker.typeToString(type, scope, flags);
    if (/\bany\b|\bimport\(/.test(text)) return;
    // The API inferred for a factory can be private to another module.
    // Refer to the imported factory's return type, even inside a union.
    return text.replace(/\b([\w$]+)Api\b/g, (name, factory) => {
        const symbol = checker.resolveName(factory, scope, ts.SymbolFlags.Alias, true);
        if (!symbol || checker.resolveName(name, scope, ts.SymbolFlags.Type, true)) return name;
        const signatures = checker.getTypeOfSymbolAtLocation(symbol, scope).getCallSignatures();
        if (signatures.length !== 1 || signatures[0].getReturnType().symbol?.name !== name) return name;
        return 'ReturnType<typeof ' + factory + '>';
    });
}

function hoist(list, checker, groups, refs, edits) {
    const scope = privateScope(list);
    if (!scope || list.declarations.some((decl) => !ts.isIdentifier(decl.name))) return;
    let bindings = groups.get(scope);
    if (!bindings) groups.set(scope, (bindings = new Map()));
    const parent = list.parent;
    const each = ts.isForInOrOfStatement(parent);
    const active = [];
    for (const decl of list.declarations) {
        const name = decl.name.text;
        const symbol = checker.getSymbolAtLocation(decl.name);
        const shared = symbol?.declarations?.some((d) => ts.isParameter(d) || ts.isFunctionDeclaration(d));
        if (!shared && !bindings.has(name)) bindings.set(name, hoistedType(decl, scope, checker, refs.get(decl), edits));
        if (each || decl.initializer) active.push(decl);
    }
    if (!active.length) {
        const statement = ts.isVariableStatement(parent) && (ts.isBlock(parent.parent) || ts.isSourceFile(parent.parent));
        edits.push([list.getStart(), statement ? parent.end : list.end, '']);
        return;
    }
    // Retain the initializer nodes so edits to nested functions still apply.
    let start = list.getStart();
    for (const [index, decl] of active.entries()) {
        edits.push([start, decl.getStart(), index ? ', ' : '']);
        if (decl.type) edits.push([decl.name.end, decl.type.end, '']);
        start = decl.end;
    }
    if (start < list.end) edits.push([start, list.end, '']);
}

function declarationsAtEntry(scope, bindings, edits) {
    if (!bindings.size) return;
    let pos = ts.isSourceFile(scope) ? 0 : scope.getStart() + 1;
    for (const statement of scope.statements) {
        if (
            !ts.isPrologueDirective(statement) &&
            !ts.isImportDeclaration(statement) &&
            !ts.isInterfaceDeclaration(statement) &&
            !ts.isTypeAliasDeclaration(statement)
        )
            break;
        pos = statement.end;
    }
    const lines = [...bindings].map(([name, type]) => 'let ' + name + (type ? ': ' + type : '') + ';');
    edits.push([pos, pos, '\n' + lines.join('\n') + '\n']);
}

// Nested traditional functions own their receiver and arguments. Arrows
// nested inside the candidate retain the candidate's lexical bindings.
function lexicalReceiver(fn) {
    function unsafe(node) {
        if (ts.isFunctionLike(node) && !ts.isArrowFunction(node)) return false;
        if (node.kind === K.ThisKeyword || node.kind === K.SuperKeyword || ts.isMetaProperty(node)) return true;
        if (ts.isIdentifier(node) && ['arguments', 'this'].includes(node.text)) return true;
        return ts.forEachChild(node, unsafe);
    }
    return !ts.forEachChild(fn, unsafe);
}

function ordinaryFunction(fn) {
    return !fn.name && !fn.modifiers?.length && !fn.asteriskToken && !fn.typeParameters;
}

function assignment(node, methods) {
    const p = node.parent;
    return (
        ts.isBinaryExpression(p) &&
        p.operatorToken.kind === K.EqualsToken &&
        p.right === node &&
        ts.isExpressionStatement(p.parent) &&
        methods.has(key(p.left))
    );
}

function arrowSite(fn, info, methods) {
    const value = outer(fn);
    if (invoked(value)) return true;
    if (value !== fn) return false;
    if (assignment(fn, methods)) return true;
    const decl = fn.parent;
    if (!ts.isVariableDeclaration(decl) || !privateScope(decl)) return false;
    const refs = info.get(decl);
    return refs?.length && refs.every((ref) => ts.isTypeQueryNode(ref.parent) || invoked(outer(ref)) || assignment(outer(ref), methods));
}

function modernFunction(fn, info, methods, edits) {
    if (!ordinaryFunction(fn)) return;
    const parent = fn.parent;
    const token = fn.getFirstToken();
    if (ts.isPropertyAssignment(parent) && ts.isIdentifier(parent.name) && methods.has(parent.name.text)) {
        if (parent.name.text === '__proto__' || !/^\s*:\s*$/.test(fn.getSourceFile().text.slice(parent.name.end, token.getStart()))) return;
        edits.push([parent.name.end, token.end, '']);
        return;
    }
    if (!arrowSite(fn, info, methods) || !lexicalReceiver(fn)) return;
    const close = fn.type ?? fn.getChildren().find((child) => child.kind === K.CloseParenToken);
    if (!close) return;
    const wrap = invoked(outer(fn)) && !ts.isParenthesizedExpression(fn.parent);
    edits.push([token.getStart(), token.end, wrap ? '(' : ''], [close.end, close.end, ' =>']);
    if (wrap) edits.push([fn.end, fn.end, ')']);
    const [stmt, extra] = fn.body.statements;
    if (extra || !stmt || !ts.isReturnStatement(stmt) || !stmt.expression) return;
    const text = fn.getSourceFile().text;
    const start = fn.body.getStart();
    const expr = stmt.expression;
    if (!/^\{\s*return\s*$/.test(text.slice(start, expr.getStart())) || !/^\s*;?\s*\}$/.test(text.slice(expr.end, fn.end))) return;
    edits.push([start, expr.getStart(), '('], [expr.end, fn.end, ')']);
}

export function modernSyntax(sources) {
    const options = {
        strict: true,
        types: [],
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        lib: ['lib.esnext.d.ts', 'lib.dom.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const files = new Map([...sources].map(([path, text]) => [resolve(path), text]));
    const { readFile, fileExists } = host;
    host.readFile = (path) => files.get(resolve(path)) ?? (path.endsWith('.d.ts') ? readFile(path) : undefined);
    host.fileExists = (path) => files.has(resolve(path)) || (path.endsWith('.d.ts') && fileExists(path));
    host.directoryExists = () => true;
    const program = ts.createProgram([...sources.keys()], options, host);
    const checker = program.getTypeChecker();
    const called = new Set();
    const escaped = new Set(['prototype', 'constructor', '__proto__']);
    const modules = new Map();
    for (const path of sources.keys()) {
        const file = program.getSourceFile(path);
        const analysis = bindingInfo(file, checker, called, escaped);
        if (analysis) modules.set(path, analysis);
    }
    for (const name of escaped) called.delete(name);
    for (const [path, { lists, functions, declarations }] of modules) {
        const edits = [];
        const refs = new Map([...declarations.values()].map(({ decl, refs }) => [decl, refs]));
        const windows = new Map();
        const groups = new Map();
        for (const list of lists) if (!lexical(list, refs, windows, edits)) hoist(list, checker, groups, refs, edits);
        for (const [scope, bindings] of groups) declarationsAtEntry(scope, bindings, edits);
        for (const fn of functions) modernFunction(fn, refs, called, edits);
        if (edits.length) sources.set(path, applyEdits(sources.get(path), edits));
    }
}
