import { identifier, K, ts, walk } from './compiler.mjs';

function unwrap(n) {
    while (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isNonNullExpression(n)) n = n.expression;
    return n;
}

function primitive(type) {
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
}

// Only a direct forwarding function has the same parameter positions as its
// constructor. Calls through pools and initializer callbacks are not evidence.
function forwarded(fn, checker) {
    if (!ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn)) return;
    let body = fn.body;
    if (ts.isBlock(body)) {
        if (body.statements.length !== 1 || !ts.isReturnStatement(body.statements[0])) return;
        body = body.statements[0].expression;
    }
    if (!body || !ts.isNewExpression(body) || body.arguments?.length !== fn.parameters.length) return;
    if (
        !fn.parameters.every(
            (p, i) =>
                ts.isIdentifier(p.name) &&
                !p.initializer &&
                !p.dotDotDotToken &&
                ts.isIdentifier(body.arguments[i]) &&
                checker.getSymbolAtLocation(body.arguments[i]) === checker.getSymbolAtLocation(p.name)
        )
    )
        return;
    return body;
}

function storedFields(cls, ctor, checker) {
    const fields = new Map();
    walk(cls, (n) => {
        if (!ts.isPropertyAccessExpression(n) || n.expression.kind !== K.ThisKeyword || !ts.isAssignmentTarget(n)) return;
        const expr = n.parent;
        const key = n.name.text;
        const param =
            ts.isBinaryExpression(expr) && expr.operatorToken.kind === K.EqualsToken && ts.isIdentifier(expr.right)
                ? checker.getSymbolAtLocation(expr.right)?.valueDeclaration
                : undefined;
        const property = checker.getSymbolAtLocation(n.name)?.valueDeclaration;
        if (
            fields.has(key) ||
            !param ||
            param.parent !== ctor ||
            !property ||
            property.getSourceFile() !== cls.getSourceFile() ||
            !ts.isPropertySignature(property) ||
            property.type?.kind !== K.UnknownKeyword
        ) {
            fields.set(key, undefined);
        } else fields.set(key, { param, property });
    });
    return fields;
}

function fieldTypes(cls, fields, param, type, edits, checker) {
    for (const [key, field] of fields) {
        if (field?.param !== param) continue;
        const annotation = field.property.type;
        edits.push([annotation.getStart(), annotation.end, type]);
        for (const method of cls.members) {
            if (!(ts.isMethodDeclaration(method) || ts.isGetAccessorDeclaration(method)) || method.body?.statements.length !== 1) continue;
            const stmt = method.body.statements[0];
            if (!ts.isReturnStatement(stmt) || !stmt.expression || !ts.isPropertyAccessExpression(stmt.expression)) continue;
            if (stmt.expression.expression.kind !== K.ThisKeyword || stmt.expression.name.text !== key) continue;
            if (checker.getSymbolAtLocation(stmt.expression.name)?.valueDeclaration !== field.property) continue;
            if (method.type?.kind === K.UnknownKeyword) edits.push([method.type.getStart(), method.type.end, type]);
            const api = field.property.parent.members.find((m) => ts.isMethodSignature(m) && m.name.text === method.name.text);
            if (api?.type?.kind === K.UnknownKeyword) edits.push([api.type.getStart(), api.type.end, type]);
        }
    }
}

export function constructorArguments(program, files) {
    const checker = program.getTypeChecker();
    const targets = new Map();
    const symbol = (n) => {
        const s = checker.getSymbolAtLocation(n);
        return s?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s;
    };
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name) continue;
            const signatures = cls.members.filter(ts.isConstructorDeclaration);
            const ctor = signatures.find((m) => m.body);
            if (!ctor || !ctor.parameters.some((p) => p.type?.kind === K.UnknownKeyword)) continue;
            targets.set(symbol(cls.name), { file, cls, ctor, signatures, calls: [] });
        }
    const wrappers = new Set();
    for (const file of files)
        for (const statement of file.statements) {
            if (!ts.isVariableStatement(statement) || !(statement.declarationList.flags & ts.NodeFlags.Const)) continue;
            for (const decl of statement.declarationList.declarations) {
                if (!decl.initializer || !ts.isIdentifier(decl.name)) continue;
                const fn = unwrap(decl.initializer);
                const call = forwarded(fn, checker);
                if (!call || !ts.isIdentifier(call.expression)) continue;
                const target = targets.get(symbol(call.expression));
                if (!target || target.file !== file || target.ctor.parameters.length !== fn.parameters.length) continue;
                wrappers.add(call);
                target.signatures.push(fn);
                targets.set(symbol(decl.name), target);
            }
        }
    const names = new Set([...targets.keys()].map((s) => s.name));
    for (const file of files) {
        for (const s of file.statements) {
            if (!ts.isImportDeclaration(s)) continue;
            const bindings = s.importClause?.namedBindings;
            if (bindings && ts.isNamedImports(bindings))
                for (const spec of bindings.elements) if (names.has(spec.propertyName?.text)) names.add(spec.name.text);
        }
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || !names.has(n.text) || !identifier(n) || ts.isImportSpecifier(n.parent) || ts.isTypeNode(n.parent))
                return;
            const target = targets.get(symbol(n));
            if (!target) return;
            let ref = n;
            while (ts.isParenthesizedExpression(ref.parent) || ts.isAsExpression(ref.parent) || ts.isNonNullExpression(ref.parent))
                ref = ref.parent;
            const call = ref.parent;
            if (wrappers.has(call)) return;
            if (
                (ts.isCallExpression(call) || ts.isNewExpression(call)) &&
                call.expression === ref &&
                call.arguments &&
                !call.arguments.some(ts.isSpreadElement)
            )
                target.calls.push(call);
            else target.escaped = true;
        });
    }
    const groups = [];
    for (const { cls, ctor, file, calls, escaped, signatures } of new Set(targets.values())) {
        if (escaped || !calls.length) continue;
        const fields = storedFields(cls, ctor, checker);
        for (const [index, param] of ctor.parameters.entries()) {
            if (param.type?.kind !== K.UnknownKeyword || param.dotDotDotToken || param.initializer || !ts.isIdentifier(param.name))
                continue;
            const observed = new Set(
                calls.map((call) => call.arguments[index] && primitive(checker.getTypeAtLocation(unwrap(call.arguments[index]))))
            );
            const [type] = observed;
            if (!type || observed.size !== 1) continue;
            const annotations = signatures.map((s) => s.parameters[index]?.type);
            if (!annotations.every((t) => t && (t.kind === K.UnknownKeyword || t.getText() === type))) continue;
            const edits = annotations.filter((t) => t.kind === K.UnknownKeyword).map((t) => [t.getStart(), t.end, type]);
            fieldTypes(cls, fields, param, type, edits, checker);
            groups.push({ file, edits, name: cls.name.text + ' constructor argument ' + (index + 1) });
        }
    }
    return groups;
}
