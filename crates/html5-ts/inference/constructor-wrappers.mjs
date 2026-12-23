import { K, ts, walk } from './compiler.mjs';
import { factoryUsers } from './factory-users.mjs';

const exported = (node) => !!(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export);
const reserved = new Set(['prototype', 'constructor', 'name', 'length', 'arguments', 'caller', '__proto__']);

function comments(file, node) {
    return (ts.getLeadingCommentRanges(file.text, node.pos) ?? []).map(({ pos, end }) => file.text.slice(pos, end));
}

// Keep the assignment order and inferred literal types of the existing
// configuration constants. Only move an uninterrupted run of initializers.
function staticFields(file, statement, decl) {
    const cast = ts.skipParentheses(decl.initializer);
    if (!ts.isAsExpression(cast)) return [];
    if (!ts.isIntersectionTypeNode(cast.type) || cast.type.types.length !== 2) return;
    const shape = cast.type.types.find(ts.isTypeLiteralNode);
    if (!shape || !shape.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type)) return;
    const properties = new Map(shape.members.map((m) => [m.name.text, m]));
    const start = file.statements.indexOf(statement) + 1;
    const fields = [];
    for (const s of file.statements.slice(start, start + properties.size)) {
        if (!ts.isExpressionStatement(s) || !ts.isBinaryExpression(s.expression) || s.expression.operatorToken.kind !== K.EqualsToken)
            return;
        const { left, right } = s.expression;
        if (!ts.isPropertyAccessExpression(left) || left.expression.getText() !== decl.name.text) return;
        const key = left.name.text;
        const field = properties.get(key);
        if (!field || reserved.has(key)) return;
        let safe = true;
        walk(right, (n) => {
            if (
                n.kind === K.ThisKeyword ||
                n.kind === K.SuperKeyword ||
                ts.isMetaProperty(n) ||
                (ts.isIdentifier(n) && ['arguments', decl.name.text].includes(n.text))
            )
                safe = false;
        });
        if (!safe) return;
        const labels = new Set([...comments(file, field), ...comments(file, s)]);
        const value = right.getText();
        const inferred =
            field.type.kind === K.NumberKeyword &&
            (ts.isNumericLiteral(right) ||
                (ts.isPrefixUnaryExpression(right) && right.operator === K.MinusToken && ts.isNumericLiteral(right.operand)));
        const annotation = inferred ? '' : ': ' + field.type.getText();
        fields.push({ statement: s, text: [...labels, 'static ' + key + annotation + ' = ' + value + ';'].join('\n') });
        properties.delete(key);
    }
    if (!properties.size) return fields;
}

function forwarding(file, statement) {
    if (
        !ts.isVariableStatement(statement) ||
        !exported(statement) ||
        !(statement.declarationList.flags & ts.NodeFlags.Const) ||
        statement.declarationList.declarations.length !== 1
    )
        return;
    const decl = statement.declarationList.declarations[0];
    if (!decl.initializer || !ts.isIdentifier(decl.name) || decl.type) return;
    const arrow = ts.skipOuterExpressions(decl.initializer);
    if (!ts.isArrowFunction(arrow) || arrow.modifiers || arrow.typeParameters) return;
    const name = decl.name.text;
    const alias = file.statements.find((s) => ts.isTypeAliasDeclaration(s) && s.name.text === name);
    if (!alias || !exported(alias) || alias.type.getText() !== name + 'Impl') return;
    const cls = file.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === alias.type.getText());
    if (!cls || cls.modifiers || cls.typeParameters || cls.end !== statement.pos) return;
    const constructors = cls.members.filter(ts.isConstructorDeclaration);
    if (constructors.length !== 1 || !constructors[0].body || constructors[0].modifiers) return;
    const ctor = constructors[0];
    let body = arrow.body;
    if (ts.isBlock(body)) {
        if (body.statements.length !== 1 || !ts.isReturnStatement(body.statements[0])) return;
        body = body.statements[0].expression;
    }
    if (
        !body ||
        !ts.isNewExpression(body) ||
        body.expression.getText() !== cls.name.text ||
        body.arguments?.length !== arrow.parameters.length ||
        ctor.parameters.length !== arrow.parameters.length
    )
        return;
    const edits = [];
    for (const [i, arg] of arrow.parameters.entries()) {
        const param = ctor.parameters[i];
        if (
            !ts.isIdentifier(arg.name) ||
            body.arguments[i].getText() !== arg.name.text ||
            arg.initializer ||
            arg.dotDotDotToken ||
            param.initializer ||
            param.dotDotDotToken ||
            param.type?.getText() !== arg.type?.getText()
        )
            return;
        if (arg.questionToken && !param.questionToken) return;
        if (!arg.questionToken && param.questionToken) edits.push([param.questionToken.getStart(), param.questionToken.end, '']);
    }
    let safe = true;
    walk(file, (n) => {
        if (!ts.isIdentifier(n)) return;
        if (n.text === cls.name.text && n !== cls.name && n !== alias.type.typeName && n !== body.expression) safe = false;
        if (n.text === 'arguments' && n.pos >= ctor.pos && n.end <= ctor.end) safe = false;
    });
    if (!safe) return;
    const fields = staticFields(file, statement, decl);
    if (!fields) return;
    const labels = new Set([...comments(file, alias), ...comments(file, statement)]);
    for (const label of comments(file, cls)) labels.delete(label);
    edits.push([alias.pos, alias.end, labels.size ? '\n' + [...labels].join('\n') : '']);
    edits.push([cls.getStart(), cls.name.end, 'export class ' + name]);
    if (fields.length) edits.push([cls.members.end, cls.members.end, '\n\n' + fields.map((f) => f.text).join('\n')]);
    edits.push([statement.pos, fields.at(-1)?.statement.end ?? statement.end, '']);
    return { file, decl, edits };
}

// A value alias whose public signature is already constructible does not need
// caller edits. Keep a separate overload only when its public inputs differ
// from the more permissive argument decoding in the implementation.
function constructorAlias(file, statement, checker) {
    if (
        !ts.isVariableStatement(statement) ||
        !exported(statement) ||
        !(statement.declarationList.flags & ts.NodeFlags.Const) ||
        statement.declarationList.declarations.length !== 1
    )
        return;
    const decl = statement.declarationList.declarations[0];
    if (!decl.initializer || !ts.isIdentifier(decl.name)) return;
    const name = decl.name.text;
    const value = ts.skipOuterExpressions(decl.initializer);
    if (!ts.isIdentifier(value) || value.text !== name + 'Impl') return;
    const alias = file.statements.find((s) => ts.isTypeAliasDeclaration(s) && s.name.text === name);
    if (!alias || !exported(alias) || alias.type.getText() !== value.text) return;
    const symbol = checker.getSymbolAtLocation(value);
    const cls = symbol?.valueDeclaration;
    if (!cls || !ts.isClassDeclaration(cls) || cls.parent !== file || cls.modifiers || cls.typeParameters) return;
    const type = decl.type ?? decl.initializer.type;
    if (!type) return;
    let signature = type;
    if (ts.isTypeLiteralNode(type)) {
        const signatures = type.members.filter(ts.isConstructSignatureDeclaration);
        if (signatures.length !== 1 || type.members.some((m) => m !== signatures[0] && m.name?.text !== 'prototype')) return;
        signature = signatures[0];
    } else if (!ts.isConstructorTypeNode(type)) return;
    if (signature.type?.getText() !== name || signature.typeParameters) return;
    const constructors = cls.members.filter(ts.isConstructorDeclaration);
    const implementation = constructors.find((m) => m.body);
    if (!implementation || constructors.length > 2 || implementation.modifiers) return;
    const edits = [
        [alias.pos, alias.end, ''],
        [cls.getStart(), cls.name.end, 'export class ' + name],
        [statement.pos, statement.end, '']
    ];
    const params = (fn) => fn.parameters.map((p) => p.getText()).join(', ');
    if (params(signature) !== params(constructors[0])) {
        const compatible = (a, b) =>
            a.parameters.length === b.parameters.length &&
            a.parameters.every((p, i) =>
                checker.isTypeAssignableTo(checker.getTypeAtLocation(p), checker.getTypeAtLocation(b.parameters[i]))
            );
        if (!compatible(signature, implementation) && !compatible(implementation, signature)) return;
        const overload = 'constructor(' + params(signature) + ');';
        const ctor = constructors[0];
        if (!ctor.body) edits.push([ctor.getStart(), ctor.end, overload]);
        else edits.push([ctor.getStart(), ctor.getStart(), [overload, ...comments(file, ctor), ''].join('\n')]);
    }
    walk(file, (n) => {
        if (
            !ts.isIdentifier(n) ||
            n.text !== value.text ||
            n === cls.name ||
            n === value ||
            n === alias.type.typeName ||
            checker.getSymbolAtLocation(n) !== symbol
        )
            return;
        edits.push([n.getStart(), n.end, name]);
    });
    return edits;
}

export function constructorWrappers(program, files) {
    const checker = program.getTypeChecker();
    const changes = new Map();
    function add(file, edit) {
        if (!changes.has(file)) changes.set(file, []);
        changes.get(file).push(edit);
    }
    const candidates = new Map();
    for (const file of files) {
        if (!file.text.includes('Impl') || !file.text.includes('export type ') || file.fileName.includes('/host/')) continue;
        for (const statement of file.statements) {
            const entry = forwarding(file, statement);
            if (entry) candidates.set(entry.decl, entry);
            else for (const edit of constructorAlias(file, statement, checker) ?? []) add(file, edit);
        }
    }
    for (const [decl, sites] of factoryUsers(files, checker, candidates)) {
        const { file, edits } = candidates.get(decl);
        for (const edit of edits) add(file, edit);
        for (const [target, edit] of sites) add(target, edit);
    }
    return [...changes].map(([file, edits]) => ({ file, edits }));
}
