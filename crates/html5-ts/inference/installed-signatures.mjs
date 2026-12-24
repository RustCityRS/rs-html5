import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const signature = (f) => f.type && ts.isFunctionTypeNode(f.type) && !f.type.parameters.length && f.type.type.kind === K.VoidKeyword;

// A placeholder that only throws tells us nothing about the inputs.
// The functions actually installed on the instances do. A shorter
// implementation may intentionally ignore trailing arguments.
export function installedSignatures(program, files, replace) {
    const c = program.getTypeChecker();
    const slots = new Map();
    for (const file of files) {
        if (!file.text.includes('throw ')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || cls.typeParameters) continue;
            const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
            if (!ctor) continue;
            for (const stmt of ctor.body.statements) {
                if (!ts.isExpressionStatement(stmt) || !assign(stmt.expression)) continue;
                const { left, right } = stmt.expression;
                if (
                    !ts.isPropertyAccessExpression(left) ||
                    left.expression.kind !== K.ThisKeyword ||
                    !ts.isArrowFunction(right) ||
                    right.parameters.length ||
                    !ts.isBlock(right.body) ||
                    right.body.statements.length !== 1 ||
                    !ts.isThrowStatement(right.body.statements[0])
                )
                    continue;
                const decl = c.getSymbolAtLocation(left.name)?.valueDeclaration;
                if (decl?.parent === cls && ts.isPropertyDeclaration(decl) && signature(decl) && !decl.initializer) slots.set(decl, []);
            }
        }
    }
    if (!slots.size) return [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        for (const stmt of file.statements) {
            if (!ts.isExpressionStatement(stmt) || !assign(stmt.expression)) continue;
            const cast = ts.skipParentheses(stmt.expression.left),
                fn = stmt.expression.right;
            if (
                !ts.isAsExpression(cast) ||
                !ts.isUnionTypeNode(cast.type) ||
                !ts.isPropertyAccessExpression(cast.expression) ||
                !ts.isArrowFunction(fn)
            )
                continue;
            const d = c.getSymbolAtLocation(cast.expression.name)?.valueDeclaration;
            if (slots.has(d)) slots.get(d).push(fn);
        }
    }
    const changes = [];
    let index;
    for (const [field, functions] of slots) {
        const arity = Math.max(...functions.map((fn) => fn.parameters.length));
        if (
            arity < 1 ||
            functions.some(
                (fn) => fn.typeParameters || fn.parameters.some((p) => p.dotDotDotToken || p.initializer || p.questionToken || !p.type)
            )
        )
            continue;
        if (functions.some((fn) => !(c.getSignatureFromDeclaration(fn).getReturnType().flags & (ts.TypeFlags.Void | ts.TypeFlags.Never))))
            continue;
        const params = [],
            deps = [];
        for (let i = 0; i < arity; i++) {
            const inputs = functions.map((fn) => fn.parameters[i]).filter(Boolean);
            const actual = inputs.map((p) => c.getTypeAtLocation(p)).filter((t) => !(t.flags & ts.TypeFlags.Unknown));
            const unique = [...new Set(actual)];
            const first = unique[0];
            if (unique.length > 1) break;
            let type;
            if (!first) type = 'unknown';
            else if (first === c.getNumberType()) type = 'number';
            else if (first === c.getStringType()) type = 'string';
            else if (first === c.getBooleanType()) type = 'boolean';
            else {
                index ??= identities(c, files, true);
                const candidate = index.byType.get(first);
                if (!candidate || candidate.kind !== 'instance') break;
                const group = replace({ node: field.type, candidate }, c);
                if (!group) break;
                type = group.edits[0][2];
                if (group.dependency) deps.push(group.dependency);
            }
            const name = inputs[0].name;
            if (!ts.isIdentifier(name)) break;
            params.push(name.text + ': ' + type);
        }
        if (params.length !== arity) continue;
        const edits = [[field.type.getStart(), field.type.end, '(' + params.join(', ') + ') => void']];
        const readonly = field.modifiers?.find((m) => m.kind === K.ReadonlyKeyword);
        if (readonly) edits.push([readonly.getStart(), readonly.end, '']);
        changes.push({ file: field.getSourceFile(), edits, dependencies: deps, field: true });
    }
    return changes;
}
