import { K, ts, walk } from './compiler.mjs';

const stored = (expression, checker) => {
    const node = ts.skipOuterExpressions(expression);
    if (ts.isIdentifier(node)) return checker.getSymbolAtLocation(node);
};
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const nullish = (n) => n.kind === K.NullKeyword || (ts.isIdentifier(n) && n.text === 'undefined');
const member = (expression, checker) => {
    const node = ts.skipOuterExpressions(expression);
    if (ts.isPropertyAccessExpression(node) && node.expression.kind === K.ThisKeyword)
        return checker.getSymbolAtLocation(node.name)?.valueDeclaration;
};

function payload(node, parameter, checker) {
    const type = checker.getTypeAtLocation(node);
    return !(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never)) && checker.isTypeAssignableTo(type, parameter);
}

// Removal can see only the bookkeeping fields on the stored object. Match
// value.key = key, table[key] = value and table[value.key] = null, using
// the actual field declaration so unrelated tables stay independent.
function removals(writes, parameter, checker) {
    const keys = new Map();
    for (const write of writes) {
        const { left, right } = write;
        if (!ts.isElementAccessExpression(left) || !payload(right, parameter, checker)) continue;
        const table = member(left.expression, checker);
        const key = stored(left.argumentExpression, checker);
        const value = stored(right, checker);
        if (!table || !key || !value) continue;
        for (const e of writes) {
            if (
                !ts.isPropertyAccessExpression(e.left) ||
                stored(e.left.expression, checker) !== value ||
                stored(e.right, checker) !== key ||
                ts.findAncestor(write, ts.isFunctionLike) !== ts.findAncestor(e, ts.isFunctionLike)
            )
                continue;
            if (!keys.has(table)) keys.set(table, new Set());
            keys.get(table).add(e.left.name.text);
        }
    }
    const values = new Set();
    for (const { left, right } of writes) {
        if (!ts.isElementAccessExpression(left) || !nullish(right)) continue;
        const key = left.argumentExpression;
        if (!ts.isPropertyAccessExpression(key) || !keys.get(member(left.expression, checker))?.has(key.name.text)) continue;
        const value = stored(key.expression, checker);
        if (value) values.add(value);
    }
    return values;
}

function contracts(cls, checker) {
    const fields = new Map();
    const writes = [];
    const calls = [];
    const parameter = checker.getTypeAtLocation(cls.typeParameters[0]);
    for (const m of cls.members) {
        if (!m.body || !(ts.isMethodDeclaration(m) || ts.isConstructorDeclaration(m))) continue;
        walk(m.body, (n) => {
            if (ts.isCallExpression(n)) calls.push(n);
            if (!assignment(n)) return;
            writes.push(n);
            const field = member(n.left, checker);
            if (
                !field ||
                field.parent !== cls ||
                !ts.isPropertyDeclaration(field) ||
                field.type?.kind !== K.UnknownKeyword ||
                field.initializer ||
                field.questionToken ||
                field.exclamationToken ||
                !ts.isIdentifier(field.name)
            )
                return;
            if (!fields.has(field)) fields.set(field, { field, calls: [] });
            const slot = fields.get(field);
            if (nullish(n.right)) return;
            const value = ts.skipOuterExpressions(n.right);
            const option = ts.isPropertyAccessExpression(value) && checker.getSymbolAtLocation(value.name)?.valueDeclaration;
            if (
                !option ||
                !ts.isConstructorDeclaration(m) ||
                !ts.isPropertySignature(option) ||
                !ts.isIdentifier(option.name) ||
                option.type?.kind !== K.UnknownKeyword ||
                option.modifiers?.length ||
                !m.parameters.some(
                    (p) =>
                        ts.isIdentifier(p.name) && p.type === option.parent && stored(p.name, checker) === stored(value.expression, checker)
                ) ||
                (slot.option && slot.option !== option)
            )
                slot.conflict = true;
            else slot.option = option;
        });
    }
    if (!fields.size) return [];
    const removed = removals(writes, parameter, checker);
    for (const call of calls) {
        const slot = fields.get(member(call.expression, checker));
        if (!slot) continue;
        const arg = call.arguments[0];
        if (!ts.isExpressionStatement(call.parent) || call.arguments.length !== 1 || ts.isSpreadElement(arg)) slot.conflict = true;
        else {
            const direct = payload(arg, parameter, checker);
            if (direct || removed.has(stored(arg, checker))) slot.calls.push({ call, direct });
            else slot.conflict = true;
        }
    }
    const changes = [];
    const options = new Set();
    for (const { field, option, conflict, calls } of fields.values()) {
        if (conflict || !option || !calls.length || options.has(option)) continue;
        options.add(option);
        // A method signature preserves variance when a specialised instance
        // is exposed through a less specific return type. Listeners consume
        // the chosen item type, so their partial views must not infer it.
        const edits = [
            [(option.questionToken ?? option.name).end, option.type.end, '(arg0: NoInfer<' + cls.typeParameters[0].name.text + '>): void'],
            [field.name.end, field.type.end, '']
        ];
        for (const { call, direct } of calls) {
            // The metadata of a removed entry identifies the event, but it
            // alone cannot satisfy a generic parameter at the call site.
            if (!direct) continue;
            const target = ts.skipOuterExpressions(call.expression);
            if (target !== call.expression) edits.push([call.expression.getStart(), call.expression.end, target.getText()]);
        }
        changes.push({ file: cls.getSourceFile(), edits });
    }
    return changes;
}

export function cacheCallbacks(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files)
        for (const cls of file.statements) {
            if (ts.isClassDeclaration(cls) && cls.typeParameters?.length === 1) changes.push(...contracts(cls, checker));
        }
    return changes;
}
