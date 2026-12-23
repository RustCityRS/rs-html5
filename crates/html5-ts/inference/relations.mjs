import { ts, K } from './compiler.mjs';

// A factory result can become a namespace as additional properties are
// assigned to it. Collect the writes on its lexical binding in one place.
export function augmentFactories(diags, ch, render) {
    const groups = new Map();
    const checker = ch.checker;
    for (const d of diags) {
        if (d.code !== 2339) continue;
        const access = ts.getTokenAtPosition(ch.sf, d.start).parent;
        if (!ts.isPropertyAccessExpression(access) || !ts.isIdentifier(access.expression)) continue;
        const assign = access.parent;
        if (!ts.isBinaryExpression(assign) || assign.left !== access || assign.operatorToken.kind !== K.EqualsToken) continue;
        const decl = checker.getSymbolAtLocation(access.expression)?.valueDeclaration;
        if (!decl || decl.getSourceFile() !== ch.sf || !ts.isVariableDeclaration(decl) || !decl.initializer || decl.type) continue;
        const init = decl.initializer;
        if (!ts.isCallExpression(init) || !ts.isIdentifier(init.expression)) continue;
        if (!groups.has(decl)) groups.set(decl, new Map());
        const writes = groups.get(decl);
        const type = render(checker.getTypeAtLocation(assign.right), assign.right, checker) || 'unknown';
        writes.set(access.name.text, type);
    }
    for (const [decl, writes] of groups) {
        const callee = decl.initializer.expression.text;
        ch.insert(
            decl.initializer.end,
            ' as ReturnType<typeof ' +
                callee +
                '> & {\n' +
                [...writes].map(([name, type]) => '    ' + name + ': ' + type + ';').join('\n') +
                '\n}'
        );
    }
    return groups;
}

function qualified(expr) {
    if (ts.isIdentifier(expr)) return expr.text;
    if (ts.isPropertyAccessExpression(expr)) {
        const prefix = qualified(expr.expression);
        if (prefix) return prefix + '.' + expr.name.text;
    }
}

// JavaScript modules frequently publish one function with several distinct
// argument lists. Recover an additional overload from the actual arguments,
// retaining the return type when the implementation has a visible signature.
export function overload(call, ch, render, observed) {
    if (!call || !call.arguments || ch.touched.has(call)) return;
    const checker = ch.checker;
    const target = call.expression;
    const name = qualified(target);
    if (call.typeArguments?.length && ts.isNewExpression(call) && call.arguments.length === 1) {
        const arg = call.arguments[0];
        if (checker.getTypeAtLocation(arg).flags & ts.TypeFlags.Union) ch.insert(arg.end, '!');
        else ch.view(arg, 'number');
        return;
    }
    const parameters = call.arguments.map((arg, index) => {
        const actual = checker.getTypeAtLocation(arg);
        let type;
        if (actual.flags & (ts.TypeFlags.NumberLike | ts.TypeFlags.StringLike | ts.TypeFlags.BooleanLike))
            type = render(actual, arg, checker);
        if (!type && ts.isIdentifier(arg) && !(actual.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never)) && arg.text !== 'undefined') {
            type = 'typeof ' + arg.text;
        }
        type ??= render(actual, arg, checker);
        if (!type || type.length > 270) type = 'unknown';
        return 'arg' + index + ': ' + type;
    });
    const args = parameters.join(', ');
    const construct = ts.isNewExpression(call);
    const actual = checker.getTypeAtLocation(call);
    let result = render(actual, call, checker);
    if (!result || result === 'unknown' || result === 'null' || result === 'undefined') {
        result =
            name && !construct && checker.getTypeAtLocation(target).getCallSignatures().length
                ? 'ReturnType<NonNullable<typeof ' + name + '>>'
                : observed(call, checker);
    }
    let signature = (construct ? 'new ' : '') + '(' + args + ') => ' + result;
    const original = pathType(target, checker);
    if (checker.getTypeAtLocation(target).flags & ts.TypeFlags.Never) {
        ch.view(target, signature);
        ch.touched.add(call);
        return;
    }
    if (original) signature = '(' + signature + ') & ' + original;
    else {
        const type = render(checker.getTypeAtLocation(target), target, checker);
        if (type && type.length < 550) signature = '(' + type + ') & (' + signature + ')';
    }
    ch.view(target, signature);
    ch.touched.add(call);
}

// Types of a value supplied by another module can include private local
// interfaces. Keep a link to the producer instead of copying its internals.
export function producer(expr, scope, checker) {
    while (ts.isParenthesizedExpression(expr) || ts.isNonNullExpression(expr) || ts.isAsExpression(expr)) expr = expr.expression;
    const call = ts.isCallExpression(expr);
    const source = call ? expr.expression : expr;
    const result = checker.getTypeAtLocation(expr);
    if (
        result.flags & (ts.TypeFlags.Unknown | ts.TypeFlags.Any | ts.TypeFlags.Never) ||
        (!result.getProperties().length && !result.getCallSignatures().length)
    )
        return;
    const name = qualified(source);
    if (!name || /^(?:undefined|null|NaN)$/.test(name)) return;
    let root = source;
    while (ts.isPropertyAccessExpression(root)) root = root.expression;
    const symbol = checker.getSymbolAtLocation(root);
    if (!symbol || checker.resolveName(root.text, scope, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false) !== symbol) return;
    if (symbol.declarations?.some((decl) => decl.pos <= scope.pos && decl.end >= scope.end)) return;
    if (call) {
        if (!checker.getTypeAtLocation(source).getCallSignatures().length) return;
        return 'ReturnType<NonNullable<typeof ' + name + '>>';
    }
    return 'typeof ' + name;
}

export function storageType(d, left, right, ch, render, union) {
    if (!left || !right) return false;
    const checker = ch.checker;
    const target = ts.isPropertyAccessExpression(left) ? left.name : left;
    const symbol = checker.getSymbolAtLocation(target);
    const decl = symbol?.valueDeclaration ?? symbol?.declarations?.[0];
    if (!decl || decl.getSourceFile() !== ch.sf) return false;
    const variable = ts.isVariableDeclaration(decl) || ts.isParameter(decl);
    if (!variable && !ts.isPropertySignature(decl) && !ts.isMethodSignature(decl)) return false;
    if (ts.isVariableDeclaration(decl) && (!ts.isIdentifier(decl.name) || ts.isForInStatement(decl.parent.parent))) return false;
    if (ts.isParameter(decl) && (!ts.isIdentifier(decl.name) || decl.name.text === 'this')) return false;
    if (!variable && !decl.type) return false;
    const current = checker.getTypeAtLocation(left);
    const actual = checker.getTypeAtLocation(right);
    const base = render(current, left, checker);
    const other = render(actual, decl, checker);
    if (
        !decl.type &&
        variable &&
        !ts.isParameter(decl) &&
        decl.initializer &&
        base &&
        base === other &&
        ['number', 'string', 'boolean'].includes(base)
    ) {
        ch.insert(decl.name.end, ': ' + base);
        return true;
    }
    if (!decl.type || decl.type.parent !== decl) return false;
    // An allocation with only a length has no element evidence of its own.
    // Use the binding's element type, including nested arrays.
    if (
        ts.isArrayTypeNode(decl.type) &&
        ts.isNewExpression(right) &&
        ts.isIdentifier(right.expression) &&
        right.expression.text === 'Array' &&
        right.arguments?.length === 1 &&
        right.typeArguments?.length === 1 &&
        checker.getTypeAtLocation(right.arguments[0]).flags & ts.TypeFlags.NumberLike
    ) {
        const element = decl.type.elementType.getText();
        if (element !== right.typeArguments[0].getText()) {
            ch.replace(right.typeArguments[0], element);
            return true;
        }
    }
    if (ts.isMethodSignature(decl)) {
        const signature = actual.getCallSignatures()[0];
        if (!signature) return false;
        const ret = render(signature.getReturnType(), decl, checker);
        if (ret && ret !== decl.type.getText()) {
            ch.replace(decl.type, ret);
            return true;
        }
        return false;
    }
    if (ts.isFunctionExpression(right) || ts.isArrowFunction(right)) {
        const fn = checker.getSignatureFromDeclaration(right);
        if (!fn) return false;
        const params = right.parameters
            .filter((p) => p.name.text !== 'this')
            .map((p) => p.getText())
            .join(', ');
        const ret = render(fn.getReturnType(), decl, checker) || 'unknown';
        const next = '(' + params + ') => ' + ret;
        if (!/\bany\b/.test(next) && !/\bthis\b/.test(next) && next !== decl.type.getText()) {
            ch.replace(decl.type, next);
            return true;
        }
    }
    const old = decl.type.getText();
    let type;
    if (other === 'null' || other === 'undefined') type = union([old, other]);
    else if (['undefined', 'null'].includes(old)) type = union([other || 'unknown', old]);
    else if (variable && !ts.isParameter(decl) && (!decl.initializer || ['undefined', 'null'].includes(decl.initializer.getText()))) {
        const source = producer(right, decl, checker);
        if (source && !source.includes('typeof ' + decl.name.text + '.') && !old.includes('ReturnType<') && !old.includes('typeof ')) {
            type = union([source, decl.initializer?.getText()]);
        }
    } else if (other && ['number', 'boolean', 'string'].includes(other) && base === other) type = other;
    if (!type || type === old || old.split(' | ').includes(other) || type.length > 2000) return false;
    ch.replace(decl.type, type);
    return true;
}

// Derive an expression's declared storage type without evaluating the
// expression again. Used where the flow type has narrowed to just one
// value of a shared variable (or a single member of a union).
export function pathType(node, checker, level = 0) {
    if (!node || level > 6) return;
    const inner = (x) => pathType(x, checker, level + 1);
    if (ts.isAsExpression(node)) {
        const type = node.type.getText();
        if (type.length < 600) return '(' + type + ')';
        return;
    }
    if (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) return inner(node.expression);
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken) return inner(node.right);
    if (ts.isIdentifier(node)) {
        if (node.text === 'undefined') return 'undefined';
        if (node.text === 'arguments' || !checker.getSymbolAtLocation(node)) return;
        return 'typeof ' + node.text;
    }
    if (node.kind === K.ThisKeyword) return 'typeof this';
    if (ts.isPropertyAccessExpression(node)) {
        const base = inner(node.expression);
        if (!base) return;
        const t = checker.getTypeAtLocation(node.expression);
        const clean = checker.getNonNullableType(t);
        if (!checker.getPropertyOfType(clean, node.name.text)) return;
        if (base.startsWith('typeof ') && !base.includes('[') && t === clean) return base + '.' + node.name.text;
        return 'NonNullable<' + base + ">['" + node.name.text + "']";
    }
    if (ts.isElementAccessExpression(node)) {
        const base = inner(node.expression);
        const type = checker.getNonNullableType(checker.getTypeAtLocation(node.expression));
        if (base && checker.getIndexTypeOfType(type, ts.IndexKind.Number)) return 'NonNullable<' + base + '>[number]';
    }
    if (ts.isCallExpression(node)) {
        const base = inner(node.expression);
        if (base && checker.getTypeAtLocation(node.expression).getCallSignatures().length) return 'ReturnType<NonNullable<' + base + '>>';
    }
}

// A shared JS slot may be used for several representations (for example,
// an allocated array and a lazily created integer-keyed map). Preserve the
// value of the write and retain both representations in the write type.
export function writeType(left, right, ch, render, union) {
    if (!left || !right || !ts.isBinaryExpression(left.parent) || left.parent.left !== left) return;
    const checker = ch.checker;
    const old = checker.getTypeAtLocation(left);
    const next = checker.getTypeAtLocation(right);
    const first = render(old, left, checker);
    // Prefer the factory's declared field to independent assertions on
    // each instance. Only transfer portable types across module scopes.
    if (old.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined) && ts.isPropertyAccessExpression(left)) {
        const field = checker.getSymbolAtLocation(left.name)?.valueDeclaration;
        const type = render(next, right, checker);
        if (
            field &&
            ts.isPropertyAssignment(field) &&
            ['null', 'undefined'].includes(field.initializer.getText()) &&
            type &&
            /^(?:number|boolean|string|(?:Float|Int|Uint)\d+Array(?:<ArrayBuffer(?:Like)?>)?)$/.test(type)
        ) {
            const changes = ch.forFile(field.getSourceFile());
            if (changes) {
                changes.view(field.initializer, union([first, type.replace(/<ArrayBuffer>$/, '')]));
                return;
            }
        }
    }
    if (
        old.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined) &&
        (next.flags & ts.TypeFlags.Unknown || render(next, right, checker) === '{} | null')
    ) {
        if (ts.isElementAccessExpression(left) && ts.isIdentifier(left.expression)) {
            const decl = checker.getSymbolAtLocation(left.expression)?.valueDeclaration;
            if (
                decl?.type &&
                decl.getSourceFile() === ch.sf &&
                ts.isTypeReferenceNode(decl.type) &&
                decl.type.typeName.getText() === 'Record'
            ) {
                const item = decl.type.typeArguments?.[1];
                if (item && ['null', 'undefined'].includes(item.getText())) ch.replace(item, 'unknown');
                return;
            }
        }
        const ref = ts.isPropertyAccessExpression(left) ? left.name : left;
        const symbol = checker.getSymbolAtLocation(ref);
        const field = symbol?.valueDeclaration ?? symbol?.declarations?.[0];
        if (field && ts.isPropertySignature(field) && field.type && ['null', 'undefined'].includes(field.type.getText())) {
            ch.forFile(field.getSourceFile())?.replace(field.type, 'unknown');
            return;
        }
        if (field && field.getSourceFile() === ch.sf) {
            if (ts.isVariableDeclaration(field) && !field.type && ts.isIdentifier(field.name)) {
                ch.insert(field.name.end, ': ' + union([render(next, right, checker), first]));
                return;
            }
            if (ts.isPropertySignature(field) && field.type) ch.replace(field.type, 'unknown');
            if (ts.isPropertyAssignment(field)) {
                const initial = field.parent;
                const props = initial.properties.filter(ts.isPropertyAssignment);
                const names = props.map((p) => {
                    const target = render(checker.getTypeAtLocation(p.initializer), p, checker);
                    return p.name.getText() + ': ' + (target && !['null', 'undefined'].includes(target) ? target : 'unknown');
                });
                if (props.length === initial.properties.length) ch.view(initial, '{ ' + names.join('; ') + ' }');
            }
        }
        return;
    }
    if (ts.isObjectLiteralExpression(right) && !right.properties.length && first && first.endsWith('[]') && ts.isIdentifier(left)) {
        const decl = checker.getSymbolAtLocation(left)?.valueDeclaration;
        if (decl?.type && decl.getSourceFile() === ch.sf && ts.isArrayTypeNode(decl.type)) {
            ch.replace(decl.type, 'Record<number, ' + decl.type.elementType.getText() + '>');
            return;
        }
    }
    if (ts.isObjectLiteralExpression(right) && !right.properties.length) {
        const index = checker.getIndexTypeOfType(checker.getNonNullableType(old), ts.IndexKind.Number);
        const item = index && render(index, right, checker);
        if (item && item.length < 400) {
            ch.view(left, union([first || pathType(left, checker), 'Record<number, ' + item + '>']));
            return;
        }
    }
    const produced = ts.isCallExpression(right) && next.flags & ts.TypeFlags.Object && producer(right, left, checker);
    const rendered = render(next, right, checker);
    const second = produced && rendered?.length > 300 ? produced : (rendered ?? pathType(right, checker));
    if (ts.isIdentifier(left) && first === undefined && next.flags & ts.TypeFlags.Object && !second) return;
    if (next.flags & ts.TypeFlags.Unknown || second === 'unknown' || second === '{}' || second === '{} | null') {
        const target = first ?? pathType(left, checker);
        if (target) ch.view(right, target);
        return;
    }
    const previous = first?.length > 330 ? (pathType(left, checker) ?? first) : (first ?? pathType(left, checker));
    if (!previous || !second || previous === second || previous === 'unknown') return;
    if (ts.isIdentifier(left) && ['number', 'boolean', 'string'].includes(first) && ['number', 'boolean', 'string'].includes(second)) {
        const decl = checker.getSymbolAtLocation(left)?.valueDeclaration;
        if (decl && decl.getSourceFile() === ch.sf && ts.isVariableDeclaration(decl)) {
            if (decl.type) ch.replace(decl.type, union([first, second]));
            else ch.insert(decl.name.end, ': ' + union([first, second]));
            return;
        }
    }
    ch.view(left, union([previous, second]));
}
