import { ts, walk } from './compiler.mjs';
import { localEdits } from './fernflower-locals.mjs';

const localName = /^var\d+(?:_\d+)?$/;

export function privateBindings(file, checker, allocateMethod) {
    if (/(?:^|[\\/])host[\\/]/.test(file.fileName)) return [];
    const methods = new Map();
    const loops = file.statements.filter((statement) => ts.isIterationStatement(statement, false));
    // Earlier output skipped module-level loop scopes. Keep unrelated
    // declarations intact when processing one of those files incrementally.
    const edits = loops.length ? localEdits(ts.factory.updateSourceFile(file, loops), checker) : [];

    function implementation(id, value) {
        if (!value || !ts.isIdentifier(id) || !localName.test(id.text)) return;
        const fn = ts.skipOuterExpressions(value);
        if (!ts.isFunctionExpression(fn) && !ts.isArrowFunction(fn)) return;
        const symbol = checker.getSymbolAtLocation(id);
        const declaration = symbol?.valueDeclaration;
        if (!declaration || !ts.isVariableDeclaration(declaration) || ts.isSourceFile(declaration.parent.parent.parent)) return;
        if (!methods.has(symbol)) methods.set(symbol, allocateMethod());
    }

    // A callable type alone also describes ordinary callback references.
    // Only a function body assigned to this exact symbol establishes a method.
    walk(file, (node) => {
        if (ts.isVariableDeclaration(node)) implementation(node.name, node.initializer);
        else if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
            implementation(node.left, node.right);
        }
    });
    if (!methods.size) return edits;
    walk(file, (id) => {
        if (!ts.isIdentifier(id) || !localName.test(id.text)) return;
        const short = ts.isShorthandPropertyAssignment(id.parent) && id.parent.name === id;
        const symbol = short ? checker.getShorthandAssignmentValueSymbol(id.parent) : checker.getSymbolAtLocation(id);
        const name = methods.get(symbol);
        if (name) edits.push([id.getStart(file), id.end, short ? id.text + ': ' + name : name]);
    });
    return edits;
}
