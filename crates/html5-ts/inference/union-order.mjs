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
