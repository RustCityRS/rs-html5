import { K, ts, walk, parameters, relatedSignatures } from './compiler.mjs';

const valueType = 'string | number';

function unwrap(node) {
    while (ts.isAsExpression(node) || ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

function write(branch) {
    if (ts.isBlock(branch) && branch.statements.length === 1) branch = branch.statements[0];
    if (!ts.isExpressionStatement(branch)) return;
    const assignment = branch.expression;
    if (!ts.isBinaryExpression(assignment) || assignment.operatorToken.kind !== K.EqualsToken) return;
    const target = unwrap(assignment.left);
    const call = unwrap(assignment.right);
    if (!ts.isElementAccessExpression(target) || !ts.isIdentifier(target.argumentExpression) || !ts.isCallExpression(call)) return;
    const field = unwrap(target.expression);
    const method = unwrap(call.expression);
    if (!ts.isIdentifier(field) && !(ts.isPropertyAccessExpression(field) && field.expression.kind === K.ThisKeyword)) return;
    if (!ts.isPropertyAccessExpression(method) || !ts.isIdentifier(method.expression)) return;
    return { field, key: target.argumentExpression, call, method, receiver: method.expression, rhs: assignment.right };
}

function primitive(type) {
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
}

// A buffered reader can perform bounds checks and then return the very
// same operation on its underlying reader. Require the actual receiver
// identity and a single return path before treating it as a forwarding API.
function delegates(checker, method, target) {
    if (!method || !target) return false;
    const last = method.body.statements.at(-1);
    if (!last || !ts.isReturnStatement(last) || !last.expression) return false;
    const call = unwrap(last.expression);
    if (!ts.isCallExpression(call) || call.questionDotToken) return false;
    const access = unwrap(call.expression);
    if (!ts.isPropertyAccessExpression(access) || access.name.text !== target.name.getText()) return false;
    const self = target.parameters[0];
    const receiver = self?.name.getText() === 'this' && self.type ? self.type : target.parent.name;
    const symbol = receiver && checker.getTypeAtLocation(receiver).symbol;
    if (!symbol || checker.getTypeAtLocation(access.expression).symbol !== symbol) return false;
    let other = false;
    walk(method.body, (n) => {
        if (ts.isReturnStatement(n) && n !== last) other = true;
    });
    return !other;
}

// A narrow decoder interface may itself have been inferred from the stale
// numeric array. Resolve its complete method surface against this script's
// implementations, independently of the asserted result of the call.
function resultKinds(checker, classes, writes) {
    const local = writes.map((w) => primitive(checker.getTypeAtLocation(w.call)));
    if (local.includes('string') && local.includes('number')) return local;
    const shape = checker.getTypeAtLocation(writes[0].receiver).getProperties();
    if (shape.length < 3) return;
    const matches = classes.filter((methods) => shape.every((p) => methods.has(p.name)));
    const implementations = matches.filter((methods) =>
        matches.every(
            (other) =>
                other === methods ||
                writes.every(({ method }) => delegates(checker, other.get(method.name.text), methods.get(method.name.text)))
        )
    );
    if (implementations.length !== 1) return;
    const kinds = writes.map(({ method, call }) => {
        const fn = implementations[0].get(method.name.text);
        if (!fn) return;
        const signature = checker.getSignatureFromDeclaration(fn);
        if (!signature || call.arguments.length < signature.minArgumentCount || call.arguments.length > signature.parameters.length) return;
        return primitive(checker.getReturnTypeOfSignature(signature));
    });
    if (kinds.includes('string') && kinds.includes('number')) return kinds;
}

function array(type) {
    if (!type) return false;
    const members = ts.isUnionTypeNode(type) ? type.types : [type];
    const arrays = members.filter(ts.isArrayTypeNode);
    if (arrays.length !== 1) return false;
    let item = arrays[0].elementType;
    while (ts.isParenthesizedTypeNode(item)) item = item.type;
    return (ts.isUnionTypeNode(item) ? item.types : [item]).every((t) =>
        [K.StringKeyword, K.NumberKeyword, K.UndefinedKeyword].includes(t.kind)
    );
}

// A public decode method can forward a wider reader interface to a helper.
// Keep the two local signatures in sync before they become nominal types.
function forwarded(checker, owner, write, kind, replace) {
    const param = checker.getSymbolAtLocation(write.receiver)?.valueDeclaration;
    if (!param || !ts.isParameter(param) || !ts.isFunctionLike(param.parent)) return;
    const method = param.parent;
    const index = parameters(method).indexOf(param);
    walk(owner, (node) => {
        if (!ts.isCallExpression(node)) return;
        const arg = node.arguments[index];
        if (!arg || checker.getResolvedSignature(node)?.declaration !== method) return;
        const types = new Set([checker.getTypeAtLocation(arg)]);
        const input = checker.getSymbolAtLocation(arg)?.valueDeclaration;
        if (input && ts.isParameter(input) && ts.isMethodDeclaration(input.parent)) {
            const position = parameters(input.parent).indexOf(input);
            for (const api of relatedSignatures(input.parent, checker)) {
                const parameter = parameters(api)[position];
                if (parameter?.type) types.add(checker.getTypeAtLocation(parameter.type));
            }
        }
        for (const type of types) {
            const member = type.getProperty(write.method.name.text)?.valueDeclaration;
            if (
                !member ||
                member.getSourceFile() !== owner.getSourceFile() ||
                !ts.isPropertySignature(member) ||
                !member.type ||
                !ts.isFunctionTypeNode(member.type)
            )
                continue;
            const result = member.type.type;
            if ([K.UnknownKeyword, K.NumberKeyword, K.StringKeyword].includes(result.kind)) replace(result, kind);
        }
    });
}

function group(checker, file, field, writes, kinds) {
    const local = ts.isIdentifier(field);
    const name = local ? field.text : field.name.text;
    const declaration = checker.getSymbolAtLocation(local ? field : field.name)?.valueDeclaration;
    if (!declaration || declaration.getSourceFile() !== file || !array(declaration.type)) return;
    const owner = local
        ? ts.findAncestor(declaration, (n) => ts.isBlock(n) || ts.isSourceFile(n))
        : ts.findAncestor(field, ts.isClassDeclaration);
    if (!owner || (!local && !owner.name) || (local && !ts.isVariableDeclaration(declaration))) return;
    const access = (n) =>
        local
            ? ts.isIdentifier(n) && n.text === name && checker.getSymbolAtLocation(n)?.valueDeclaration === declaration
            : ts.isPropertyAccessExpression(n) &&
              n.expression.kind === K.ThisKeyword &&
              n.name.text === name &&
              checker.getSymbolAtLocation(n.name)?.valueDeclaration === declaration;
    const indexed = (n) => ts.isElementAccessExpression(n) && access(unwrap(n.expression));
    const changes = new Map();
    function replace(node, text) {
        if (node.getText() !== text) changes.set(node.getStart(), [node.getStart(), node.end, text]);
    }
    const initializers = [];
    const stores = [];
    walk(owner, (node) => {
        if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken) return;
        const target = unwrap(node.left);
        if (indexed(target)) stores.push(node);
        if (!access(target)) return;
        const rhs = unwrap(node.right);
        if (ts.isObjectLiteralExpression(rhs) || ts.isArrayLiteralExpression(rhs)) initializers.push(node);
    });
    if (!initializers.length) return;
    const record = ts.isObjectLiteralExpression(unwrap(initializers[0].right));
    if (initializers.some((n) => ts.isObjectLiteralExpression(unwrap(n.right)) !== record)) return;
    // Some decoders use separate loops for the two value kinds. Look at
    // what is stored before any assertions imposed by the old array type.
    const observed = new Set(kinds);
    for (const store of stores) {
        const target = unwrap(store.left);
        if (primitive(checker.getTypeAtLocation(target.argumentExpression)) !== 'number') return;
        const value = checker.getTypeAtLocation(unwrap(store.right));
        for (const part of value.isUnion() ? value.types : [value]) {
            if (part.flags & ts.TypeFlags.Undefined) observed.add('undefined');
            else if (primitive(part)) observed.add(primitive(part));
        }
        if (target !== store.left) replace(store.left, target.getText());
    }
    if (!observed.has('number') || !observed.has('string')) return;
    // Use a numeric dictionary for {} and retain [] when the decoder actually
    // created an array. Neither representation changes at runtime.
    const element = observed.has('undefined') ? valueType + ' | undefined' : valueType;
    const table = record ? 'Record<number, ' + element + '>' : '(' + element + ')[]';
    const type = ts.isUnionTypeNode(declaration.type)
        ? declaration.type.types.map((t) => (ts.isArrayTypeNode(t) ? table : t.getText())).join(' | ')
        : table;
    replace(declaration.type, type);
    for (const n of initializers) replace(n.left, unwrap(n.left).getText());
    for (const [i, w] of writes.entries()) {
        const actual = primitive(checker.getTypeAtLocation(w.call));
        if (actual !== kinds[i]) {
            const sig = checker.getResolvedSignature(w.call)?.declaration;
            if (!sig || sig.getSourceFile() !== file || !sig.type || !(ts.isFunctionTypeNode(sig) || ts.isMethodSignature(sig))) return;
            replace(sig.type, kinds[i]);
            forwarded(checker, owner, w, kinds[i], replace);
        }
        if (ts.isAsExpression(w.rhs)) replace(w.rhs, w.call.getText());
    }
    const methods = [];
    if (local)
        walk(owner, (node) => {
            if (ts.isMethodDeclaration(node)) methods.push(node);
        });
    else methods.push(...owner.members);
    for (const method of methods) {
        if (!ts.isMethodDeclaration(method) || !method.body) continue;
        const aliases = new Set();
        walk(method.body, (node) => {
            if (ts.isVariableDeclaration(node) && node.initializer && indexed(unwrap(node.initializer)))
                aliases.add(checker.getSymbolAtLocation(node.name));
            if (ts.isReturnStatement(node) && node.expression) {
                const x = unwrap(node.expression);
                if (access(x) && array(method.type)) replace(method.type, type);
                if (indexed(x) || (ts.isIdentifier(x) && aliases.has(checker.getSymbolAtLocation(x)))) {
                    for (const api of relatedSignatures(method, checker)) {
                        if (!api.type || api.getSourceFile() !== file) continue;
                        const current = ts.isUnionTypeNode(api.type) ? api.type.types : [api.type];
                        if (current.every((part) => [K.NumberKeyword, K.StringKeyword, K.UndefinedKeyword].includes(part.kind))) {
                            const nullable = checker.isTypeAssignableTo(checker.getUndefinedType(), checker.getTypeAtLocation(x));
                            replace(api.type, nullable ? element : valueType);
                        }
                    }
                }
            }
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken || !access(unwrap(node.left))) return;
            const rhs = unwrap(node.right);
            if (ts.isIdentifier(rhs)) {
                const arg = checker.getSymbolAtLocation(rhs)?.valueDeclaration;
                if (
                    arg &&
                    ts.isParameter(arg) &&
                    arg.parent === method &&
                    arg.type &&
                    (array(arg.type) || arg.type.kind === K.UnknownKeyword)
                ) {
                    replace(arg.type, type);
                    replace(node.right, rhs.getText());
                }
            } else if (ts.isPropertyAccessExpression(rhs) && rhs.name.text === name) {
                // A derived entry can receive the original item's nullable table.
                const other = checker.getSymbolAtLocation(rhs.name)?.valueDeclaration;
                if (other && ts.isPropertySignature(other) && other.getSourceFile() === file && array(other.type))
                    replace(other.type, type);
            }
        });
    }
    if (changes.size) return { file, name: local ? name : owner.name.text + '.' + name, edits: [...changes.values()] };
}

export function parameterTables(program, files) {
    const checker = program.getTypeChecker();
    const classes = [];
    for (const file of files) {
        for (const node of file.statements) {
            if (!ts.isClassDeclaration(node)) continue;
            const methods = node.members.filter(
                (m) => ts.isMethodDeclaration(m) && m.body && !m.modifiers?.some((mod) => mod.kind === K.StaticKeyword)
            );
            classes.push(new Map(methods.map((m) => [m.name.getText(), m])));
        }
    }
    const groups = [];
    for (const file of files) {
        if (!/[\w$]!?\s*\[/.test(file.text)) continue;
        const changed = new Set();
        const dictionaries = [];
        function add(edit) {
            if (!edit || edit.edits.some(([start]) => changed.has(start))) return;
            groups.push(edit);
            for (const [start] of edit.edits) changed.add(start);
        }
        walk(file, (node) => {
            if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken && ts.isObjectLiteralExpression(node.right)) {
                const field = unwrap(node.left);
                if (ts.isPropertyAccessExpression(field) && field.expression.kind === K.ThisKeyword) dictionaries.push(field);
            }
            if (!ts.isIfStatement(node) || !node.elseStatement) return;
            const a = write(node.thenStatement);
            const b = write(node.elseStatement);
            if (!a || !b || a.field.getText() !== b.field.getText() || a.method.name.text === b.method.name.text) return;
            if (
                checker.getSymbolAtLocation(a.key) !== checker.getSymbolAtLocation(b.key) ||
                checker.getSymbolAtLocation(a.receiver) !== checker.getSymbolAtLocation(b.receiver)
            )
                return;
            if (primitive(checker.getTypeAtLocation(a.key)) !== 'number') return;
            const kinds = resultKinds(checker, classes, [a, b]);
            if (!kinds) return;
            // A shared decoder signature must not be edited by two groups.
            add(group(checker, file, a.field, [a, b], kinds));
        });
        for (const field of dictionaries) add(group(checker, file, field, [], []));
    }
    return groups;
}
