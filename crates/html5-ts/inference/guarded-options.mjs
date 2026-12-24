import { K, ts, walk } from './compiler.mjs';

// The initializer chooses exactly one of several input forms. Require each
// branch to read a distinct set of fields and an actual caller to supply
// only one form. Do not turn the whole options object into an optional bag.
function variants(checker, param) {
    const record = param.type,
        fn = param.parent;
    if (!record?.members?.length || !ts.isTypeLiteralNode(record) || !ts.isIdentifier(param.name) || !fn.body || !ts.isBlock(fn.body))
        return;
    if (!record.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isIdentifier(m.name) && !m.questionToken && !m.modifiers))
        return;
    const keys = new Set(record.members.map((m) => m.name.text));
    const symbol = checker.getSymbolAtLocation(param.name);
    function test(condition, fields) {
        const n = ts.skipParentheses(condition);
        if (!ts.isBinaryExpression(n)) return false;
        if (n.operatorToken.kind === K.AmpersandAmpersandToken) return test(n.left, fields) && test(n.right, fields);
        if (!ts.isPropertyAccessExpression(n.left) || checker.getSymbolAtLocation(n.left.expression) !== symbol) return false;
        const key = n.left.name.text;
        if (!keys.has(key) || fields.has(key)) return false;
        if (
            n.operatorToken.kind === K.ExclamationEqualsEqualsToken &&
            ts.isIdentifier(n.right) &&
            n.right.text === 'undefined' &&
            checker.getTypeAtLocation(n.right).flags & ts.TypeFlags.Undefined
        )
            fields.set(key, null);
        else if (n.operatorToken.kind === K.EqualsEqualsEqualsToken && (n.right.kind === K.TrueKeyword || n.right.kind === K.FalseKeyword))
            fields.set(key, n.right.getText());
        else return false;
        return true;
    }
    for (const first of fn.body.statements) {
        if (!ts.isIfStatement(first)) continue;
        const forms = [],
            seen = new Set();
        let branch = first;
        while (branch && ts.isIfStatement(branch)) {
            const fields = new Map();
            if (!test(branch.expression, fields) || [...fields.keys()].some((k) => seen.has(k))) break;
            forms.push(fields);
            for (const key of fields.keys()) seen.add(key);
            branch = branch.elseStatement;
        }
        if (!branch || forms.length < 2 || seen.size !== keys.size) continue;
        if (ts.isBlock(branch) && branch.statements.length === 1) branch = branch.statements[0];
        if (ts.isThrowStatement(branch)) return forms;
    }
}

export function guardedOptions(program, files) {
    const checker = program.getTypeChecker();
    const inputs = new Map();
    for (const file of files)
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.arguments.length !== 1 || call.typeArguments || call.questionDotToken) return;
            const cast = ts.skipParentheses(call.expression);
            const [arg] = call.arguments;
            if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isObjectLiteralExpression(arg)) return;
            if (!arg.properties.every((p) => ts.isPropertyAssignment(p) && ts.isIdentifier(p.name))) return;
            const [sig, overload] = checker.getTypeAtLocation(cast.expression).getCallSignatures();
            if (
                !sig ||
                overload ||
                sig.typeParameters ||
                sig.thisParameter ||
                sig.parameters.length !== 1 ||
                sig.getReturnType() !== checker.getTypeAtLocation(call)
            )
                return;
            const param = sig.parameters[0].valueDeclaration;
            if (
                !param ||
                !ts.isParameter(param) ||
                param.dotDotDotToken ||
                !param.type ||
                !ts.isTypeLiteralNode(param.type) ||
                param.type.members.length <= arg.properties.length
            )
                return;
            if (!inputs.has(param)) inputs.set(param, { forms: variants(checker, param), calls: [] });
            const { forms, calls } = inputs.get(param);
            if (!forms) return;
            const form = forms.find(
                (f) =>
                    f.size === arg.properties.length &&
                    arg.properties.every(
                        (p) => f.has(p.name.text) && (!f.get(p.name.text) || f.get(p.name.text) === p.initializer.getText())
                    )
            );
            if (form) calls.push({ file, call, form, cast });
        });
    const changes = [];
    for (const [param, { forms, calls }] of inputs) {
        if (!forms || new Set(calls.map((c) => c.form)).size < 2) continue;
        const node = param.type;
        const members = node.members;
        const text = forms
            .map(
                (form) =>
                    '{\n' +
                    members
                        .map((m) => {
                            const key = m.name.text;
                            if (!form.has(key)) return key + '?: never;';
                            const literal = form.get(key);
                            if (!literal) return m.getFullText();
                            return node.getSourceFile().text.slice(m.pos, m.type.getStart()) + literal + ';';
                        })
                        .join('\n') +
                    '\n}'
            )
            .join(' | ');
        changes.push({ file: node.getSourceFile(), edits: [[node.getStart(), node.end, text]], proven: true });
        for (const { file, call, cast } of calls)
            changes.push({ file, edits: [[call.expression.getStart(), call.expression.end, cast.expression.getText()]] });
    }
    return changes;
}
