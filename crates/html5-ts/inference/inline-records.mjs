import { applyEdits, ts, walk } from './compiler.mjs';

// Named classes and shared public records carry identity. Local structural
// annotations belong directly on the parameter, field or return value.
export function inlineRecords(program, files) {
    const checker = program.getTypeChecker(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes('type ')) continue;
        const aliases = new Map();
        const symbol = (n) => checker.getSymbolAtLocation(n);
        for (const d of file.statements) {
            if (!ts.isTypeAliasDeclaration(d) || ts.getCombinedModifierFlags(d) & ts.ModifierFlags.Export) continue;
            if (
                !ts.isTypeLiteralNode(d.type) &&
                !(ts.isIntersectionTypeNode(d.type) && d.type.types.some(ts.isTypeLiteralNode)) &&
                !d.name.text.endsWith('Options')
            )
                continue;
            const key = symbol(d.name);
            if (key?.declarations?.length === 1) aliases.set(key, d);
        }
        if (!aliases.size) continue;
        const refs = new Map(),
            keep = new Set(),
            edges = new Map();
        walk(file, (n) => {
            if (!ts.isIdentifier(n)) return;
            const d = aliases.get(symbol(n));
            if (!d || n === d.name) return;
            const ref = n.parent;
            if (
                !ts.isTypeReferenceNode(ref) ||
                ref.typeName !== n ||
                (ref.typeArguments?.length ?? 0) !== (d.typeParameters?.length ?? 0)
            ) {
                keep.add(d);
                return;
            }
            refs.set(ref, d);
            const owner = ts.findAncestor(n, ts.isTypeAliasDeclaration);
            if (owner) {
                if (!edges.has(owner)) edges.set(owner, new Set());
                edges.get(owner).add(d);
            }
        });
        // A genuine recursive record still needs a finite reference.
        const active = new Set(),
            seen = new Set();
        function check(d) {
            if (active.has(d)) keep.add(d);
            if (seen.has(d)) return;
            seen.add(d);
            active.add(d);
            for (const child of edges.get(d) ?? []) check(child);
            active.delete(d);
        }
        for (const d of aliases.values()) check(d);
        const edits = [];
        function render(root, params) {
            const edits = [],
                start = root.getStart();
            function visit(n) {
                if (ts.isTypeReferenceNode(n)) {
                    const text = expand(n, params);
                    if (text !== undefined) {
                        edits.push([n.getStart() - start, n.end - start, text]);
                        return;
                    }
                }
                ts.forEachChild(n, visit);
            }
            visit(root);
            return applyEdits(root.getText(), edits);
        }
        function expand(n, params) {
            if (params?.size && ts.isIdentifier(n.typeName)) {
                const arg = params.get(symbol(n.typeName));
                if (arg) return arg;
            }
            const d = refs.get(n);
            if (!d || keep.has(d)) return;
            const args = new Map();
            d.typeParameters?.forEach((p, i) => {
                const type = n.typeArguments[i];
                const text = render(type, params);
                args.set(symbol(p.name), ts.isTypeReferenceNode(type) || ts.isTypeLiteralNode(type) ? text : '(' + text + ')');
            });
            const text = render(d.type, args);
            return ts.isTypeLiteralNode(d.type) || ts.isTypeReferenceNode(d.type) ? text : '(' + text + ')';
        }
        function visit(n) {
            if (ts.isTypeAliasDeclaration(n) && aliases.get(symbol(n.name)) === n && !keep.has(n)) {
                const prefix = file.text.slice(n.pos, n.getStart());
                const marker = /\/\/ \d+ mapped synthetic type\s*$/.exec(prefix);
                edits.push([marker ? n.pos + marker.index : n.getStart(), n.end, '']);
                return;
            }
            if (ts.isTypeReferenceNode(n)) {
                const text = expand(n);
                if (text !== undefined) {
                    edits.push([n.getStart(), n.end, text]);
                    return;
                }
            }
            ts.forEachChild(n, visit);
        }
        visit(file);
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
