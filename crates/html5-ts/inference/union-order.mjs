import { applyEdits, K, ts } from './compiler.mjs';

function missing(node) {
    while (ts.isParenthesizedTypeNode(node)) node = node.type;
    if (ts.isLiteralTypeNode(node) && node.literal.kind === K.NullKeyword) return 'null';
    if (node.kind === K.UndefinedKeyword) return 'undefined';
}

// Work on type syntax only. Leave JS expressions, literal text, and the
// relative order of concrete members (including overloads) untouched.
export function orderUnions(text) {
    if (!text.includes('|') || !/\b(?:null|undefined)\b/.test(text)) return text;
    const file = ts.createSourceFile('source.ts', text, ts.ScriptTarget.Latest, true);
    function render(root) {
        const edits = [];
        const start = root.getStart(file);
        function visit(node) {
            if (!ts.isUnionTypeNode(node)) return ts.forEachChild(node, visit);
            const pieces = [];
            function collect(union) {
                let cursor = union.getStart(file);
                for (const member of union.types) {
                    let inner = member;
                    while (ts.isParenthesizedTypeNode(inner)) inner = inner.type;
                    const gap = text.slice(cursor, member.getStart(file));
                    const comments = gap.match(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*(?:\r?\n|$)/g) ?? [];
                    const prefix = comments.length ? comments.join(' ') + ' ' : '';
                    cursor = member.end;
                    if (ts.isUnionTypeNode(inner) && !prefix && !/\/[*/]/.test(member.getText(file))) {
                        collect(inner);
                    } else {
                        pieces.push({ key: missing(member), value: prefix + render(member) });
                    }
                }
            }
            collect(node);
            const values = [];
            const tail = new Map();
            for (const { key, value } of pieces) {
                if (!key) values.push(value);
                else if (!tail.has(key) || /\/[*/]/.test(value)) {
                    tail.set(key, tail.has(key) ? tail.get(key) + ' | ' + value : value);
                }
            }
            for (const key of ['null', 'undefined']) if (tail.has(key)) values.push(tail.get(key));
            const next = values.join(' | ');
            if (next !== node.getText(file)) edits.push([node.getStart(file) - start, node.end - start, next]);
        }
        ts.forEachChild(root, visit);
        return edits.length ? applyEdits(text.slice(start, root.end), edits) : text.slice(start, root.end);
    }
    return text.slice(0, file.getStart()) + render(file);
}

// Run after inference. Distinct views can now refer to the same class,
// and native array annotations no longer need the generic spelling.
export function plainTypes(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/') || (!file.text.includes('Array<') && !file.text.includes('|'))) continue;
        const edits = [],
            collapsed = new Set();
        function visit(node) {
            const first = edits.length;
            ts.forEachChild(node, visit);
            if (
                !ts.isUnionTypeNode(node) &&
                !(
                    ts.isTypeReferenceNode(node) &&
                    ts.isIdentifier(node.typeName) &&
                    node.typeName.text === 'Array' &&
                    node.typeArguments?.length === 1
                )
            )
                return;
            const raw = node.getText();
            if (/\/[*/]/.test(raw)) return;
            const inside = edits.slice(first);
            function value(n) {
                const start = n.getStart();
                return applyEdits(
                    n.getText(),
                    inside.filter(([a, b]) => a >= start && b <= n.end).map(([a, b, t]) => [a - start, b - start, t])
                );
            }
            let next;
            if (ts.isUnionTypeNode(node)) {
                const members = new Set(node.types.map(value));
                if (members.size === node.types.length) return;
                if (members.size === 1) collapsed.add(node);
                next = [...members].join(' | ');
            } else {
                const sym = checker.getSymbolAtLocation(node.typeName);
                if (!sym?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))) return;
                const element = node.typeArguments[0];
                const el = collapsed.has(element) ? element.types[0] : element;
                const parens =
                    ts.isUnionTypeNode(el) ||
                    ts.isIntersectionTypeNode(el) ||
                    ts.isConstructorTypeNode(el) ||
                    ts.isFunctionTypeNode(el) ||
                    ts.isConditionalTypeNode(el) ||
                    ts.isTypeOperatorNode(el) ||
                    ts.isInferTypeNode(el);
                next = (parens ? '(' + value(element) + ')' : value(element)) + '[]';
            }
            edits.splice(first, edits.length - first, [node.getStart(), node.end, next]);
        }
        visit(file);
        if (edits.length) groups.push({ file, edits });
    }
    return groups;
}
