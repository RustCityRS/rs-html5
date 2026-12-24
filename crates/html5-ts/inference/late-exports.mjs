import { K, ts, walk } from './compiler.mjs';

// A static class has built-in function properties that the original object
// did not. Never reinterpret a write to one of those properties.
const reserved = new Set([...Object.getOwnPropertyNames(Function.prototype), 'prototype', 'constructor', '__proto__']);

function assignment(checker, binding, statement) {
    if (!ts.isExpressionStatement(statement)) return;
    const expr = statement.expression;
    if (!ts.isBinaryExpression(expr) || expr.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(expr.left)) return;
    const cast = ts.skipParentheses(expr.left.expression);
    if (
        !ts.isAsExpression(cast) ||
        !ts.isIdentifier(cast.expression) ||
        checker.getSymbolAtLocation(cast.expression) !== binding ||
        !ts.isIntersectionTypeNode(cast.type)
    )
        return;
    const [owner, shape, extra] = cast.type.types;
    if (extra || !ts.isTypeQueryNode(owner) || checker.getSymbolAtLocation(owner.exprName) !== binding || !ts.isTypeLiteralNode(shape))
        return;
    const [member, other] = shape.members;
    if (
        !member ||
        other ||
        !ts.isPropertySignature(member) ||
        !member.type ||
        !ts.isIdentifier(member.name) ||
        member.name.text !== expr.left.name.text
    )
        return;
    return { statement, receiver: expr.left.expression, key: member.name.text, type: member.type, value: expr.right };
}

function capturesScope(node) {
    if (ts.isFunctionLike(node) && !ts.isArrowFunction(node)) return false;
    return (
        node.kind === K.ThisKeyword ||
        node.kind === K.SuperKeyword ||
        ts.isMetaProperty(node) ||
        (ts.isIdentifier(node) && ['arguments', 'eval'].includes(node.text)) ||
        ts.forEachChild(node, capturesScope)
    );
}

// Only creation of a closure, primitive or empty collection is transparent.
// No initializer or registration can observe a newly installed member early.
function inert(value) {
    return (
        ts.isArrowFunction(value) ||
        ts.isFunctionExpression(value) ||
        ts.isNumericLiteral(value) ||
        ts.isStringLiteral(value) ||
        [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(value.kind) ||
        (ts.isArrayLiteralExpression(value) && !value.elements.length) ||
        (ts.isObjectLiteralExpression(value) && !value.properties.length)
    );
}

function transparent(statement, checker, binding, keys) {
    if (!ts.isVariableStatement(statement)) return false;
    return statement.declarationList.declarations.every((d) => {
        if (!ts.isIdentifier(d.name)) return false;
        const init = d.initializer;
        if (!init || inert(init)) return true;
        if (!ts.isPropertyAccessExpression(init) || !keys.has(init.name.text)) return false;
        const owner = ts.skipOuterExpressions(init.expression);
        return ts.isIdentifier(owner) && checker.getSymbolAtLocation(owner) === binding;
    });
}

// A late lookup often exposes only the fields used by the table itself.
// Follow the row supplied to a mutator back to its callers. A read and a
// write must use the same array declaration, with a single known input.
function collection(checker, binding, writes, files, replacement) {
    if (!replacement) return;
    const arrays = new Map();
    for (const write of writes.values()) {
        const { type, value } = write;
        if (!ts.isFunctionTypeNode(type) || !ts.isArrowFunction(value)) continue;
        walk(value.body, (n) => {
            let target, parameter;
            if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
                const { expression, name } = n.expression;
                const position = name.text === 'splice' ? 2 : ['push', 'unshift'].includes(name.text) ? 0 : -1;
                if (position < 0 || n.arguments.length !== position + 1) return;
                const arg = n.arguments[position];
                const owner = checker.getSymbolAtLocation(arg)?.valueDeclaration;
                parameter = owner && type.parameters[value.parameters.indexOf(owner)]?.type;
                if (!parameter || !ts.isTypeLiteralNode(parameter)) return;
                target = expression;
            } else if (n === value.body && ts.isElementAccessExpression(n)) target = n.expression;
            else if (ts.isReturnStatement(n) && n.expression && ts.isElementAccessExpression(n.expression)) {
                if (ts.findAncestor(n, ts.isFunctionLike) !== value) return;
                target = n.expression.expression;
            } else return;
            const array = checker.getSymbolAtLocation(target)?.valueDeclaration;
            if (
                !array ||
                !ts.isVariableDeclaration(array) ||
                !array.type ||
                !ts.isArrayTypeNode(array.type) ||
                !ts.isTypeLiteralNode(array.type.elementType) ||
                array.getSourceFile() !== value.getSourceFile()
            )
                return;
            if (!arrays.has(array)) arrays.set(array, { inputs: new Map(), outputs: new Set() });
            const { inputs, outputs } = arrays.get(array);
            if (parameter) inputs.set(write.key, parameter);
            else if (ts.isTypeLiteralNode(type.type)) outputs.add(write.key);
        });
    }
    const [entry, extra] = [...arrays].filter(([, a]) => a.inputs.size && a.outputs.size);
    if (!entry || extra) return;
    const [array, { inputs, outputs }] = entry;
    const candidates = new Set();
    const reads = [];
    const methods = [...inputs.keys(), ...outputs];
    for (const file of files) {
        if (!methods.some((key) => file.text.includes(key))) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
            const key = n.expression.name.text;
            if (!inputs.has(key) && !outputs.has(key)) return;
            const target = ts.skipOuterExpressions(n.expression.expression);
            let symbol = checker.getSymbolAtLocation(target);
            if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            if (symbol !== binding) return;
            if (outputs.has(key)) {
                reads.push(n);
                return;
            }
            const index = writes.get(key).type.parameters.findIndex((p) => p.type === inputs.get(key));
            const arg = n.arguments[index];
            candidates.add(arg && checker.getTypeAtLocation(ts.skipOuterExpressions(arg)));
        });
    }
    if (candidates.size !== 1) return;
    const [type] = candidates;
    const cls = type?.symbol?.valueDeclaration;
    if (
        !cls ||
        !ts.isClassDeclaration(cls) ||
        !cls.name ||
        cls.typeParameters ||
        checker.getDeclaredTypeOfSymbol(type.symbol) !== type ||
        !(ts.getCombinedModifierFlags(cls) & ts.ModifierFlags.Export) ||
        !files.includes(cls.getSourceFile())
    )
        return;
    const node = array.type.elementType;
    if (!checker.isTypeAssignableTo(type, checker.getTypeFromTypeNode(node))) return;
    const candidate = { file: cls.getSourceFile(), name: cls.name.text, kind: 'instance', type };
    const group = replacement({ node, candidate }, checker);
    if (!group) return;
    for (const [key, input] of inputs) writes.get(key).row = input;
    for (const key of outputs) writes.get(key).row = writes.get(key).type.type;
    for (const write of writes.values()) {
        if (
            ts.isArrowFunction(write.value) &&
            ts.isIdentifier(write.value.body) &&
            checker.getSymbolAtLocation(write.value.body)?.valueDeclaration === array &&
            ts.isFunctionTypeNode(write.type) &&
            ts.isArrayTypeNode(write.type.type) &&
            ts.isTypeLiteralNode(write.type.type.elementType)
        )
            write.row = write.type.type.elementType;
    }
    return { group, reads, type };
}

// A newly known method wins overload selection over an older call-site
// shape. Where that shape still constrains an opaque nested result, retain
// just the existing constraint. Fully known calls can be simplified normally.
function constraints(checker, { type, reads }) {
    const groups = [];
    for (const read of reads) {
        const member = read.parent;
        if (!ts.isPropertyAccessExpression(member) || !ts.isCallExpression(member.parent) || member.parent.expression !== member) continue;
        const method = checker.getTypeOfPropertyOfType(type, member.name.text);
        const [signature, extra] = method?.getCallSignatures() ?? [];
        if (
            !signature ||
            extra ||
            !(signature.getReturnType().flags & ts.TypeFlags.Unknown) ||
            checker.getTypeAtLocation(member.parent).flags & ts.TypeFlags.Unknown
        )
            continue;
        const cast = ts.skipParentheses(read.expression.expression);
        if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) continue;
        const [owner, shape, more] = cast.type.types;
        if (
            more ||
            !ts.isTypeQueryNode(owner) ||
            !ts.isTypeLiteralNode(shape) ||
            checker.getSymbolAtLocation(owner.exprName) !== checker.getSymbolAtLocation(cast.expression)
        )
            continue;
        groups.push({ file: cast.getSourceFile(), edits: [[owner.getStart(), shape.getStart(), '']] });
    }
    return groups;
}

function convert(checker, file, statement, decl, files, replacement) {
    const binding = checker.getSymbolAtLocation(decl.name);
    if (binding?.declarations?.length !== 1) return;
    const steps = file.statements.slice(file.statements.indexOf(statement) + 1);
    const writes = new Map();
    for (const step of steps) {
        const item = assignment(checker, binding, step);
        if (!item) continue;
        if (reserved.has(item.key) || writes.has(item.key)) return;
        writes.set(item.key, item);
    }
    if (!writes.size) return;
    const rows = collection(checker, binding, writes, files, replacement);
    const byStatement = new Map([...writes.values()].map((item) => [item.statement, item]));
    const keys = new Set();
    const body = ['private constructor() {}'];
    const edits = rows?.group.edits ?? [];
    let inline = true;
    for (const step of steps) {
        const write = byStatement.get(step);
        if (!write) {
            inline = inline && transparent(step, checker, binding, keys);
            continue;
        }
        const { key, receiver, type, value, row } = write;
        const annotation = row
            ? file.text.slice(type.getStart(), row.getStart()) + edits[0][2] + file.text.slice(row.end, type.end)
            : type.getText();
        keys.add(key);
        const ranges = ts.getLeadingCommentRanges(file.text, step.pos) ?? [];
        const comments = ranges.map((r) => file.text.slice(r.pos, r.end) + '\n').join('');
        const prefix = comments + 'static ' + key;
        // The bundle's runtimeNames transformer erases uninitialized typed
        // fields. A late assignment therefore creates its own enumerable key
        // at the original point, including after any registry callbacks.
        inline = inline && inert(value) && !capturesScope(value);
        if (!inline) {
            body.push(prefix + ': ' + annotation + ';');
            edits.push([receiver.getStart(), receiver.end, decl.name.text]);
            continue;
        }
        const explicit =
            !row &&
            ts.isArrowFunction(value) &&
            value.type &&
            value.parameters.every((p) => p.type) &&
            !type.getText().includes('//') &&
            checker.isTypeAssignableTo(checker.getTypeFromTypeNode(type), checker.getTypeAtLocation(value));
        body.push(prefix + (explicit ? '' : ': ' + annotation) + ' = ' + value.getText() + ';');
        edits.push([ranges[0]?.pos ?? step.getStart(), step.end, '']);
    }
    edits.push([statement.getStart(), statement.end, 'export class ' + decl.name.text + ' {\n' + body.join('\n\n') + '\n}']);
    return [{ file, edits, dependency: rows?.group.dependency, proven: true }, ...(rows ? constraints(checker, rows) : [])];
}

export function lateExports(program, files, replacement) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files)
        for (const stmt of file.statements) {
            if (
                !ts.isVariableStatement(stmt) ||
                !(stmt.declarationList.flags & ts.NodeFlags.Const) ||
                !stmt.modifiers?.some((m) => m.kind === K.ExportKeyword)
            )
                continue;
            const [decl, extra] = stmt.declarationList.declarations;
            if (
                extra ||
                decl.type ||
                !ts.isIdentifier(decl.name) ||
                !decl.initializer ||
                !ts.isObjectLiteralExpression(decl.initializer) ||
                decl.initializer.properties.length
            )
                continue;
            const group = convert(checker, file, stmt, decl, files, replacement);
            if (group) groups.push(...group);
        }
    return groups;
}
