import { K, ts, walk } from './compiler.mjs';

function throwsOnly(statement) {
    if (ts.isBlock(statement) && statement.statements.length === 1) statement = statement.statements[0];
    return ts.isThrowStatement(statement);
}

// Only a rejected missing argument makes a parameter mandatory. Preserve
// overload selectors such as "if (a === undefined && b === undefined)".
function requiredInputs(ctor, checker) {
    const required = new Set();
    function collect(node, valid) {
        const expr = ts.skipParentheses(node);
        if (!ts.isBinaryExpression(expr)) return;
        const op = expr.operatorToken.kind;
        if (op === (valid ? K.AmpersandAmpersandToken : K.BarBarToken)) {
            collect(expr.left, valid);
            collect(expr.right, valid);
        } else if (
            op === (valid ? K.ExclamationEqualsEqualsToken : K.EqualsEqualsEqualsToken) &&
            ts.isIdentifier(expr.left) &&
            ts.isIdentifier(expr.right) &&
            expr.right.text === 'undefined'
        ) {
            required.add(checker.getSymbolAtLocation(expr.left)?.valueDeclaration);
        }
    }
    for (const s of ctor.body.statements) {
        if (ts.isExpressionStatement(s) || ts.isVariableStatement(s) || ts.isClassDeclaration(s)) continue;
        if (ts.isIfStatement(s)) {
            if (throwsOnly(s.thenStatement)) collect(s.expression, false);
            else if (s.elseStatement && throwsOnly(s.elseStatement)) collect(s.expression, true);
        }
        break;
    }
    return required;
}

function supplied(checker, call, index) {
    const arg = call.arguments?.[index];
    if (!arg) return false;
    const actual = checker.getTypeAtLocation(ts.skipOuterExpressions(arg));
    // A list passing itself supplies its instance even when the checker
    // represents that receiver as a polymorphic type parameter.
    const type = actual.isThisType ? actual.getConstraint() : actual;
    if (!type) return false;
    const absent =
        ts.TypeFlags.Any |
        ts.TypeFlags.Unknown |
        ts.TypeFlags.Never |
        ts.TypeFlags.TypeParameter |
        ts.TypeFlags.Undefined |
        ts.TypeFlags.Void;
    return !(type.flags & absent) && !(type.isUnion() && type.types.some((t) => t.flags & absent));
}

// Check the unasserted arguments even when the public overload accepted
// unknown. A cast around a constructor must not hide a conflicting caller.
function accepts(checker, ctor, call) {
    const args = call.arguments ?? [];
    if (args.length > ctor.parameters.length || args.some(ts.isSpreadElement)) return false;
    return ctor.parameters.every((p, i) => {
        const arg = args[i];
        if (!arg) return !!p.questionToken || !!p.initializer;
        const type = checker.getTypeAtLocation(ts.skipOuterExpressions(arg));
        const expected = checker.getTypeAtLocation(p);
        return !(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never)) && checker.isTypeAssignableTo(type, expected);
    });
}

function redundant(checker, signature, ctor, required) {
    const access = ts.ModifierFlags.Private | ts.ModifierFlags.Protected;
    if ((ts.getCombinedModifierFlags(signature) & access) !== (ts.getCombinedModifierFlags(ctor) & access)) return false;
    if (signature.parameters.length !== ctor.parameters.length) return false;
    return signature.parameters.every((p, i) => {
        const q = ctor.parameters[i];
        if (p.dotDotDotToken || !p.type || !q.type || (!p.questionToken && q.questionToken && !required.has(q))) return false;
        const implementation = checker.getTypeAtLocation(q);
        const published = checker.getTypeAtLocation(p);
        return (
            checker.isTypeAssignableTo(implementation, published) ||
            (required.has(q) && checker.isTypeAssignableTo(checker.getTypeFromTypeNode(q.type), published))
        );
    });
}

export function constructorOverloads(program, files) {
    const checker = program.getTypeChecker(),
        classes = new Map();
    for (const file of files) {
        if (!file.text.includes('constructor')) continue;
        walk(file, (cls) => {
            if (!ts.isClassDeclaration(cls) || cls.typeParameters?.length) return;
            const declarations = cls.members.filter(ts.isConstructorDeclaration);
            const ctor = declarations.find((c) => c.body);
            if (!ctor || declarations.length > 2 || ctor.parameters.some((p) => p.dotDotDotToken)) return;
            const signature = declarations.find((c) => !c.body);
            if (!signature && !ctor.parameters.some((p) => p.questionToken)) return;
            classes.set(cls, { ctor, signature, calls: [] });
        });
    }
    if (!classes.size) return [];
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isNewExpression(n) && !(ts.isCallExpression(n) && n.expression.kind === K.SuperKeyword)) return;
            const type = checker.getTypeAtLocation(ts.skipOuterExpressions(n.expression));
            const cls = type.getSymbol()?.valueDeclaration ?? checker.getResolvedSignature(n)?.declaration?.parent;
            classes.get(cls)?.calls.push(n);
        });
    const changes = [];
    for (const { ctor, signature, calls } of classes.values()) {
        if (!calls.length || !calls.every((c) => accepts(checker, ctor, c))) continue;
        const file = ctor.getSourceFile(),
            edits = [];
        const guarded = requiredInputs(ctor, checker);
        const required = new Set();
        for (const [i, param] of ctor.parameters.entries()) {
            if (!param.questionToken) continue;
            if (!guarded.has(param) || !calls.every((c) => supplied(checker, c, i))) break;
            required.add(param);
            edits.push([param.questionToken.getStart(), param.questionToken.end, '']);
        }
        if (signature) {
            if (!redundant(checker, signature, ctor, required)) continue;
            const before = file.text.slice(signature.pos, signature.getStart()).trim();
            const after = file.text.slice(ctor.pos, ctor.getStart()).trim();
            // Keep a single mapping when both declarations share a comment.
            edits.push([before === after ? signature.pos : signature.getStart(), signature.end, '']);
        }
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
