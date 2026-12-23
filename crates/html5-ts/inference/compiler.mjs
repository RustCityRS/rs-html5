import { createRequire } from 'node:module';
import { resolve } from 'node:path';

// Use the compiler API from the generated project's pinned toolchain.
export const ts = createRequire(resolve('package.json'))('typescript6');
export const K = ts.SyntaxKind;

export function walk(node, visit) {
    visit(node);
    ts.forEachChild(node, (child) => {
        walk(child, visit);
    });
}

export function locals(node) {
    const table = new Map();
    function add(root) {
        if (
            (ts.isVariableDeclaration(root) && ts.isIdentifier(root.name)) ||
            ts.isParameter(root) ||
            ts.isClassDeclaration(root) ||
            ts.isFunctionDeclaration(root)
        ) {
            if (root.name) {
                table.set(root.name.text, root);
            }
        }
        if (!ts.isFunctionLike(root) && !ts.isClassDeclaration(root)) {
            ts.forEachChild(root, add);
        }
    }
    ts.forEachChild(node, add);
    return table;
}

export function identifier(node) {
    if (!ts.isIdentifier(node)) {
        return false;
    }
    const p = node.parent;
    return p.name !== node || ts.isShorthandPropertyAssignment(p);
}

export function isFunction(n) {
    return (
        ts.isFunctionExpression(n) ||
        ts.isFunctionDeclaration(n) ||
        ts.isMethodDeclaration(n) ||
        ts.isConstructorDeclaration(n) ||
        ts.isArrowFunction(n)
    );
}

export function applyEdits(source, edits) {
    let result = '';
    let cursor = 0;
    for (const [start, end, text] of edits.sort((a, b) => a[0] - b[0] || a[1] - b[1])) {
        if (start < cursor) {
            throw new Error('Overlapping edits in ' + source.slice(start, end + 40));
        }
        result += source.slice(cursor, start) + text;
        cursor = end;
    }
    return result + source.slice(cursor);
}

export const parameters = (fn) => fn.parameters.filter((p) => p.name.getText() !== 'this');

// Generated classes sometimes implement a separate instance interface. Link
// the explicit receiver, overloads and contextual callback type by symbol.
export function relatedSignatures(fn, checker, published) {
    const result = new Set([fn]);
    function include(context) {
        if (!context) return;
        for (const sig of [...context.getCallSignatures(), ...context.getConstructSignatures()]) {
            if (sig.declaration) result.add(sig.declaration);
        }
    }
    if (ts.isConstructorDeclaration(fn)) {
        for (const member of fn.parent.members) if (ts.isConstructorDeclaration(member)) result.add(member);
    } else {
        if (ts.isMethodDeclaration(fn) && ts.isIdentifier(fn.name)) {
            const self = fn.parameters[0];
            const receiver = self?.name.getText() === 'this' && self.type;
            const context = ts.isObjectLiteralExpression(fn.parent) && checker.getContextualType(fn.parent);
            const owner = receiver ? checker.getTypeAtLocation(receiver) : context;
            const member = owner ? owner.getProperty(fn.name.text) : checker.getSymbolAtLocation(fn.name);
            for (const decl of member?.declarations ?? []) {
                if (ts.isMethodSignature(decl) || ts.isMethodDeclaration(decl)) result.add(decl);
                if (decl.type && ts.isFunctionTypeNode(decl.type)) result.add(decl.type);
            }
        }
        if (ts.isExpression(fn)) include(checker.getContextualType(fn));
        for (const slot of published?.get(fn) ?? []) include(slot);
    }
    return result;
}
