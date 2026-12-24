import { K, ts } from './compiler.mjs';
import { identities } from './identities.mjs';

const F = ts.TypeFlags;
function exits(node) {
    if (ts.isReturnStatement(node) || ts.isThrowStatement(node)) return true;
    if (ts.isBlock(node)) return node.statements.length && exits(node.statements.at(-1));
    return ts.isIfStatement(node) && node.elseStatement && exits(node.thenStatement) && exits(node.elseStatement);
}

// A getter may call through a constructor parameter that only became
// concrete after lifting the owner. Revisit all of its return paths, without
// using an assertion to establish a producer's public return type.
export function lateResults(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('unknown') || file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || cls.typeParameters) continue;
            for (const fn of cls.members) {
                if (
                    !ts.isMethodDeclaration(fn) ||
                    !fn.body ||
                    fn.type?.kind !== K.UnknownKeyword ||
                    fn.typeParameters ||
                    fn.asteriskToken ||
                    ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Async ||
                    !exits(fn.body)
                )
                    continue;
                const results = new Set();
                let nullable = false,
                    optional = false;
                function observe(value) {
                    if (!value) {
                        optional = true;
                        return;
                    }
                    const expr = ts.skipParentheses(value);
                    if (ts.isConditionalExpression(expr)) {
                        observe(expr.whenTrue);
                        observe(expr.whenFalse);
                        return;
                    }
                    if (ts.isAsExpression(expr)) {
                        results.add(undefined);
                        return;
                    }
                    const type = checker.getTypeAtLocation(expr);
                    for (const part of type.isUnion() ? type.types : [type]) {
                        const actual = part.getConstraint() ?? part;
                        if (part.flags & F.Never) continue;
                        if (part.flags & F.Null) nullable = true;
                        else if (part.flags & F.Undefined) optional = true;
                        else if (part.flags & F.NumberLike) results.add('number');
                        else if (part.flags & F.StringLike) results.add('string');
                        else if (part.flags & F.BooleanLike) results.add('boolean');
                        else results.add(byType.get(actual));
                    }
                }
                function visit(n) {
                    if (ts.isFunctionLike(n) || ts.isClassLike(n)) return;
                    if (ts.isReturnStatement(n)) observe(n.expression);
                    else ts.forEachChild(n, visit);
                }
                visit(fn.body);
                const [candidate] = results;
                if (!candidate || results.size !== 1 || candidate.kind === 'factory') continue;
                const group =
                    typeof candidate === 'string'
                        ? { file, edits: [[fn.type.getStart(), fn.type.end, candidate]] }
                        : replacement({ node: fn.type, candidate }, checker);
                if (!group) continue;
                if (nullable) group.edits[0][2] += ' | null';
                if (optional) group.edits[0][2] += ' | undefined';
                groups.push(group);
            }
        }
    }
    return groups;
}
