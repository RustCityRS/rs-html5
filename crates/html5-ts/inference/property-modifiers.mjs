import { K, ts, walk } from './compiler.mjs';

const flags = ts.getCombinedModifierFlags;
const owner = (n) => ts.findAncestor(n, ts.isClassLike);
const write = (n) => ts.isAssignmentTarget(n) || ts.isDeleteExpression(n.parent);
const keyOf = (n) => (n && (ts.isIdentifier(n) || ts.isPrivateIdentifier(n) || ts.isStringLiteralLike(n)) ? n.text : undefined);

// The generated scripts also pass instances as structural values. A write
// through one of these views might not resolve to the declaration symbol.
// Keep a per-script name index for these uses, separate from lexical #names.
export function propertyModifiers(program, files) {
    const checker = program.getTypeChecker(),
        byName = new Map(),
        fields = new Map();
    for (const file of files) {
        if (!file.text.includes('class ')) continue;
        walk(file, (d) => {
            if (
                !ts.isPropertyDeclaration(d) ||
                !(ts.isIdentifier(d.name) || ts.isPrivateIdentifier(d.name)) ||
                flags(d) & (ts.ModifierFlags.Abstract | ts.ModifierFlags.Declare | ts.ModifierFlags.Override)
            )
                return;
            const data = { d, initialized: !!d.initializer, external: false, read: false, written: false };
            fields.set(d, data);
            if (ts.isPrivateIdentifier(d.name)) return;
            if (!byName.has(d.name.text)) byName.set(d.name.text, []);
            byName.get(d.name.text).push(data);
        });
    }
    if (!fields.size) return [];
    function expose(name, mutates = false) {
        for (const item of byName.get(name) ?? []) {
            item.external = true;
            if (mutates) item.written = true;
        }
    }
    function dynamic(expr, mutates) {
        const type = checker.getTypeAtLocation(expr);
        for (const part of type.isUnionOrIntersection() ? type.types : [type]) {
            for (const prop of part.getProperties()) {
                const item = fields.get(prop.valueDeclaration);
                if (!item || ts.isPrivateIdentifier(item.d.name)) continue;
                item.external = true;
                if (mutates) item.written = true;
            }
        }
    }
    function access(n, key) {
        const lexical = ts.isPrivateIdentifier(key);
        const list = lexical ? [fields.get(checker.getSymbolAtLocation(key)?.valueDeclaration)].filter(Boolean) : byName.get(key.text);
        if (!list?.length) return;
        const mutates = write(n);
        const self = ts.skipOuterExpressions(n.expression).kind === K.ThisKeyword;
        const scope = owner(n);
        for (const item of list) {
            const { d } = item;
            const own = scope === d.parent && self;
            // Generated prototype helpers can have an explicit this
            // parameter for an unrelated class with the same field name.
            if (self && !own && mutates && !lexical) {
                const receiver = ts.findAncestor(n, (a) => ts.isFunctionLike(a) && !ts.isArrowFunction(a))?.parameters[0];
                if (
                    receiver?.name?.getText() === 'this' &&
                    receiver.type &&
                    d.parent.name &&
                    !checker.isTypeAssignableTo(checker.getTypeAtLocation(d.parent.name), checker.getTypeFromTypeNode(receiver.type))
                )
                    continue;
            }
            if (!own) item.external = true;
            if (!mutates) {
                if (own) item.read = true;
                continue;
            }
            if (
                own &&
                ts.isConstructorDeclaration(ts.findAncestor(n, ts.isFunctionLike) ?? n) &&
                ts.isBinaryExpression(n.parent) &&
                n.parent.operatorToken.kind === K.EqualsToken
            ) {
                item.initialized = true;
                item.assigned = true;
            } else if (own || !self || !scope || !scope.members.some((m) => ts.isPropertyDeclaration(m) && m.name.text === key.text)) {
                item.written = true;
            }
        }
    }
    for (const file of files)
        walk(file, (n) => {
            if (ts.isPropertyAccessExpression(n)) access(n, n.name);
            else if (ts.isElementAccessExpression(n)) {
                if (ts.isStringLiteralLike(n.argumentExpression)) access(n, n.argumentExpression);
                else if (
                    !ts.isNumericLiteral(n.argumentExpression) &&
                    !(checker.getTypeAtLocation(n.argumentExpression).flags & ts.TypeFlags.NumberLike)
                )
                    dynamic(n.expression, write(n));
            } else if (
                ts.isPropertySignature(n) ||
                ts.isMethodSignature(n) ||
                ts.isPropertyAssignment(n) ||
                ts.isShorthandPropertyAssignment(n)
            )
                expose(keyOf(n.name));
            else if (ts.isBindingElement(n)) expose(keyOf(n.propertyName ?? n.name));
            else if (ts.isLiteralTypeNode(n) && ts.isStringLiteral(n.literal)) expose(n.literal.text);
            else if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.InKeyword && ts.isStringLiteralLike(n.left))
                expose(n.left.text);
            else if (
                ts.isCallExpression(n) &&
                ts.isPropertyAccessExpression(n.expression) &&
                n.arguments.length &&
                ts.isIdentifier(n.expression.expression) &&
                ['Object', 'Reflect'].includes(n.expression.expression.text)
            ) {
                const method = n.expression.name.text;
                const target = n.arguments[0];
                // The enumerability loop describes prototype methods only. It
                // neither reads nor writes instance data fields.
                if (
                    ts.isPropertyAccessExpression(target) &&
                    target.expression.kind === K.ThisKeyword &&
                    target.name.text === 'prototype' &&
                    (method === 'getOwnPropertyNames' ||
                        (method === 'defineProperty' &&
                            ts.isObjectLiteralExpression(n.arguments[2] ?? n) &&
                            n.arguments[2].properties.every((p) => ts.isPropertyAssignment(p) && p.name.getText() === 'enumerable')))
                )
                    return;
                if (['assign', 'defineProperties', 'defineProperty', 'set', 'deleteProperty'].includes(method))
                    dynamic(n.arguments[0], true);
                else if (['keys', 'entries', 'values', 'get', 'getOwnPropertyNames'].includes(method)) dynamic(n.arguments[0], false);
            }
        });
    const changes = new Map();
    for (const { d, external, initialized, read, written, assigned } of fields.values()) {
        const mods = flags(d);
        const hide =
            !external &&
            read &&
            !ts.isPrivateIdentifier(d.name) &&
            !d.parent.heritageClauses &&
            !d.exclamationToken &&
            !(mods & (ts.ModifierFlags.AccessibilityModifier | ts.ModifierFlags.Static)) &&
            byName.get(d.name.text).length === 1;
        const fixed = initialized && !written && !(mods & ts.ModifierFlags.Readonly);
        if (!hide && !fixed) continue;
        const file = d.getSourceFile();
        if (!changes.has(file)) changes.set(file, []);
        const edits = changes.get(file);
        if (hide) edits.push([d.getStart(), d.getStart(), 'private ']);
        if (fixed) {
            edits.push([d.name.getStart(), d.name.getStart(), 'readonly ']);
            // A readonly default of -1 or '' otherwise becomes a literal
            // type even when the constructor later supplies the real value.
            if (!d.type && d.initializer && assigned) {
                const type = checker.getTypeAtLocation(d);
                if (type.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean))
                    edits.push([d.name.end, d.name.end, ': ' + checker.typeToString(type)]);
            }
        }
    }
    return [...changes].map(([file, edits]) => ({ file, edits }));
}
