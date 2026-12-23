// Preserve the operators of the original script. In particular, comparing
// two different-looking values is not an instruction to call a function,
// compare IDs instead of objects, or rewrite a chained equality.
import { ts, K, applyEdits, walk } from './compiler.mjs';

const F = ts.TypeFlags;
const comparison = new Set(['===', '!==', '==', '!=']);
const relation = new Set(['<', '>', '<=', '>=']);
const arithmetic = new Set(['-', '*', '/', '%', '**', '&', '|', '^', '<<', '>>', '>>>']);

function primitive(type) {
    if (type.flags & F.NumberLike) return 'number';
    if (type.flags & F.StringLike) return 'string';
    if (type.flags & F.BooleanLike) return 'boolean';
    if (type.flags & F.BigIntLike) return 'bigint';
    if (type.isUnion()) {
        const bases = new Set(type.types.map(primitive));
        if (bases.size === 1) return [...bases][0];
    }
}

function query(node, checker) {
    const base = primitive(checker.getTypeAtLocation(node));
    if (base) return base;
    if (ts.isIdentifier(node)) return 'typeof ' + node.text;
    if (
        ts.isPropertyAccessExpression(node) &&
        !node.questionDotToken &&
        (ts.isIdentifier(node.expression) || node.expression.kind === K.ThisKeyword)
    )
        return 'typeof ' + node.getText();
    if (ts.isElementAccessExpression(node) && checker.isArrayLikeType(checker.getTypeAtLocation(node.expression))) {
        const array = query(node.expression, checker);
        if (array?.startsWith('typeof ')) return 'NonNullable<' + array + '>[number]';
    }
}

// A mutable variable seeded by a readonly enum member represents the state
// domain. Widen the binding once. If flow analysis still sees a singleton
// (e.g. around a callback), widen only the comparison, not the stored value.
function widenState(node, other, ch) {
    const { checker } = ch;
    const from = checker.getTypeAtLocation(node);
    const to = checker.getTypeAtLocation(other);
    const base = primitive(from);
    const decl = ts.isIdentifier(node) && checker.getSymbolAtLocation(node)?.valueDeclaration;
    const local =
        decl &&
        ts.isVariableDeclaration(decl) &&
        decl.getSourceFile() === ch.sf &&
        !decl.type &&
        decl.initializer &&
        !(decl.parent.flags & ts.NodeFlags.Const);
    if (base && base === primitive(to)) {
        if (local && from.isLiteral() && ts.isPropertyAccessExpression(decl.initializer)) {
            ch.insert(decl.name.end, ': ' + base);
        } else ch.view(node, base);
        return true;
    }
    if (
        local &&
        ts.isPropertyAccessExpression(decl.initializer) &&
        ts.isPropertyAccessExpression(other) &&
        ts.isIdentifier(other.expression) &&
        ts.isIdentifier(decl.initializer.expression) &&
        checker.getSymbolAtLocation(decl.initializer.expression) === checker.getSymbolAtLocation(other.expression)
    ) {
        const owner = other.expression.text;
        ch.insert(decl.name.end, ': typeof ' + owner + '[keyof typeof ' + owner + ']');
        return true;
    }
    return false;
}

function equality(expr, ch) {
    const { left, right } = expr;
    if (!comparison.has(expr.operatorToken.getText())) return;
    if (missingReturn(left, ch) || missingReturn(right, ch)) {
        const state = ts.isIdentifier(right) ? right : left;
        const decl = ts.isIdentifier(state) && ch.checker.getSymbolAtLocation(state)?.valueDeclaration;
        if (
            decl &&
            ts.isVariableDeclaration(decl) &&
            !decl.type &&
            decl.getSourceFile() === ch.sf &&
            !(decl.parent.flags & ts.NodeFlags.Const) &&
            primitive(ch.checker.getTypeAtLocation(state)) === 'boolean'
        ) {
            ch.insert(decl.name.end, ': boolean | undefined');
        }
        return;
    }
    if (widenState(left, right, ch)) return;
    const a = query(left, ch.checker);
    const b = query(right, ch.checker);
    // Use the two real operand types, without reading either operand twice.
    if (a && b && a !== b) ch.view(left, a + ' | ' + b);
}

function literal(node) {
    return (
        ts.isNumericLiteral(node) ||
        (ts.isPrefixUnaryExpression(node) && node.operator === K.MinusToken && ts.isNumericLiteral(node.operand))
    );
}

function flags(type) {
    if (type.isUnion()) return type.types.every(flags);
    return !!(type.flags & (F.NumberLike | F.BooleanLike));
}

function numericPrimitives(type) {
    if (type.isUnion()) return type.types.every(numericPrimitives);
    return !!(type.flags & (F.NumberLike | F.BooleanLike | F.StringLike));
}

function number(node, other, ch, write = false) {
    const { checker } = ch;
    const type = checker.getTypeAtLocation(node);
    if (type.flags & (F.Any | F.Never | F.BigIntLike) || primitive(type) === 'number') return;
    if (!write && numericPrimitives(type)) {
        ch.insert(node.getStart(), '(+(');
        ch.insert(node.end, '))');
    } else if (checker.isTypeAssignableTo(checker.getNumberType(), type)) {
        // Unresolved numeric slots and overloaded readers have a numeric
        // branch. Preserve the original expression and its coercion timing.
        ch.view(node, 'number');
    } else if (!write && literal(other) && !(type.flags & F.ESSymbolLike)) {
        // Materialize ToNumber only for a primitive or next to a literal,
        // never moving a valueOf call across another effectful expression.
        ch.insert(node.getStart(), '(+(');
        ch.insert(node.end, '))');
    }
}

function accumulator(expr, ch) {
    const { left, right, operatorToken } = expr;
    const { checker } = ch;
    const op = operatorToken.getText();
    if (!['|=', '&=', '^='].includes(op) || primitive(checker.getTypeAtLocation(left)) !== 'boolean') return false;
    // For these two destinations, repeating the reference cannot re-evaluate
    // a receiver or subscript. A property getter still runs exactly once.
    if (!ts.isIdentifier(left) && !(ts.isPropertyAccessExpression(left) && left.expression.kind === K.ThisKeyword)) return false;
    const decl = checker.getSymbolAtLocation(left)?.valueDeclaration;
    if (
        !decl ||
        decl.getSourceFile() !== ch.sf ||
        !(ts.isVariableDeclaration(decl) || ts.isPropertySignature(decl) || ts.isParameter(decl))
    )
        return false;
    if (ts.isVariableDeclaration(decl) && decl.parent.flags & ts.NodeFlags.Const) return false;
    if (!flags(checker.getTypeAtLocation(right))) return false;
    if (!decl.type) ch.insert(decl.name.end, ': boolean | number');
    else if (decl.type.kind === K.BooleanKeyword) ch.replace(decl.type, 'boolean | number');
    else if (!checker.isTypeAssignableTo(checker.getNumberType(), checker.getTypeAtLocation(decl.type))) return false;
    // Read the accumulator before the RHS, including when the latter re-enters
    // this function and writes the same variable. Bitwise results are numbers.
    ch.replace(operatorToken, '= +' + left.getText() + ' ' + op[0]);
    ch.insert(right.getStart(), '+(');
    ch.insert(right.end, ')');
    return true;
}

function arithmeticOperation(expr, ch) {
    const { left, right } = expr;
    const op = expr.operatorToken.getText();
    const assign = op.endsWith('=');
    const operator = assign ? op.slice(0, -1) : op;
    if (!arithmetic.has(operator)) return;
    if (assign && accumulator(expr, ch)) return;
    if (
        op === '-' &&
        ts.isIdentifier(left) &&
        ts.isCallExpression(right) &&
        right.expression.getText() === 'Date.now' &&
        !right.arguments.length
    ) {
        const type = ch.checker.getTypeAtLocation(left);
        if (
            ['high', 'low'].every((key) => {
                const field = ch.checker.getPropertyOfType(type, key);
                return field && primitive(ch.checker.getTypeOfSymbolAtLocation(field, left)) === 'number';
            })
        ) {
            // Legacy login subtracts the raw two-word object. Read both
            // operands before ToNumber, even if the clock re-enters JS.
            const statement = ts.findAncestor(expr, (n) => ts.isStatement(n) && n.parent === ch.sf);
            if (!statement) return;
            let helper = 'timeUntilExpiry';
            while (ch.sf.text.includes(helper)) helper += '_';
            ch.insert(
                statement.getStart(),
                'const ' + helper + ' = (value: { high: number; low: number }, now: number) => +value - now;\n'
            );
            ch.insert(left.getStart(), helper + '(');
            ch.replace(expr.operatorToken, ',');
            ch.insert(right.end, ')');
            return;
        }
    }
    number(left, right, ch, assign);
    number(right, left, ch);
}

function binary(expr, ch) {
    const { left, right } = expr;
    const op = expr.operatorToken.getText();
    if (!relation.has(op) && op !== '+' && op !== '+=') return;
    const { checker } = ch;
    const a = checker.getTypeAtLocation(left);
    const b = checker.getTypeAtLocation(right);
    const [value, other, type] = primitive(a) === 'number' ? [right, left, b] : [left, right, a];
    if (primitive(checker.getTypeAtLocation(other)) !== 'number') return;
    if (relation.has(op) && type.getCallSignatures().length && query(value, checker)) {
        // A legacy check compares a function object with a scalar. Keep
        // both operands and postpone JS coercion until after both reads.
        const type = 'number | ' + query(value, checker);
        ch.view(value, type);
        ch.view(other, type);
    } else if (relation.has(op)) number(value, other, ch);
    // Addition has a distinct string path. Do not insert a runtime numeric
    // conversion, even for an array whose elements happen to be numbers.
    else if (checker.isTypeAssignableTo(checker.getNumberType(), type)) ch.view(value, 'number');
    else if (op === '+=' && value === right && ts.isIdentifier(left) && ts.isElementAccessExpression(right) && checker.isArrayType(type)) {
        // A number-seeded accumulator becomes a string when ordinary array
        // rows are added to it. Give the += target its result type without
        // converting, flattening or reading the row a second time.
        const decl = checker.getSymbolAtLocation(left)?.valueDeclaration;
        if (
            decl &&
            ts.isVariableDeclaration(decl) &&
            decl.getSourceFile() === ch.sf &&
            !decl.type &&
            !(decl.parent.flags & ts.NodeFlags.Const) &&
            decl.initializer &&
            ts.isNumericLiteral(decl.initializer)
        ) {
            ch.view(decl.initializer, 'number | string');
            ch.view(left, 'string');
        }
    }
}

function original(node) {
    while (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node) || ts.isAsExpression(node)) node = node.expression;
    return node;
}

// A for..in reuses a variable which can also hold a numeric ID. Its key
// remains a string when used for property access. Recover the empty-object
// dictionary at the declaration rather than coercing each key to a number.
function dictionary(item, ch) {
    const root = original(item.expression);
    if (!ts.isIdentifier(root)) return false;
    const { checker } = ch;
    const symbol = checker.getSymbolAtLocation(root);
    const decl = symbol?.valueDeclaration;
    if (!decl || !ts.isVariableDeclaration(decl) || decl.getSourceFile() !== ch.sf || !decl.type || decl.parent.flags & ts.NodeFlags.Const)
        return false;
    const key = checker.getTypeAtLocation(item.argumentExpression);
    if (!key.isUnion() || !key.types.some((t) => t.flags & F.StringLike) || !key.types.some((t) => t.flags & F.NumberLike)) return false;
    let writes = 0,
        valid = true;
    function initialize(expr) {
        if (!expr || expr.kind === K.NullKeyword || (ts.isIdentifier(expr) && expr.text === 'undefined')) return;
        if (ts.isObjectLiteralExpression(expr) && !expr.properties.length) writes++;
        else valid = false;
    }
    initialize(decl.initializer);
    walk(ch.sf, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
        const left = original(n.left);
        if (ts.isIdentifier(left) && left.text === root.text && checker.getSymbolAtLocation(left) === symbol) initialize(n.right);
    });
    if (!valid || !writes) return false;
    const candidates = ts.isUnionTypeNode(decl.type) ? decl.type.types : [decl.type];
    const container = candidates.find((t) => ts.isArrayTypeNode(t) || (ts.isTypeReferenceNode(t) && t.typeName.getText() === 'Record'));
    if (!container) return false;
    if (ts.isArrayTypeNode(container)) {
        ch.replace(container, 'Record<string, ' + container.elementType.getText() + '>');
    } else {
        const index = container.typeArguments?.[0];
        if (index?.kind !== K.NumberKeyword && index?.kind !== K.StringKeyword) return false;
        if (index.kind === K.NumberKeyword) ch.replace(index, 'string');
    }
    // Drop a stale array view introduced when the key was still unresolved.
    if (item.expression !== root && item.expression.getText().includes(' as ')) {
        ch.replace(item.expression, root.text + (container !== decl.type ? '!' : ''));
    }
    return true;
}

function indexOperator(d, n, ch) {
    const item = ts.findAncestor(
        n,
        (p) =>
            ts.isElementAccessExpression(p) && p.argumentExpression.getStart() <= d.start && p.argumentExpression.end >= d.start + d.length
    );
    if (!item) return false;
    if (d.code === 7015) return dictionary(item, ch);
    const { checker } = ch;
    const key = item.argumentExpression;
    const type = checker.getTypeAtLocation(key);
    if (
        type.isUnion() &&
        type.types.some((t) => t.flags & F.NumberLike) &&
        type.types.some((t) => t.flags & F.Object) &&
        checker.getIndexTypeOfType(checker.getNonNullableType(checker.getTypeAtLocation(item.expression)), ts.IndexKind.Number)
    ) {
        // Some mesh readers return either a vertex number or an entire typed
        // array. Repeating a non-null assertion cannot select the scalar path.
        const base = original(key);
        if (base !== key && ts.isNonNullExpression(key) && ts.isIdentifier(base)) {
            ch.replace(key, '(' + base.text + ' as number)');
        } else ch.view(key, 'number');
        return true;
    }
    // One archive cache cleanup path performs a discarded property read on
    // a method. A plain record or undefined becomes a string key. Never turn
    // the access into a method call, or read the record a second time.
    if (
        ts.isExpressionStatement(item.parent) &&
        ts.isPropertyAccessExpression(item.expression) &&
        ts.isIdentifier(item.expression.expression) &&
        ts.isElementAccessExpression(key) &&
        checker.getTypeAtLocation(item.expression).getCallSignatures().length &&
        checker.getPropertyOfType(checker.getNonNullableType(type), 'name') &&
        checker.getPropertyOfType(checker.getNonNullableType(type), 'size')
    ) {
        ch.view(item.expression, 'typeof ' + item.expression.getText() + ' & Record<string, void>');
        ch.insert(key.getStart(), '`${');
        ch.insert(key.end, '}`');
        return true;
    }
    return false;
}

// A void signature does not say whether a function returns a value. Check
// the actual implementation before inferring undefined on the observed call.
function missingReturn(node, ch) {
    const { checker } = ch;
    if (ts.isIdentifier(node)) {
        const decl = checker.getSymbolAtLocation(node)?.valueDeclaration;
        if (!decl || !ts.isVariableDeclaration(decl) || !(decl.parent.flags & ts.NodeFlags.Const)) return false;
        node = decl.initializer;
    }
    if (
        !node ||
        !ts.isCallExpression(node) ||
        !ts.isPropertyAccessExpression(node.expression) ||
        !(checker.getTypeAtLocation(node).flags & F.Void)
    )
        return false;
    const target = node.expression;
    if (!ts.isIdentifier(target.expression)) return false;
    const owner = checker.getSymbolAtLocation(target.expression);
    const decl = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
    if (
        !owner ||
        !decl ||
        decl.getSourceFile() !== ch.sf ||
        !ts.isPropertySignature(decl) ||
        !decl.type ||
        !ts.isFunctionTypeNode(decl.type) ||
        decl.type.type.kind !== K.VoidKeyword
    )
        return false;
    const writes = [];
    walk(ch.sf, (n) => {
        if (
            ts.isBinaryExpression(n) &&
            n.operatorToken.kind === K.EqualsToken &&
            ts.isPropertyAccessExpression(n.left) &&
            n.left.name.text === target.name.text &&
            ts.isIdentifier(n.left.expression) &&
            checker.getSymbolAtLocation(n.left.expression) === owner
        )
            writes.push(n.right);
    });
    const [fn] = writes;
    if (writes.length !== 1 || !ts.isFunctionExpression(fn) || fn.modifiers || fn.asteriskToken || fn.type?.kind !== K.VoidKeyword)
        return false;
    let returnsValue = false;
    walk(fn.body, (n) => {
        if (ts.isReturnStatement(n) && n.expression) returnsValue = true;
    });
    if (returnsValue) return false;
    ch.replace(decl.type.type, 'undefined');
    ch.replace(fn.type, 'undefined');
    return true;
}

export function operators(d, n, ch) {
    if (d.code === 7015 || d.code === 2538) return indexOperator(d, n, ch);
    if (d.code === 1345) return missingReturn(n, ch);
    if (d.code === 2774) {
        // A method-presence test does not invoke the method. Only force the
        // existing truthiness conversion in a statement's boolean condition.
        let test = n;
        while (ts.isParenthesizedExpression(test.parent)) test = test.parent;
        const p = test.parent;
        if ((ts.isIfStatement(p) || ts.isWhileStatement(p) || ts.isDoStatement(p)) && p.expression === test) {
            ch.insert(n.getStart(), '!!(');
            ch.insert(n.end, ')');
        }
        return;
    }
    if (d.code === 2678) {
        const stmt = ts.findAncestor(n, ts.isSwitchStatement);
        if (stmt) widenState(stmt.expression, n, ch);
        return;
    }
    // 2362/2363 highlight one operand, which may be a binary expression
    // itself. The other diagnostics highlight the operation as a whole.
    const expr = ts.findAncestor(d.code === 2362 || d.code === 2363 ? n.parent : n, ts.isBinaryExpression);
    if (!expr) return;
    if (d.code === 2367) equality(expr, ch);
    else if (d.code === 2365) binary(expr, ch);
    else if ([2447, 2362, 2363].includes(d.code)) arithmeticOperation(expr, ch);
}

// Object.create(DecodeStream.prototype) loses the derived receiver in
// TypeScript. Identify the derived constructor and methods by their writes,
// the two field reads in getCode, and the tuple returned by the table builder.
function flateReceivers(assignment, read, resize, buffer) {
    const body = assignment.parent.parent;
    if (!ts.isBlock(body) || !ts.isFunctionExpression(body.parent) || body.parent.type) return;
    const owner = assignment.left.expression.text;
    const ctor = body.statements.find((s) => ts.isFunctionDeclaration(s) && s.name?.text === owner);
    if (!ctor?.body || ctor.parameters.length !== 1 || !ctor.parameters[0].type) return;
    const bytes = ctor.parameters[0];
    const fields = new Map();
    const methods = new Map();
    const constants = new Map();
    const edits = [];
    const asType = (node, type) => edits.push([node.getStart(), node.end, type]);
    const insert = (at, text) => edits.push([at, at, text]);
    const onThis = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
    for (const stmt of ctor.body.statements) {
        const write = stmt.expression;
        if (write?.operatorToken?.kind !== K.EqualsToken || !onThis(write.left)) continue;
        const value = write.right;
        if (!ts.isIdentifier(value) && !ts.isNumericLiteral(value)) return;
        fields.set(write.left.name.text, value.text === bytes.name.text ? 'ArrayLike<number>' : 'number');
    }
    if (fields.size !== 4 || ![...fields.values()].includes('ArrayLike<number>')) return;
    for (const stmt of body.statements) {
        for (const d of stmt.declarationList?.declarations ?? []) {
            const init = d.initializer;
            if (init?.kind !== K.ArrayLiteralExpression || init.elements.length !== 2 || d.type) continue;
            const [symbols, width] = init.elements;
            if (ts.isNewExpression(symbols) && symbols.expression.getText() === 'Uint32Array' && ts.isNumericLiteral(width)) {
                constants.set(d.name.text, d);
            }
        }
        const write = stmt.expression;
        if (write?.operatorToken?.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(write.left)) continue;
        const target = write.left.expression;
        if (!ts.isPropertyAccessExpression(target) || target.name.text !== 'prototype' || target.expression.text !== owner) continue;
        if (!ts.isFunctionExpression(write.right)) return;
        methods.set(write.left.name.text, write.right);
    }
    const decode = methods.get(read);
    if (constants.size !== 2 || methods.size !== 4 || !decode || decode.parameters.length) return;
    let bits, code, table;
    for (const [name, fn] of methods) {
        if (fn === decode) continue;
        const [p] = fn.parameters;
        if (fn.parameters.length !== 1 || !p.type) return;
        const ret = fn.body.statements.at(-1);
        if (!ret || !ts.isReturnStatement(ret) || !ret.expression) return;
        if (ts.isArrayLiteralExpression(ret.expression) && ret.expression.elements.length === 2 && !fn.type) {
            table = name;
            insert(fn.body.pos, ': ZlibHuffmanTable');
        } else if (fn.type?.kind === K.NumberKeyword) {
            const reads = fn.body.statements.slice(0, 2).map((s) => s.declarationList?.declarations[0]?.initializer);
            if (
                reads.every(
                    (n, i) =>
                        n?.kind === K.ElementAccessExpression &&
                        n.expression.text === p.name.text &&
                        n.argumentExpression.text === String(i)
                )
            ) {
                code = name;
                asType(p.type, 'ZlibHuffmanTable');
            } else if (p.type.kind === K.NumberKeyword) bits = name;
        }
    }
    if (!bits || !code || !table) return;
    const locals = new Map();
    const tuples = new Set();
    const arrays = new Map();
    let output;
    walk(decode.body, (node) => {
        if (ts.isVariableDeclaration(node)) {
            locals.set(node.name.text, node);
            const init = node.initializer;
            if (init && ts.isCallExpression(init) && init.expression.getText() === 'Array') arrays.set(node.name.text, init);
        }
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken && ts.isIdentifier(node.left)) {
            const rhs = node.right;
            if (onThis(rhs) && rhs.name.text === buffer) output = node.left.text;
            if (ts.isIdentifier(rhs) && constants.has(rhs.text)) tuples.add(node.left.text);
        }
        if (!ts.isCallExpression(node) || !onThis(node.expression)) return;
        if (node.expression.name.text === table && node.arguments.length === 1) {
            const array = arrays.get(node.arguments[0].text);
            if (array) {
                if (!array.typeArguments) insert(array.expression.end, '<number>');
                else if (array.typeArguments[0]?.kind === K.UnknownKeyword) asType(array.typeArguments[0], 'number');
                arrays.delete(node.arguments[0].text);
            }
        }
        // Every resize here requests a non-negative output size. A null
        // buffer always forces allocation when the requested size is >= 0.
        if (node.expression.name.text === resize) insert(node.end, '!');
    });
    if (tuples.size !== 2 || !locals.get(output)?.type) return;
    for (const name of tuples) {
        const decl = locals.get(name);
        if (!decl?.type) return;
        asType(decl.type, 'ZlibHuffmanTable');
    }
    for (const d of constants.values()) insert(d.name.end, ': ZlibHuffmanTable');
    asType(locals.get(output).type, 'Uint8Array | null');
    // The copy loops test capacity and resize before any indexed access.
    walk(decode.body, (n) => {
        if (ts.isElementAccessExpression(n) && n.expression.text === output) insert(n.expression.end, '!');
    });
    for (const fn of [ctor, ...methods.values()]) insert(fn.parameters.pos, 'this: ZlibFlateState' + (fn.parameters.length ? ', ' : ''));
    asType(bytes.type, 'ArrayLike<number>');
    insert(body.pos, ': (this: ZlibFlateState, bytes: ArrayLike<number>) => void');
    const shape = [
        '',
        'type ZlibHuffmanTable = [symbols: Uint32Array, maxBits: number];',
        '',
        'interface ZlibFlateState extends ZlibDecodeState {',
        ...[...fields].map(([name, type]) => '    ' + name + ': ' + type + ';'),
        '    ' + bits + '(count: number): number;',
        '    ' + code + '(table: ZlibHuffmanTable): number;',
        '    ' + table + '(lengths: number[]): ZlibHuffmanTable;',
        '}',
        ''
    ];
    return { edits, shape };
}

// Zlib replaces DecodeStream.prototype with an object literal. Its functions
// operate on an initialized stream, not the literal itself. Match the actual
// constructor and its two callbacks even when both property names are
// obfuscated. The four initializers and byte allocation determine the fields.
export function zlibReceivers(source) {
    const unit = ts.createSourceFile('Zlib.ts', source, ts.ScriptTarget.Latest, true);
    if (unit.parseDiagnostics.length || unit.statements.some((n) => n.name?.text === 'ZlibDecodeState')) return source;
    const prototypes = [];
    const derived = [];
    const implementations = new Set();
    walk(unit, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(n.left)) return;
        const { left, right } = n;
        if (left.name.text === 'prototype' && ts.isIdentifier(left.expression) && ts.isObjectLiteralExpression(right)) {
            prototypes.push(n);
        }
        if (
            left.name.text === 'prototype' &&
            ts.isIdentifier(left.expression) &&
            ts.isCallExpression(right) &&
            right.expression.getText() === 'Object.create' &&
            right.arguments.length === 1 &&
            ts.isPropertyAccessExpression(right.arguments[0]) &&
            right.arguments[0].name.text === 'prototype'
        )
            derived.push(n);
        if (
            ts.isPropertyAccessExpression(left.expression) &&
            left.expression.name.text === 'prototype' &&
            ts.isFunctionExpression(right) &&
            !right.parameters.length
        )
            implementations.add(left.name.text);
    });
    if (prototypes.length !== 1) return source;
    const [assignment] = prototypes;
    const block = assignment.parent.parent;
    if (!ts.isBlock(block)) return source;
    const ctor = block.statements.find((s) => ts.isFunctionDeclaration(s) && s.name?.text === assignment.left.expression.text);
    if (!ctor?.body || ctor.body.statements.length !== 4) return source;
    const fields = new Map();
    let buffer;
    function onThis(expr) {
        return ts.isPropertyAccessExpression(expr) && expr.expression.kind === K.ThisKeyword;
    }
    for (const stmt of ctor.body.statements) {
        if (!ts.isExpressionStatement(stmt) || !ts.isBinaryExpression(stmt.expression)) return source;
        const { left, right, operatorToken } = stmt.expression;
        if (operatorToken.kind !== K.EqualsToken || !onThis(left)) return source;
        if (ts.isNumericLiteral(right) && right.text === '0') fields.set(left.name.text, 'number');
        else if (right.kind === K.FalseKeyword) fields.set(left.name.text, 'boolean');
        else if (right.kind === K.NullKeyword) {
            buffer = left.name.text;
            fields.set(buffer, 'Uint8Array | null');
        } else return source;
    }
    if (!buffer || fields.size !== 4) return source;

    const calls = new Map();
    const receivers = [ctor];
    let resize;
    const edits = [];
    function bytes(expr) {
        return onThis(expr) && expr.name.text === buffer;
    }
    for (const method of assignment.right.properties) {
        if (!ts.isPropertyAssignment(method) || !ts.isIdentifier(method.name) || !ts.isFunctionExpression(method.initializer))
            return source;
        const fn = method.initializer;
        receivers.push(fn);
        const locals = new Map();
        walk(fn.body, (n) => {
            if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) locals.set(n.name.text, n.initializer);
            if (ts.isCallExpression(n) && onThis(n.expression)) calls.set(n.expression.name.text, n.arguments.length);
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && bytes(n.left) && ts.isIdentifier(n.right)) {
                const init = locals.get(n.right.text);
                if (init && ts.isNewExpression(init) && ts.isIdentifier(init.expression) && init.expression.text === 'Uint8Array') {
                    resize = method.name.text;
                }
            }
            // The copy runs only while the old byte length is positive.
            // Reader methods likewise test the buffered range before indexing.
            if (ts.isElementAccessExpression(n) || ts.isPropertyAccessExpression(n)) {
                const base = n.expression;
                if (
                    bytes(base) ||
                    (ts.isIdentifier(base) && locals.has(base.text) && bytes(locals.get(base.text)) && ts.isElementAccessExpression(n))
                )
                    edits.push([base.end, base.end, '!']);
            }
            // makeSubStream forwards exactly (buffer, start, length, dictionary)
            // to the external Stream constructor modeled by globals.mjs.
            if (
                ts.isNewExpression(n) &&
                ts.isIdentifier(n.expression) &&
                n.expression.text === 'Stream' &&
                n.arguments?.length === 4 &&
                bytes(n.arguments[0]) &&
                fn.parameters.length === 3 &&
                fn.parameters.every((p, i) => p.type && ts.isIdentifier(n.arguments[i + 1]) && n.arguments[i + 1].text === p.name.text)
            ) {
                fn.parameters.forEach((p, i) => edits.push([p.type.getStart(), p.type.end, i === 2 ? 'object' : 'number']));
                edits.push([n.arguments[0].end, n.arguments[0].end, '!']);
            }
        });
    }
    if (!resize || calls.get(resize) !== 1 || calls.size !== 2) return source;
    const read = [...calls.keys()].find((name) => name !== resize);
    if (!implementations.has(read) || calls.get(read) !== 0) return source;
    const shape = [
        'interface ZlibDecodeState {',
        ...[...fields].map(([name, type]) => '    ' + name + ': ' + type + ';'),
        '    ' + resize + '(size: number): Uint8Array | null;',
        '    ' + read + '(): void;',
        '}',
        ''
    ];
    const start = unit.statements[0].getStart();
    const flate = derived.length === 1 && flateReceivers(derived[0], read, resize, buffer);
    if (flate) {
        edits.push(...flate.edits);
        shape.push(...flate.shape);
    }
    edits.push([start, start, shape.join('\n') + '\n']);
    for (const fn of receivers) {
        const first = fn.parameters[0];
        if (first?.name.text === 'this') {
            if (!first.type) return source;
            edits.push([first.type.getStart(), first.type.end, 'ZlibDecodeState']);
        } else {
            const at = fn.parameters.pos;
            edits.push([at, at, 'this: ZlibDecodeState' + (first ? ', ' : '')]);
        }
    }
    return applyEdits(source, edits);
}
