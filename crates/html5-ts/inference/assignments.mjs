import { K, ts, walk, parameters, relatedSignatures } from './compiler.mjs';

function unwrap(node) {
    while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

// Use the declaration of the storage slot. A cast on the receiver can
// describe a single operation without establishing the actual field type.
function destination(node, checker) {
    let symbol;
    if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
        const key = ts.isPropertyAccessExpression(node) ? node.name : node.argumentExpression;
        if (!ts.isIdentifier(key) && !ts.isStringLiteralLike(key)) return;
        if (ts.isElementAccessExpression(node) && !ts.isStringLiteralLike(key)) return;
        const receiver = checker.getNonNullableType(checker.getTypeAtLocation(unwrap(node.expression)));
        symbol = receiver.getProperty(key.text);
    } else if (ts.isIdentifier(node)) symbol = checker.getSymbolAtLocation(node);
    const field = symbol?.valueDeclaration;
    if (!field || !(ts.isPropertyDeclaration(field) || ts.isPropertySignature(field) || ts.isVariableDeclaration(field))) return;
    const type = checker.getTypeOfSymbolAtLocation(symbol, field);
    const value = checker.getNonNullableType(type);
    if (value.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never | ts.TypeFlags.TypeParameter)) return;
    if (checker.typeToString(value) === '{}') return;
    return { field, type };
}

function array(type) {
    if (!type) return;
    const variants = ts.isUnionTypeNode(type) ? type.types : [type];
    const [slot, extra] = variants.filter(ts.isArrayTypeNode);
    if (!extra && slot && [K.UnknownKeyword, K.StringKeyword, K.NumberKeyword, K.BooleanKeyword].includes(slot.elementType.kind))
        return slot.elementType;
}

// A factory often passes copies of its defaults through an asserted
// constructor. Recover the element type from the actual array literals,
// including empty slots, before inspecting stores made by the decoder.
function defaults(files, checker) {
    const values = new Map();
    const calls = new Map();
    for (const file of files)
        walk(file, (node) => {
            if (ts.isNewExpression(node) && node.arguments) {
                const name = unwrap(node.expression);
                if (!ts.isIdentifier(name)) return;
                const symbol = checker.getSymbolAtLocation(name);
                const cls = (symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)?.valueDeclaration;
                if (!cls || !ts.isClassDeclaration(cls) || cls.getSourceFile().isDeclarationFile) return;
                if (!calls.has(cls)) calls.set(cls, []);
                calls.get(cls).push(node.arguments);
                return;
            }
            const binding = ts.isVariableDeclaration(node)
                ? node.name
                : ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken
                  ? node.left
                  : undefined;
            if (!binding || !ts.isIdentifier(binding)) return;
            const expr = ts.isVariableDeclaration(node) ? node.initializer : node.right;
            if (!expr || !ts.isArrayLiteralExpression(expr)) return;
            const symbol = checker.getSymbolAtLocation(binding);
            if (!symbol) return;
            if (!values.has(symbol)) values.set(symbol, []);
            values.get(symbol).push(expr);
        });
    return function (param) {
        const inputs = [];
        if (!ts.isConstructorDeclaration(param.parent)) return inputs;
        const index = param.parent.parameters.indexOf(param);
        for (const args of calls.get(param.parent.parent) ?? []) {
            if (!args[index]) continue;
            let arg = unwrap(args[index]);
            if (ts.isCallExpression(arg) && ts.isPropertyAccessExpression(arg.expression) && arg.expression.name.text === 'slice')
                arg = unwrap(arg.expression.expression);
            if (ts.isArrayLiteralExpression(arg)) inputs.push(arg);
            if (ts.isIdentifier(arg)) inputs.push(...(values.get(checker.getSymbolAtLocation(arg)) ?? []));
        }
        return inputs;
    };
}

// Only a homogeneous set of scalar writes identifies an array element.
// Mixed dictionaries are handled separately by the parameter table pass.
function arrayGroup(field, { writes, getters }, inputs, checker) {
    const kinds = new Set();
    const nullable = new Set();
    const elements = new Set();
    const arrays = [field.type, ...getters];
    const initializers = [];
    function observe(type) {
        if (type.isUnion()) {
            for (const t of type.types) observe(t);
        } else if (type.flags & ts.TypeFlags.StringLike) kinds.add('string');
        else if (type.flags & ts.TypeFlags.NumberLike) kinds.add('number');
        else if (type.flags & ts.TypeFlags.BooleanLike) kinds.add('boolean');
        else if (type.flags & ts.TypeFlags.Null) nullable.add('null');
        else if (type.flags & ts.TypeFlags.Undefined) nullable.add('undefined');
        else if (!(type.flags & ts.TypeFlags.Never)) kinds.add(undefined);
    }
    function literal(value) {
        const element = checker.getIndexTypeOfType(checker.getTypeAtLocation(value), ts.IndexKind.Number);
        if (element) observe(element);
    }
    for (const { left, right } of writes) {
        const raw = unwrap(right);
        const source = ts.isIdentifier(raw) && checker.getSymbolAtLocation(raw)?.valueDeclaration;
        const param = source && ts.isParameter(source) && source.getSourceFile() === field.getSourceFile() ? source : undefined;
        if (ts.isElementAccessExpression(left)) {
            const type = checker.getTypeAtLocation(raw);
            if (param?.type?.kind === K.UnknownKeyword) {
                elements.add(param.type);
                if (param.questionToken && type.flags & ts.TypeFlags.Unknown) nullable.add('undefined');
            } else observe(type);
        } else {
            if (param) {
                for (const value of inputs(param)) literal(value);
                arrays.push(param.type);
            }
            const value = checker.getNonNullableType(checker.getTypeAtLocation(raw));
            if (checker.isArrayType(value)) {
                const entry = checker.getIndexTypeOfType(value, ts.IndexKind.Number);
                if (entry && !(entry.flags & ts.TypeFlags.Unknown)) observe(entry);
            }
            if (ts.isAsExpression(right)) arrays.push(right.type);
            if (
                ts.isNewExpression(raw) &&
                raw.typeArguments?.[0]?.kind === K.UnknownKeyword &&
                ts.isIdentifier(raw.expression) &&
                raw.expression.text === 'Array'
            )
                initializers.push(raw.typeArguments[0]);
        }
    }
    const [kind] = kinds;
    if (!kind || kinds.size !== 1) return;
    const element = array(field.type);
    if (element.kind !== K.UnknownKeyword && element.getText() !== kind) return;
    const item = [kind, ...nullable].join(' | ');
    const edits = new Map();
    function edit(node, text) {
        if (node && node.getText() !== text) edits.set(node, [node.getStart(), node.end, text]);
    }
    for (const node of elements) edit(node, kind);
    for (const node of initializers) edit(node, item);
    for (const type of arrays) edit(array(type), nullable.size ? '(' + item + ')' : item);
    if (edits.size) return { file: field.getSourceFile(), name: field.name.getText() + ' array elements', edits: [...edits.values()] };
}

function getter(method, decl, checker) {
    if (!method?.body || !ts.isMethodDeclaration(method) || !array(method.type)) return;
    let matches = true;
    function visit(node) {
        if (ts.isFunctionLike(node)) return;
        if (!ts.isReturnStatement(node)) return ts.forEachChild(node, visit);
        if (!node.expression || node.expression.kind === K.NullKeyword || node.expression.kind === K.UndefinedKeyword) return;
        const expr = unwrap(node.expression);
        if (!ts.isPropertyAccessExpression(expr) || checker.getSymbolAtLocation(expr.name)?.valueDeclaration !== decl) matches = false;
    }
    visit(method.body);
    if (matches) return method.type;
}

export function arrayStores(program, files) {
    const checker = program.getTypeChecker();
    const inputs = defaults(files, checker);
    const groups = [];
    for (const file of files) {
        const fields = new Map();
        walk(file, (node) => {
            const write = ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
            if (!write && !(ts.isReturnStatement(node) && node.expression)) return;
            const target = write ? node.left : node.expression;
            const field = unwrap(ts.isElementAccessExpression(target) ? target.expression : target);
            if (!ts.isPropertyAccessExpression(field) || field.expression.kind !== K.ThisKeyword) return;
            const decl = checker.getSymbolAtLocation(field.name)?.valueDeclaration;
            if (!decl || decl.getSourceFile() !== file || !array(decl.type)) return;
            if (!fields.has(decl)) fields.set(decl, { writes: [], getters: [] });
            if (write) fields.get(decl).writes.push(node);
            else if (target === field) {
                const type = getter(ts.findAncestor(node, ts.isFunctionLike), decl, checker);
                if (type) fields.get(decl).getters.push(type);
            }
        });
        const touched = new Map();
        const conflicts = new Set();
        for (const [field, writes] of fields) {
            const group = arrayGroup(field, writes, inputs, checker);
            if (!group) continue;
            for (const [start] of group.edits) {
                if (touched.has(start)) {
                    conflicts.add(touched.get(start));
                    conflicts.add(group);
                }
                touched.set(start, group);
            }
        }
        for (const group of new Set(touched.values())) if (!conflicts.has(group)) groups.push(group);
    }
    return groups;
}

function annotation({ type, field }, param, checker) {
    // Keep complex shapes in one place instead of copying an anonymous
    // object type to every method that stores it.
    const owner = field.parent;
    if (
        field.getSourceFile() === param.getSourceFile() &&
        (ts.isInterfaceDeclaration(owner) || ts.isClassDeclaration(owner)) &&
        owner.name &&
        !owner.typeParameters &&
        ts.isIdentifier(field.name) &&
        field.type?.getText().includes('{')
    )
        return owner.name.text + "['" + field.name.text + "']";
    const text = checker.typeToString(type, param, ts.TypeFormatFlags.NoTruncation);
    if (!text.includes('import(') && !/\bany\b/.test(text)) return text;
}

// Propagate a typed store back to its input only when the same binding
// reaches every store unchanged. A cast on its own is not type evidence.
export function assignmentInputs(program, files) {
    const checker = program.getTypeChecker();
    const stores = new Map();
    const written = new Set();
    const calls = [];
    const published = new Map();
    for (const file of files)
        walk(file, (node) => {
            if (ts.isCallExpression(node) || ts.isNewExpression(node)) calls.push(node);
            if (ts.isIdentifier(node) && ts.isAssignmentTarget(node)) {
                const param = checker.getSymbolAtLocation(node)?.valueDeclaration;
                if (param && ts.isParameter(param)) written.add(param);
            }
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken) return;
            const source = unwrap(node.right);
            if (!ts.isIdentifier(source)) return;
            const param = checker.getSymbolAtLocation(source)?.valueDeclaration;
            if (
                param &&
                ts.isVariableDeclaration(param) &&
                param.initializer &&
                ts.isFunctionLike(param.initializer) &&
                param.parent.flags & ts.NodeFlags.Const &&
                ts.isPropertyAccessExpression(node.left)
            ) {
                const slot = destination(node.left, checker);
                if (slot) {
                    if (!published.has(param.initializer)) published.set(param.initializer, []);
                    published.get(param.initializer).push(slot.type);
                }
            }
            if (!ts.isAsExpression(node.right) && !ts.isParenthesizedExpression(node.right)) return;
            if (
                !param ||
                !ts.isParameter(param) ||
                param.type?.kind !== K.UnknownKeyword ||
                param.dotDotDotToken ||
                !ts.isIdentifier(param.name)
            )
                return;
            const slot = destination(node.left, checker);
            if (!slot) return;
            if (!stores.has(param)) stores.set(param, slot);
            else {
                const old = stores.get(param);
                if (old && (!checker.isTypeAssignableTo(old.type, slot.type) || !checker.isTypeAssignableTo(slot.type, old.type)))
                    stores.set(param, null);
            }
        });

    const owners = new Map();
    const groups = [];
    const rejected = new Set();
    for (const [param, slot] of stores) {
        if (!slot || written.has(param)) continue;
        const fn = param.parent;
        const index = parameters(fn).indexOf(param);
        const text = annotation(slot, param, checker);
        if (!text || index < 0) continue;
        const file = param.getSourceFile();
        const group = { file, name: 'stored parameter ' + param.name.text, edits: [], type: slot.type };
        for (const sig of relatedSignatures(fn, checker, published)) {
            const input = parameters(sig)[index];
            if (sig.getSourceFile() !== file || !input?.type || input.dotDotDotToken) {
                rejected.add(group);
                break;
            }
            if (input.type.kind !== K.UnknownKeyword) {
                if (!checker.isTypeAssignableTo(checker.getTypeFromTypeNode(input.type), slot.type)) rejected.add(group);
                continue;
            }
            if (owners.has(input)) {
                rejected.add(owners.get(input));
                rejected.add(group);
                break;
            }
            owners.set(input, group);
            group.edits.push([input.type.getStart(), input.type.end, text]);
        }
        groups.push(group);
    }
    if (!groups.length) return [];
    for (const call of calls) {
        const forwarded =
            ts.isPropertyAccessExpression(call.expression) &&
            call.expression.name.text === 'call' &&
            checker.getTypeAtLocation(call.expression.expression).getCallSignatures();
        const sig = forwarded?.length === 1 ? forwarded[0].declaration : checker.getResolvedSignature(call)?.declaration;
        if (!sig || !call.arguments) continue;
        for (const [i, input] of parameters(sig).entries()) {
            const group = owners.get(input);
            const arg = call.arguments[forwarded?.length === 1 ? i + 1 : i];
            if (!group || !arg || rejected.has(group)) continue;
            const type = checker.getTypeAtLocation(arg);
            if (input.questionToken && type.flags & ts.TypeFlags.Undefined) continue;
            if (ts.isSpreadElement(arg) || !checker.isTypeAssignableTo(type, group.type)) rejected.add(group);
        }
    }
    return groups.filter((group) => !rejected.has(group));
}
