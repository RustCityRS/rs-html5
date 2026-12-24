import { applyEdits, K, ts, walk } from './compiler.mjs';
import { closureCandidate, renderClosure } from './closure-classes.mjs';
import { factoryUsers } from './factory-users.mjs';

const raw = ts.skipOuterExpressions;
const plain = (n) =>
    ts.isNumericLiteral(n) ||
    ts.isStringLiteral(n) ||
    [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(n.kind) ||
    (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken && ts.isNumericLiteral(n.operand));

// A function intersected with a constant table publishes two sets of
// members. Keep the instance's closures and move only adjacent pure writes
// to static fields, preserving their installation order.
function factory(file, stmt, index, checker) {
    if (!ts.isVariableStatement(stmt) || stmt.declarationList.declarations.length !== 1) return;
    const decl = stmt.declarationList.declarations[0];
    const cast = decl.initializer;
    if (!cast || !ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type) || !ts.isIdentifier(decl.name)) return;
    const [signature, table, extra] = cast.type.types;
    if (
        extra ||
        !ts.isTypeLiteralNode(table) ||
        !table.members.length ||
        !ts.isParenthesizedTypeNode(signature) ||
        !ts.isFunctionTypeNode(signature.type)
    )
        return;
    const api = signature.type.type,
        fn = raw(cast);
    if (!ts.isTypeLiteralNode(api) || !ts.isArrowFunction(fn) || fn.parameters.length !== signature.type.parameters.length) return;
    const c = closureCandidate(stmt, file, checker, true, { fn, api });
    if (!c) return;
    const fields = new Map(table.members.map((m) => [m.name?.text, m]));
    const statics = [];
    let end = stmt.end;
    for (let i = 1; i <= table.members.length; i++) {
        const s = file.statements[index + i];
        if (!s || !ts.isExpressionStatement(s) || !ts.isBinaryExpression(s.expression) || s.expression.operatorToken.kind !== K.EqualsToken)
            return;
        const { left, right } = s.expression;
        if (!ts.isPropertyAccessExpression(left) || checker.getSymbolAtLocation(left.expression)?.valueDeclaration !== decl) return;
        const key = left.name.text,
            m = fields.get(key);
        if (!m || !ts.isPropertySignature(m) || !m.type || ['prototype', 'constructor', 'name', 'length', '__proto__'].includes(key))
            return;
        if (!plain(right) && !(ts.isArrayLiteralExpression(right) && right.elements.every(plain))) return;
        fields.delete(key);
        const comments = (ts.getLeadingCommentRanges(file.text, s.pos) ?? []).map((r) => file.text.slice(r.pos, r.end) + '\n').join('');
        statics.push(comments + 'static readonly ' + key + ': ' + m.type.getText() + ' = ' + right.getText() + ';');
        end = s.end;
    }
    const sites = [];
    const printer = ts.createPrinter({ removeComments: true });
    const fingerprint = (n) => printer.printNode(ts.EmitHint.Unspecified, n, file);
    const shape = fingerprint(api);
    walk(fn, (n) => {
        if (
            ts.isTypeLiteralNode(n) &&
            ts.isTypeReferenceNode(n.parent) &&
            n.members.length === api.members.length &&
            fingerprint(n) === shape
        )
            sites.push([n.getStart(), n.end, c.name]);
    });
    return { c, statics, sites, end };
}

// A callback returning the generic parameter supplies the element type.
// Preserve that inference when the callable becomes a constructor.
function callback(p, checker) {
    const obj = p.parent,
        call = obj.parent;
    if (
        !ts.isObjectLiteralExpression(obj) ||
        !ts.isCallExpression(call) ||
        call.arguments.length !== 1 ||
        call.arguments[0] !== obj ||
        call.typeArguments
    )
        return false;
    const fn = checker.getResolvedSignature(call)?.declaration;
    if (fn?.typeParameters?.length !== 1) return false;
    const t = checker.getContextualType(obj)?.getProperty(p.name.getText())?.valueDeclaration?.type;
    return !!(
        t &&
        ts.isFunctionTypeNode(t) &&
        t.parameters.length === 1 &&
        ts.isTypeReferenceNode(t.type) &&
        checker.getSymbolAtLocation(t.type.typeName)?.declarations?.includes(fn.typeParameters[0])
    );
}

export function attachedFactories(sources, inspect, base) {
    const { files, program } = base;
    const checker = program.getTypeChecker();
    const candidates = new Map();
    const paths = [...sources.keys()];
    for (const file of files) {
        if (!file.text.includes('export const') || file.fileName.includes('/host/')) continue;
        for (const [i, stmt] of file.statements.entries()) {
            const item = factory(file, stmt, i, checker);
            if (item) candidates.set(item.c.decl, item);
        }
    }
    if (!candidates.size) return base;
    const uses = factoryUsers(files, checker, candidates, callback);
    for (const [decl, sites] of uses) {
        const { c, statics, sites: types, end } = candidates.get(decl);
        const edits = new Map();
        let conflict = false;
        function add(file, edit) {
            if (!edits.has(file)) edits.set(file, []);
            edits.get(file).push(edit);
        }
        for (const [file, edit] of sites) {
            if (file === c.file && edit[0] >= c.statement.pos && edit[0] <= end) {
                conflict = true;
                break;
            }
            const token = ts.getTokenAtPosition(file, edit[0]);
            const prop = token.parent;
            if (ts.isPropertyAssignment(prop) && prop.initializer === token && callback(prop, checker)) {
                const at = prop.parent.parent.expression.end;
                add(file, [at, at, '<' + prop.initializer.getText() + '>']);
            }
            add(file, edit);
        }
        if (conflict) continue;
        add(c.file, [c.statement.pos, end, '\n\n' + renderClosure(c, types, statics)]);
        for (const [file, changes] of edits) sources.set(paths[files.indexOf(file)], applyEdits(file.text, changes));
        const result = inspect();
        if (!result.diagnostics.length) return attachedFactories(sources, inspect, result);
        for (const file of edits.keys()) sources.set(paths[files.indexOf(file)], file.text);
    }
    return base;
}
