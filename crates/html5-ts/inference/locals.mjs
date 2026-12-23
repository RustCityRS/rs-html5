import { ts, K, identifier, applyEdits } from './compiler.mjs';

const isVar = (list) => !(list.flags & ts.NodeFlags.BlockScoped);

function writes(node) {
    const p = node.parent;
    return (
        (ts.isBinaryExpression(p) &&
            p.left === node &&
            p.operatorToken.kind >= K.FirstAssignment &&
            p.operatorToken.kind <= K.LastAssignment) ||
        ((ts.isPrefixUnaryExpression(p) || ts.isPostfixUnaryExpression(p)) && [K.PlusPlusToken, K.MinusMinusToken].includes(p.operator)) ||
        ((ts.isForOfStatement(p) || ts.isForInStatement(p)) && p.initializer === node)
    );
}

function assigns(node, key) {
    if (!node) return false;
    if (ts.isVariableStatement(node)) return assigns(node.declarationList, key);
    if (ts.isVariableDeclarationList(node)) return node.declarations.some((d) => d.name.text === key && d.initializer);
    if (ts.isExpressionStatement(node)) return assigns(node.expression, key);
    if (ts.isBlock(node)) return node.statements.some((stmt) => assigns(stmt, key));
    if (ts.isIfStatement(node)) return assigns(node.thenStatement, key) && assigns(node.elseStatement, key);
    return ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken && ts.isIdentifier(node.left) && node.left.text === key;
}

function assignedBefore(ref, body) {
    for (let node = ref; node !== body && !ts.isFunctionLike(node); node = node.parent) {
        const parent = node.parent;
        if (ts.isBlock(parent)) {
            for (const stmt of parent.statements) {
                if (stmt === node) break;
                if (assigns(stmt, ref.text)) return true;
            }
        }
        if (ts.isForStatement(parent) && node !== parent.initializer && assigns(parent.initializer, ref.text)) return true;
        if ((ts.isForInStatement(parent) || ts.isForOfStatement(parent)) && node === parent.statement) {
            const decl = parent.initializer;
            if (ts.isVariableDeclarationList(decl) && decl.declarations[0].name.text === ref.text) return true;
        }
    }
    return false;
}

// A var declaration in a conditional may be skipped. Preserve the initial
// undefined when a read escapes that branch without a dominating assignment.
function escapes(decl, body, refs) {
    const statement = decl.parent.parent;
    if (!ts.isVariableStatement(statement) || statement.parent === body) return false;
    let region = statement;
    while (region.parent !== body && ts.isBlock(region.parent)) region = region.parent;
    return refs.some((ref) => {
        if (ref.end <= region.end) return false;
        if (!writes(ref)) return !assignedBefore(ref, body);
        const parent = ref.parent;
        return (
            ts.isBinaryExpression(parent) &&
            parent.operatorToken.kind === K.EqualsToken &&
            ts.isIdentifier(parent.right) &&
            parent.right.text === 'undefined'
        );
    });
}

// Drop only the declaration tokens. Initializers remain assignments at
// their original positions, preserving evaluation order, closures and
// nested edits. A bare redeclaration does not reset an existing binding.
function assignments(list, edits) {
    const parent = list.parent;
    const iteration = ts.isForInStatement(parent) || ts.isForOfStatement(parent);
    if (ts.isVariableStatement(parent) && list.declarations.every((decl) => !decl.initializer) && !parent.getText().includes('/')) {
        const statements = ts.isBlock(parent.parent) && parent.parent.statements;
        const index = statements && statements.indexOf(parent);
        const next = statements && statements[index + 1];
        const previous = statements && statements[index - 1];
        // Do not turn a following string literal into a directive or leave
        // a conditional/label without its required statement. Preserve
        // separation when the previous statement relied on ASI.
        const keep =
            !statements ||
            (next &&
                ((previous && previous.getLastToken()?.kind !== K.SemicolonToken) ||
                    (ts.isExpressionStatement(next) && ts.isStringLiteral(next.expression))));
        edits.push([parent.getStart(), parent.end, keep ? ';' : '']);
        return;
    }
    const keyword = list.getFirstToken();
    const parts = list
        .getChildren()
        .find((n) => n.kind === K.SyntaxList)
        .getChildren();
    const remove = (token) => edits.push([token.getStart(), token.end, '']);
    const first = list.declarations[0].getStart();
    const gap = list.getSourceFile().text.slice(keyword.end, first);
    edits.push([keyword.getStart(), gap.trim() ? keyword.end : first, '']);
    let written = false;
    for (const [index, decl] of list.declarations.entries()) {
        const keep = iteration || !!decl.initializer;
        if (index && (!written || !keep)) remove(parts[2 * index - 1]);
        if (keep) written = true;
        else remove(decl.name);
    }
}

// var shares a binding with parameters and earlier declarations in the
// function. Model that once before the type graph is built. In particular,
// repeated for-loop counters must not become per-iteration lexical bindings.
function functionBindings(frame, references, edits, shadowsUndefined) {
    const shared = new Set();
    const initial = new Set();
    const records = new Map();
    for (const list of frame.lists) {
        for (const decl of list.declarations) {
            const key = decl.name.text;
            if (frame.names.has(key)) return new Set();
            // Keep the first dictionary initializer attached to the binding
            // so indexed object writes are distinguished from array writes.
            if (
                frame.counts.get(key) > 1 &&
                !shared.has(key) &&
                !frame.params.has(key) &&
                list.declarations.length === 1 &&
                decl.initializer &&
                ts.isObjectLiteralExpression(decl.initializer) &&
                !decl.initializer.properties.length
            ) {
                records.set(key, list);
            }
            if (frame.params.has(key) || frame.counts.get(key) > 1) shared.add(key);
            if (escapes(decl, frame.body, references(key))) {
                shared.add(key);
                initial.add(key);
            }
        }
    }
    const converted = new Set();
    // A comma-separated declaration is one list, including in a for
    // initializer. Convert it as a unit if any binding needs hoisting.
    for (const list of frame.lists) {
        if (!list.declarations.some((d) => shared.has(d.name.text))) continue;
        for (const decl of list.declarations) shared.add(decl.name.text);
        if (records.get(list.declarations[0].name.text) !== list) assignments(list, edits);
        converted.add(list);
    }
    const bindings = [...shared].filter((name) => !frame.params.has(name) && !records.has(name));
    if (bindings.length) {
        let pos = frame.body.getStart() + 1;
        for (const stmt of frame.body.statements) {
            if (!ts.isExpressionStatement(stmt) || !ts.isStringLiteral(stmt.expression)) break;
            pos = stmt.end;
        }
        const lines = bindings.map((name) => 'let ' + name + (initial.has(name) && !shadowsUndefined ? ' = undefined' : '') + ';');
        edits.push([pos, pos, '\n' + lines.join('\n') + '\n']);
    }
    return converted;
}

export function lexical(unit) {
    const edits = [];
    const frames = [];
    const refs = new Map();
    let shadowsUndefined = false;
    function scan(node, frame) {
        if (ts.isClassStaticBlockDeclaration(node)) frame = undefined;
        if (ts.isIdentifier(node) && node.text === 'undefined' && node.parent.name === node) shadowsUndefined = true;
        if (frame && ts.isFunctionDeclaration(node) && node.name) frame.names.add(node.name.text);
        if (ts.isFunctionLike(node) && node.body && ts.isBlock(node.body)) {
            frame = { body: node.body, params: new Set(), lists: [], counts: new Map(), names: new Set() };
            for (const param of node.parameters) {
                if (ts.isIdentifier(param.name) && !param.initializer && !param.dotDotDotToken) frame.params.add(param.name.text);
                else frame.unsafe = true;
            }
            frames.push(frame);
        }
        if (frame && ts.isVariableDeclarationList(node) && isVar(node)) {
            frame.lists.push(node);
            for (const decl of node.declarations) {
                const name = decl.name.text;
                if (!ts.isIdentifier(decl.name) || decl.type || ['arguments', 'eval', 'let'].includes(name)) frame.unsafe = true;
                frame.counts.set(name, (frame.counts.get(name) ?? 0) + 1);
            }
        }
        if (ts.isIdentifier(node) && identifier(node)) {
            if (!refs.has(node.text)) refs.set(node.text, []);
            refs.get(node.text).push(node);
        }
        if (ts.isWithStatement(node) || (ts.isCallExpression(node) && node.expression.getText() === 'eval')) {
            throw dynamicScope;
        }
        ts.forEachChild(node, (child) => scan(child, frame));
    }
    const dynamicScope = Symbol();
    try {
        scan(unit);
    } catch (e) {
        if (e === dynamicScope) return unit.text;
        throw e;
    }
    for (const frame of frames) {
        if (frame.unsafe || !frame.lists.length) continue;
        const begin = frame.body.getStart() + 1;
        const localRefs = new Map();
        function references(name) {
            if (!localRefs.has(name)) {
                localRefs.set(
                    name,
                    (refs.get(name) ?? []).filter((n) => n.pos >= begin && n.end < frame.body.end)
                );
            }
            return localRefs.get(name);
        }
        const converted = functionBindings(frame, references, edits, shadowsUndefined);
        for (const list of frame.lists) {
            if (converted.has(list)) continue;
            const parent = list.parent;
            const isStatement = ts.isVariableStatement(parent);
            const direct = isStatement && parent.parent === frame.body;
            const local =
                direct &&
                list.declarations.every((d) => {
                    const name = d.name.text;
                    if (frame.params.has(name) || frame.names.has(name) || frame.counts.get(name) > 1) return false;
                    if (
                        frame.names.size &&
                        references(name).some((ref) => {
                            for (let p = ref.parent; p && p !== frame.body; p = p.parent) {
                                if (ts.isFunctionDeclaration(p)) return true;
                            }
                            return false;
                        })
                    )
                        return false;
                    return !references(name).some(
                        (ref) =>
                            ref.end <= d.end &&
                            (!d.initializer || !ts.isFunctionExpression(d.initializer) || ref.pos < d.initializer.getStart())
                    );
                });
            if (local) {
                const constant = list.declarations.every((d) => d.initializer && !references(d.name.text).some(writes));
                edits.push([list.getStart(), list.getFirstToken().end, constant ? 'const' : 'let']);
            }
        }
    }
    return applyEdits(unit.text, edits);
}
