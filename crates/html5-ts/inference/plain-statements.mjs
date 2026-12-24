import { K, ts, walk } from './compiler.mjs';

// These rewrites only apply inside a statement list. A loop initializer
// or an unbraced branch cannot be split into two independent statements.
export function plainStatements(program, files) {
    const groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        const edits = [];
        walk(file, (n) => {
            if (edits.length && n.pos < edits.at(-1)[1]) return;
            if (!ts.isVariableStatement(n) && !ts.isExpressionStatement(n)) return;
            if (!ts.isBlock(n.parent) && !ts.isSourceFile(n.parent) && !ts.isCaseOrDefaultClause(n.parent)) return;
            if (ts.isVariableStatement(n)) {
                const list = n.declarationList;
                if (
                    n.modifiers ||
                    list.declarations.length < 2 ||
                    list.flags & ts.NodeFlags.Using ||
                    !(list.flags & ts.NodeFlags.BlockScoped)
                )
                    return;
                const keyword = list.flags & ts.NodeFlags.Const ? 'const' : 'let';
                for (const d of list.declarations.slice(1)) {
                    // The next declaration begins immediately after the comma.
                    if (file.text[d.pos - 1] === ',') edits.push([d.pos - 1, d.pos, ';\n' + keyword + ' ']);
                }
                return;
            }
            const value = ts.skipParentheses(n.expression);
            if (!ts.isBinaryExpression(value) || value.operatorToken.kind !== K.CommaToken || /\/[*\/]/.test(n.getText())) return;
            const statements = [];
            function flatten(expr) {
                const part = ts.skipParentheses(expr);
                if (ts.isBinaryExpression(part) && part.operatorToken.kind === K.CommaToken) {
                    flatten(part.left);
                    flatten(part.right);
                } else statements.push(part);
            }
            flatten(value);
            // Never turn a string operand into a directive. Keep expressions
            // such as destructuring assignments parenthesized for parsing.
            if (!statements.every((s) => ts.isCallExpression(s) || (ts.isBinaryExpression(s) && s.operatorToken.kind === K.EqualsToken)))
                return;
            edits.push([n.getStart(), n.end, statements.map((s) => '(' + s.getText() + ');').join('\n')]);
        });
        if (edits.length) groups.push({ file, edits });
    }
    return groups;
}
