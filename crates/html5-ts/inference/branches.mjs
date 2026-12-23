import { ts, walk, applyEdits } from './compiler.mjs';

// Without braces, an unmatched inner if can capture an outer else.
function canUnwrap(node) {
    for (let current = node; current.parent; current = current.parent) {
        const outer = current.parent;
        if (ts.isIfStatement(outer)) {
            if (outer.thenStatement === current && outer.elseStatement) return false;
        } else if (!ts.isIterationStatement(outer, false) && !ts.isLabeledStatement(outer) && !ts.isWithStatement(outer)) {
            return true;
        }
    }
    return true;
}

function terminal(statement) {
    if (!statement) return false;
    if (ts.isBlock(statement)) return terminal(statement.statements.at(-1));
    if (ts.isIfStatement(statement)) return terminal(statement.thenStatement) && terminal(statement.elseStatement);
    return ts.isReturnStatement(statement) || ts.isThrowStatement(statement) || ts.isContinueStatement(statement);
}

function testValue(node) {
    return ts.isLiteralExpression(node) ||
        ts.isIdentifier(node) ||
        ts.isPropertyAccessExpression(node) ||
        ts.isCallExpression(node) ||
        ts.isElementAccessExpression(node) ||
        ts.isPrefixUnaryExpression(node)
        ? node.getText()
        : '(' + node.getText() + ')';
}

// Only exit-delimited dispatches are equivalent to an if chain. A switch
// evaluates its selector once, groups adjacent labels, and tests all case
// expressions before taking the default, even when default appears first.
function dispatch(node, fresh) {
    const clauses = node.caseBlock.clauses;
    if (!clauses.length || !ts.isBlock(node.parent) || /\/\*|\/\//.test(node.getText())) return;
    const owner = node.parent;
    const final = owner.statements.at(-1) === node && ts.isFunctionLike(owner.parent);
    const direct =
        ts.isIdentifier(node.expression) &&
        clauses.every((c) => ts.isDefaultClause(c) || ts.isLiteralExpression(c.expression)) &&
        ts.findAncestor(node, ts.isFunctionLike)?.parameters.some((p) => p.name.getText() === node.expression.text);
    const key = direct ? node.expression.text : fresh();
    const parts = [];
    let labels = [],
        isDefault = false,
        otherwise;
    for (const clause of clauses) {
        if (ts.isDefaultClause(clause)) isDefault = true;
        else labels.push(key + ' === ' + testValue(clause.expression));
        if (!clause.statements.length && clause !== clauses.at(-1)) continue;
        const body = [...clause.statements];
        const last = body.at(-1);
        if (last && ts.isBreakStatement(last) && !last.label) body.pop();
        else if (clause !== clauses.at(-1) && !terminal(last)) return;
        if (final && last && ts.isReturnStatement(last) && !last.expression) body.pop();
        for (const statement of body) {
            if (
                ts.isFunctionDeclaration(statement) ||
                ts.isClassDeclaration(statement) ||
                (ts.isVariableStatement(statement) && statement.declarationList.flags & ts.NodeFlags.BlockScoped)
            )
                return;
            let unsafe = false;
            walk(statement, (inner) => {
                if (
                    ts.isSwitchStatement(inner) ||
                    (ts.isBreakStatement(inner) &&
                        !inner.label &&
                        ts.findAncestor(inner, (x) => ts.isIterationStatement(x, false) || ts.isSwitchStatement(x)) === node)
                )
                    unsafe = true;
            });
            if (unsafe) return;
        }
        const code = body.map((s) => s.getText()).join('\n');
        if (isDefault) otherwise = code;
        if (labels.length) parts.push('if (' + labels.join(' || ') + ') {\n' + code + '\n}');
        isDefault = false;
        labels = [];
    }
    if (!parts.length) return;
    if (otherwise) parts.push('{\n' + otherwise + '\n}');
    return (direct ? '' : 'const ' + key + ' = ' + node.expression.getText() + ';\n') + parts.join(' else ');
}

export function branches(file, source) {
    if (!/\belse\b|\bswitch\s*\(/.test(source)) return source;
    const parse = (text) => ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    let unit = parse(source);
    let edits = [];
    if (source.includes('switch')) {
        let count = 0;
        const fresh = () => {
            let key;
            do {
                key = 'selector' + (++count === 1 ? '' : count);
            } while (source.includes(key));
            return key;
        };
        walk(unit, (node) => {
            if (ts.isSwitchStatement(node)) {
                const chain = dispatch(node, fresh);
                if (chain) edits.push([node.getStart(), node.end, chain]);
            }
        });
        if (edits.length) {
            source = applyEdits(source, edits);
            unit = parse(source);
            edits = [];
        }
    }
    walk(unit, (node) => {
        if (!ts.isIfStatement(node)) return;
        const block = node.elseStatement;
        if (!block || !ts.isBlock(block) || block.statements.length !== 1 || !ts.isIfStatement(block.statements[0]) || !canUnwrap(node))
            return;
        const opening = block.getStart();
        edits.push([opening, opening + 1, ' '], [block.end - 1, block.end, ' ']);
    });
    return edits.length ? applyEdits(source, edits) : source;
}
