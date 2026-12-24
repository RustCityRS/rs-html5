import { ts, K, walk } from './compiler.mjs';

// A readonly field set exactly once by its constructor has the type of
// the checked input, even if the parameter itself was initially optional.
export function initializedFields(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        const values = new Map();
        walk(file, (exp) => {
            if (
                !ts.isBinaryExpression(exp) ||
                exp.operatorToken.kind !== K.EqualsToken ||
                !ts.isPropertyAccessExpression(exp.left) ||
                exp.left.expression.kind !== K.ThisKeyword
            )
                return;
            const field = checker.getSymbolAtLocation(exp.left.name)?.valueDeclaration;
            if (
                !field ||
                !ts.isPropertyDeclaration(field) ||
                !field.type ||
                !ts.isUnionTypeNode(field.type) ||
                field.initializer ||
                !(ts.getCombinedModifierFlags(field) & ts.ModifierFlags.Readonly)
            )
                return;
            if (
                ts.findAncestor(exp, ts.isFunctionLike)?.parent !== field.parent ||
                !ts.isConstructorDeclaration(ts.findAncestor(exp, ts.isFunctionLike))
            )
                return;
            if (values.has(field)) values.set(field, null);
            else values.set(field, exp.right);
        });
        for (const [field, right] of values) {
            if (!right || !ts.isIdentifier(right) || !ts.isParameter(checker.getSymbolAtLocation(right)?.valueDeclaration ?? right))
                continue;
            const defined = field.type.types.filter(
                (t) => t.kind !== K.UndefinedKeyword && !(ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword)
            );
            if (defined.length !== 1 || defined.length === field.type.types.length) continue;
            const input = checker.getTypeAtLocation(right);
            if (
                input.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never | ts.TypeFlags.Unknown) ||
                !checker.isTypeAssignableTo(input, checker.getTypeFromTypeNode(defined[0]))
            )
                continue;
            groups.push({ file, edits: [[field.type.getStart(), field.type.end, defined[0].getText()]] });
        }
    }
    return groups;
}

function globalSlot(value) {
    if (!ts.isIdentifier(value.expression) || value.expression.text !== 'globalThis' || !ts.isIntersectionTypeNode(value.type)) return;
    const [base, shape, extra] = value.type.types;
    if (
        extra ||
        !ts.isTypeQueryNode(base) ||
        base.exprName.getText() !== 'globalThis' ||
        !ts.isTypeLiteralNode(shape) ||
        shape.members.length !== 1
    )
        return;
    const [field] = shape.members;
    if (!ts.isPropertySignature(field) || !field.type || !ts.isIdentifier(field.name) || field.questionToken) return;
    if (![K.NumberKeyword, K.StringKeyword, K.BooleanKeyword].includes(field.type.kind)) return;
    return field;
}

// Prefer the real receiver for property stores, including nested writes
// such as changing an array length. Check each intermediate access.
export function memberWrites(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        const globals = new Map();
        walk(file, (access) => {
            if (!ts.isPropertyAccessExpression(access)) return;
            const cast = ts.skipParentheses(access.expression);
            if (!ts.isAsExpression(cast)) return;
            const field = globalSlot(cast);
            if (field && access.name.text === field.name.text) {
                const fn = ts.findAncestor(access, ts.isFunctionLike);
                if (!fn?.body || !ts.isBlock(fn.body) || checker.resolveName('globals', access, ts.SymbolFlags.Value, true)) return;
                if (!globals.has(fn)) globals.set(fn, new Map());
                const slots = globals.get(fn);
                const name = field.name.text;
                if (!slots.has(name)) slots.set(name, { reads: [], type: field.type.getText() });
                const entry = slots.get(name);
                entry.conflict ||= entry.type !== field.type.getText();
                entry.reads.push(access);
                return;
            }
            if (!ts.isTypeLiteralNode(cast.type) && !ts.isIntersectionTypeNode(cast.type)) return;
            if (
                !ts.isIdentifier(cast.expression) &&
                !ts.isPropertyAccessExpression(cast.expression) &&
                cast.expression.kind !== K.ThisKeyword
            )
                return;
            let value = checker.getTypeAtLocation(cast.expression);
            let prop = access;
            while (true) {
                if (
                    !value ||
                    value.flags & (ts.TypeFlags.Unknown | ts.TypeFlags.Any | ts.TypeFlags.Never) ||
                    value !== value.getNonNullableType()
                )
                    return;
                const member = value.getProperty(prop.name.text);
                if (!member) return;
                value = checker.getTypeOfSymbolAtLocation(member, prop);
                if (!ts.isPropertyAccessExpression(prop.parent) || prop.parent.expression !== prop) break;
                prop = prop.parent;
            }
            const write = prop.parent;
            if (
                !ts.isBinaryExpression(write) ||
                write.left !== prop ||
                write.operatorToken.kind !== K.EqualsToken ||
                !checker.isTypeAssignableTo(checker.getTypeAtLocation(write.right), value)
            )
                return;
            changes.push({ file, edits: [[access.expression.getStart(), access.expression.end, cast.expression.getText()]] });
        });
        for (const [fn, slots] of globals) {
            const edits = [],
                fields = [];
            for (const [name, { reads, type, conflict }] of slots) {
                if (conflict || !ts.isAssignmentTarget(reads[0])) continue;
                fields.push(name + '?: ' + type + ';');
                for (const read of reads) edits.push([read.expression.getStart(), read.expression.end, 'globals']);
            }
            if (!edits.length) continue;
            const at = fn.body.statements.find((s) => !ts.isPrologueDirective(s))?.getStart();
            if (at === undefined) continue;
            edits.push([at, at, 'const globals: typeof globalThis & { ' + fields.join(' ') + ' } = globalThis;\n']);
            changes.push({ file, edits });
        }
    }
    return changes;
}
