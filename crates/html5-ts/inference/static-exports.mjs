import { K, ts, walk, applyEdits } from './compiler.mjs';
import { classMethodEdits } from './class-signatures.mjs';

const reserved = new Set(['constructor', 'prototype', '__proto__', 'caller', 'arguments']);
const scalar = (n) =>
    ts.isNumericLiteral(n) ||
    ts.isStringLiteral(n) ||
    n.kind === K.TrueKeyword ||
    n.kind === K.FalseKeyword ||
    (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken && ts.isNumericLiteral(n.operand));

function candidate(stmt, checker) {
    if (
        !ts.isVariableStatement(stmt) ||
        !(ts.getCombinedModifierFlags(stmt) & ts.ModifierFlags.Export) ||
        !(stmt.declarationList.flags & ts.NodeFlags.Const)
    )
        return;
    const [decl, extra] = stmt.declarationList.declarations;
    if (extra || !decl.initializer || !ts.isIdentifier(decl.name)) return;
    const object = ts.skipOuterExpressions(decl.initializer);
    if (!ts.isObjectLiteralExpression(object) || !object.properties.length) return;
    const annotation = decl.type ?? (ts.isAsExpression(decl.initializer) ? decl.initializer.type : undefined);
    const constants = annotation && ts.isTypeReferenceNode(annotation) && annotation.typeName.getText() === 'const';
    if (annotation && !constants && !ts.isTypeLiteralNode(annotation)) return;
    const symbol = checker.getSymbolAtLocation(decl.name);
    if (!symbol || symbol.declarations.length !== 1) return;
    const keys = new Set();
    let methods = false;
    for (const prop of object.properties) {
        if (!prop.name || !ts.isIdentifier(prop.name) || reserved.has(prop.name.text) || keys.has(prop.name.text)) return;
        keys.add(prop.name.text);
        if (ts.isMethodDeclaration(prop)) {
            if (constants || prop.modifiers || prop.asteriskToken) return;
            methods = true;
        } else if (ts.isPropertyAssignment(prop)) {
            if (constants && !scalar(prop.initializer)) return;
            if (ts.isIdentifier(prop.initializer) && checker.getTypeAtLocation(prop.initializer).getCallSignatures().length) methods = true;
            // Moving lexical this or a computed effect into a class initializer
            // would change its binding or expose a partially initialized class.
            let safe = true;
            walk(prop.initializer, (n) => {
                if (
                    n.kind === K.ThisKeyword ||
                    n.kind === K.SuperKeyword ||
                    ts.isMetaProperty(n) ||
                    ts.isCallExpression(n) ||
                    ts.isNewExpression(n) ||
                    ts.isFunctionLike(n) ||
                    ts.isAwaitExpression(n) ||
                    (ts.isIdentifier(n) && checker.getSymbolAtLocation(n) === symbol)
                )
                    safe = false;
            });
            if (!safe) return;
        } else return;
    }
    if (!methods && !constants) return;
    return { decl, stmt, object, annotation, keys, constants };
}

function convert({ decl, stmt, object, annotation, keys }, checker) {
    const members = annotation?.members ?? [];
    const signatures = new Map(members.map((m) => [m.name?.text, m]));
    if (members.length && (members.length !== keys.size || signatures.size !== keys.size)) return;
    const body = ['private constructor() {}'];
    const file = stmt.getSourceFile();
    for (const prop of object.properties) {
        const key = prop.name.text;
        const member = signatures.get(key);
        if (members.length && !member) return;
        const comments = new Set();
        for (const node of [member, prop])
            if (node)
                for (const { pos, end } of ts.getLeadingCommentRanges(file.text, node.pos) ?? []) comments.add(file.text.slice(pos, end));
        let field;
        if (ts.isMethodDeclaration(prop)) {
            const edits = member ? classMethodEdits(prop, member, checker, true) : [];
            if (!edits || (!member && prop.parameters.some((p) => !p.type))) return;
            field = applyEdits(
                prop.getText(),
                edits.map(([a, b, text]) => [a - prop.getStart(), b - prop.getStart(), text])
            );
        } else {
            if (member && (!ts.isPropertySignature(member) || !member.type)) return;
            const type = member && !ts.isTypeQueryNode(member.type) ? ': ' + member.type.getText() : '';
            field = 'readonly ' + key + type + ' = ' + prop.initializer.getText() + ';';
        }
        body.push([...comments, 'static ' + field].join('\n'));
    }
    const text = 'export class ' + decl.name.text + ' {\n' + body.join('\n\n') + '\n}';
    return { file, edits: [[stmt.getStart(), stmt.end, text]] };
}

// Scalar constant namespaces are safe only when callers read their known
// keys. Leave iterable tables and reflected object APIs as ordinary data.
export function staticExports(program, files) {
    const checker = program.getTypeChecker();
    const candidates = new Map();
    for (const file of files)
        for (const stmt of file.statements) {
            const c = candidate(stmt, checker);
            if (c) candidates.set(c.decl, c);
        }
    if (!candidates.size) return [];
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || ts.isImportSpecifier(n.parent)) return;
            const shorthand = ts.isShorthandPropertyAssignment(n.parent);
            if (!shorthand && ts.isDeclarationName(n)) return;
            let symbol = shorthand ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n);
            if (!symbol) return;
            if (symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            const decl = symbol.valueDeclaration;
            const c = candidates.get(decl);
            if (!c) return;
            const p = n.parent;
            if (ts.isPropertyAccessExpression(p) && p.expression === n && c.keys.has(p.name.text) && !ts.isAssignmentTarget(p)) return;
            if (!c.constants && ((ts.isPropertyAssignment(p) && p.initializer === n) || ts.isTypeQueryNode(p))) return;
            candidates.delete(decl);
        });
    return [...candidates.values()].map((c) => convert(c, checker)).filter(Boolean);
}
