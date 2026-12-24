import { ts, K, walk } from './compiler.mjs';
import { origin } from './member-owners.mjs';

const raw = ts.skipOuterExpressions;
const def = (c, n) => {
    let s = c.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n);
    if (s?.flags & ts.SymbolFlags.Alias) s = c.getAliasedSymbol(s);
    return s?.valueDeclaration;
};
const record = (n) =>
    n &&
    ts.isTypeLiteralNode(n) &&
    n.members.length > 0 &&
    n.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isIdentifier(m.name) && !m.questionToken);
const key = (m) => m.name.text;
const same = (a, b) => a && b && origin(a)?.join('.') === origin(b)?.join('.') && a.type.getText() === b.type.getText();
const callEdit = (call) => [call.expression.getStart(), call.expression.end, raw(call.expression).getText()];

// A handler can add a resolved object to an incoming message before
// forwarding it. Check actual object literals and both stages of the
// forwarding chain. A field supplied by the handler must be guarded by
// the factory, and is optional only at the input boundary.
function payload(c, fn, sites, calls) {
    const input = fn.parameters[0].type;
    const [generic, other] = input.members.filter((m) => ts.isTypeReferenceNode(m.type));
    if (!generic || other || c.getSymbolAtLocation(generic.type.typeName) !== c.getSymbolAtLocation(fn.typeParameters[0].name)) return;
    const scalar = input.members.filter((m) => m !== generic);
    if (!scalar.length || scalar.some((m) => ![K.NumberKeyword, K.StringKeyword, K.BooleanKeyword].includes(m.type.kind))) return;
    const records = new Map(),
        sources = new Set();
    for (const call of sites) {
        const [arg, extra] = call.arguments;
        if (!arg || extra || !ts.isIdentifier(arg) || !ts.isAsExpression(ts.skipParentheses(call.expression))) return;
        const slot = def(c, arg);
        if (
            !slot ||
            !ts.isParameter(slot) ||
            !record(slot.type) ||
            !ts.isMethodDeclaration(slot.parent) ||
            slot.parent.parameters[0] !== slot
        )
            return;
        if (!records.has(slot)) records.set(slot, []);
        records.get(slot).push(call);
        if (slot.type.members.some((m) => key(m) === key(generic))) sources.add(slot);
    }
    const [source, more] = sources;
    if (!source || more || records.size < 2 || [...records.keys()].some((d) => source.getSourceFile() !== d.getSourceFile())) return;
    const actual = source.type.members.find((m) => key(m) === key(generic));
    if (!ts.isTypeReferenceNode(actual.type) || origin(actual)?.join('.') !== origin(generic)?.join('.')) return;
    const writers = calls.get(source.parent);
    if (!writers?.length) return;
    const changes = [];
    for (const call of writers) {
        const value = call.arguments[0];
        if (!value || !ts.isObjectLiteralExpression(value) || !ts.isAsExpression(ts.skipParentheses(call.expression))) return;
        const type = c.getTypeAtLocation(value);
        if (
            type.getProperty(key(actual)) ||
            !scalar.every((m) => {
                const t = c.getTypeOfPropertyOfType(type, key(m));
                return (
                    t && !(t.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) && c.isTypeAssignableTo(t, c.getTypeFromTypeNode(m.type))
                );
            })
        )
            return;
        changes.push({ file: call.getSourceFile(), edits: [callEdit(call)] });
    }
    const edits = [];
    let write;
    for (const stmt of source.parent.body.statements) {
        if (
            !ts.isExpressionStatement(stmt) ||
            !ts.isBinaryExpression(stmt.expression) ||
            stmt.expression.operatorToken.kind !== K.EqualsToken
        )
            continue;
        const prop = raw(stmt.expression.left);
        if (ts.isPropertyAccessExpression(prop) && prop.name.text === key(actual) && def(c, prop.expression) === source) write = stmt;
    }
    if (!write) return;
    for (const [slot, reads] of records) {
        const incoming = calls.get(slot.parent);
        if (
            slot !== source &&
            (!incoming?.length ||
                !incoming.every((call) => call.arguments[0] && def(c, call.arguments[0]) === source && call.pos >= write.end))
        )
            return;
        const additions = [];
        for (const m of scalar) {
            const prev = slot.type.members.find((p) => key(m) === key(p));
            if (!prev) additions.push(m.getFullText());
            else if (!same(prev, m)) return;
        }
        if (slot === source) {
            if (reads.some((call) => call.pos < write.end)) return;
            edits.push([actual.name.end, actual.name.end, '?']);
        } else {
            const text = actual.getFullText(),
                at = actual.name.end - actual.pos;
            additions.push(text.slice(0, at) + '?' + text.slice(at));
        }
        const at = slot.type.members.end;
        if (additions.length)
            edits.push([at, at, (/[;,]$/.test(slot.type.members.at(-1).getText()) ? '' : ';') + '\n' + additions.join('\n') + '\n']);
        edits.push(...reads.map(callEdit));
    }
    const optional = [];
    let guarded = false;
    walk(fn, (n) => {
        if (
            ts.isPropertySignature(n) &&
            ts.isIdentifier(n.name) &&
            key(n) === key(generic) &&
            ts.isParameter(n.parent.parent) &&
            record(n.parent) &&
            n.parent.members.length === input.members.length &&
            input.members.every((m) =>
                same(
                    m,
                    n.parent.members.find((a) => key(a) === key(m))
                )
            )
        )
            optional.push([n.name.end, n.name.end, '?']);
        if (
            !ts.isBinaryExpression(n) ||
            n.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
            !ts.isIdentifier(n.right) ||
            n.right.text !== 'undefined' ||
            !ts.isPropertyAccessExpression(n.left) ||
            n.left.name.text !== key(generic)
        )
            return;
        const d = def(c, n.left.expression),
            branch = ts.findAncestor(n, ts.isIfStatement);
        if (
            d &&
            ts.isParameter(d) &&
            branch &&
            n.end <= branch.expression.end &&
            branch.elseStatement &&
            ts.isBlock(branch.elseStatement) &&
            branch.elseStatement.statements.some(ts.isThrowStatement)
        )
            guarded = true;
    });
    if (!guarded || optional.length < 2) return;
    changes.push({ file: source.getSourceFile(), edits }, { file: fn.getSourceFile(), edits: optional });
    return changes;
}

export function forwardedPayloads(program, files) {
    const c = program.getTypeChecker(),
        results = [],
        targets = new Map(),
        calls = new Map();
    for (const file of files)
        for (const stmt of file.statements) {
            if (!ts.isVariableStatement(stmt) || !stmt.modifiers?.some((m) => m.kind === K.ExportKeyword)) continue;
            for (const d of stmt.declarationList.declarations) {
                const fn = d.initializer;
                if (
                    fn &&
                    ts.isArrowFunction(fn) &&
                    fn.typeParameters?.length === 1 &&
                    fn.parameters.length === 1 &&
                    record(fn.parameters[0].type) &&
                    fn.type &&
                    ts.isTypeLiteralNode(fn.type) &&
                    ts.isBlock(fn.body)
                )
                    targets.set(d, fn);
            }
        }
    if (!targets.size) return [];
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || !n.arguments.length) return;
            const d = def(c, raw(n.expression));
            if (!d || (!targets.has(d) && !ts.isMethodDeclaration(d))) return;
            if (!calls.has(d)) calls.set(d, []);
            calls.get(d).push(n);
        });
    for (const [d, fn] of targets) {
        const sites = calls.get(d);
        if (sites?.length) results.push(...(payload(c, fn, sites, calls) ?? []));
    }
    return results;
}
