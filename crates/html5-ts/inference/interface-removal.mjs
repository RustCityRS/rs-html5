import { applyEdits, ts, walk } from './compiler.mjs';
import { declarationStart } from './record-types.mjs';

const contains = (node, where) => node.pos >= where.pos && node.end <= where.end;
const visible = (node) => !!(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export);
const marker = (node) => node.getStart() !== declarationStart(node);

// Keep the public type of a real class or callable archive symbol. A
// locally generated FooFactory or FooApi can have the same mapping comment
// as Foo, but it does not have the corresponding runtime declaration.
export function helperInterface(node, checker) {
    if (!ts.isInterfaceDeclaration(node)) return false;
    if (marker(node)) return true;
    const file = node.getSourceFile();
    if (file.fileName.includes('/host/') || /[/\\](?:LoginBackground|Whirlpool)\.ts$/.test(file.fileName)) return false;
    const decl = checker.getSymbolAtLocation(node.name)?.valueDeclaration;
    return !visible(node) || !decl || decl.getSourceFile() !== file;
}

function references(file, checker) {
    const records = new Map(),
        names = new Set();
    const edits = [];
    walk(file, (n) => {
        if (!helperInterface(n, checker)) return;
        const symbol = checker.getSymbolAtLocation(n.name);
        if (!symbol || symbol.declarations.some(ts.isClassDeclaration)) return;
        const start = declarationStart(n);
        const record = { node: n, start, refs: [], edges: new Set(), fixed: visible(n) || !!n.typeParameters };
        records.set(symbol, record);
        names.add(n.name.text);
    });
    if (!records.size) return { records, edits };
    walk(file, (n) => {
        // A typed assertion on the initializer already fixes the binding's
        // complete type. Remove the duplicate annotation before counting uses.
        if (
            ts.isVariableDeclaration(n) &&
            n.type &&
            n.initializer &&
            ts.isAsExpression(n.initializer) &&
            n.type.getText() === n.initializer.type.getText() &&
            !n.exclamationToken &&
            ts.isIdentifier(n.name) &&
            !/\/[*/]/.test(n.type.getText()) &&
            [...names].some((k) => n.type.getText().includes(k))
        ) {
            edits.push([n.name.end, n.type.end, '']);
        }
        if (!ts.isIdentifier(n) || !names.has(n.text) || (ts.isInterfaceDeclaration(n.parent) && n.parent.name === n)) return;
        const record = records.get(checker.getSymbolAtLocation(n));
        if (!record) return;
        if (edits.some(([a, b]) => n.pos >= a && n.end <= b)) return;
        if (ts.isTypeReferenceNode(n.parent) && n.parent.typeName === n) {
            record.refs.push(n.parent);
            const owner = ts.findAncestor(n, ts.isInterfaceDeclaration);
            if (owner && n.pos < owner.members.pos) record.fixed = true;
            if (owner) records.get(checker.getSymbolAtLocation(owner.name))?.edges.add(record);
        } else if (ts.isExpressionWithTypeArguments(n.parent) || ts.isExportSpecifier(n.parent)) record.fixed = true;
    });
    return { records, edits };
}

function inlineRecord(r) {
    const { node, refs } = r;
    if (r.fixed || node.heritageClauses || !refs.length) return false;
    // Preserve actual configuration, message and entry records. They have
    // stable identities that are useful to callers even with a single use.
    const data = node.members.some((m) => ts.isPropertySignature(m) && m.type && !ts.isFunctionTypeNode(m.type));
    if (data && /(?:Options|Message|MessageEvent|Entry|Settings|State|Bindings|Record|Parts|Config|Params)$/.test(node.name.text))
        return false;
    if (refs.length === 1) return true;
    if (/(?:Factory|Api)$/.test(node.name.text)) return true;
    if (/[A-Z][a-z]?$/.test(node.name.text) && node.members.length * refs.length <= 16) return true;
    if (data) return false;
    return node.members.length * refs.length <= 8 && node.getWidth() < 740;
}

// Resolve dependencies first so an inserted type never names a declaration
// removed by this very pass. Keep a named record for recursive structures.
function expand(record, stack) {
    if (record.resolved) return;
    if (stack.has(record)) {
        record.fixed = true;
        return;
    }
    stack.add(record);
    for (const inner of record.edges) expand(inner, stack);
    stack.delete(record);
    record.resolved = true;
    record.inline = inlineRecord(record);
}

function removeInFile(file, checker) {
    const { records, edits } = references(file, checker);
    if (!records.size) return [];
    for (const r of records.values()) expand(r, new Set());
    function render(r) {
        if (r.text) return r.text;
        const { node } = r;
        const a = node.members.pos - 1,
            b = node.end;
        const inner = [];
        for (const child of r.edges) {
            if (!child.inline) continue;
            for (const ref of child.refs)
                if (contains(ref, node) && ref.getStart() >= a) inner.push([ref.getStart() - a, ref.end - a, render(child)]);
        }
        const body = applyEdits(file.text.slice(a, b), inner);
        const bases = (node.heritageClauses ?? []).flatMap((h) => h.types.map((t) => t.getText()));
        if (node.members.length || !bases.length) bases.push(body);
        r.text = bases.join(' & ');
        return r.text;
    }
    const removed = [];
    for (const r of records.values()) {
        const { node, start } = r;
        if (r.inline || (!r.fixed && !r.refs.length)) {
            edits.push([start, node.end, '']);
        } else {
            const args = node.typeParameters ? '<' + node.typeParameters.map((p) => p.getText()).join(', ') + '>' : '';
            const text = (visible(node) ? 'export ' : '') + 'type ' + node.name.text + args + ' = ' + render(r) + ';';
            edits.push([start, node.end, text]);
        }
        removed.push(node);
    }
    for (const r of records.values())
        if (r.inline) {
            for (const ref of r.refs) if (!removed.some((d) => contains(ref, d))) edits.push([ref.getStart(), ref.end, render(r)]);
        }
    return edits;
}

export function removeInterfaces(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('interface ') || file.fileName.includes('/host/')) continue;
        const edits = removeInFile(file, checker);
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
