import { ts } from './compiler.mjs';

const unmapped = (name) => /^(?:[a-zA-Z]|[a-g][a-zA-Z0-9]|_[a-z]{1,3})(?:\$\d+)?$/.test(name);
const generated = /^(?:arg\d+|var\d+|\$ex|method_\d+)(?:_\d+)?$/;

function shorthand(id) {
    const p = id.parent;
    return (
        p.name === id &&
        (ts.isShorthandPropertyAssignment(p) ||
            (ts.isBindingElement(p) && !p.propertyName && !p.dotDotDotToken && ts.isObjectBindingPattern(p.parent)))
    );
}

function reserve(names, base) {
    let name = base;
    for (let n = 2; names.has(name); n++) name = base + '_' + n;
    names.add(name);
    return name;
}

// Use the original symbols for every edit. A nested function can restart the
// numbering unless that would hide a binding captured from an outer scope.
export function localEdits(file, checker, propertyName, moduleName, allocateMethod) {
    if (/(?:^|[\\/])host[\\/]/.test(file.fileName)) return [];
    const scopes = [];
    const symbols = new Map();
    const references = [];

    function bind(id, scope, base) {
        if (!ts.isIdentifier(id)) {
            for (const item of id.elements) if (ts.isBindingElement(item)) bind(item.name, scope, base);
            return;
        }
        const sym = checker.getSymbolAtLocation(id);
        if (!sym || symbols.has(sym)) return;
        let name;
        const existing = generated.test(id.text);
        if (existing) base = id.text;
        else if (!unmapped(id.text)) name = id.text;
        else if (base === 'method') name = allocateMethod?.(id) ?? id.text;
        else if (!base) base = 'var' + scope.next++;
        if (name) scope.names.add(name);
        const binding = { scope, base, name, existing };
        symbols.set(sym, binding);
        scope.bindings.push(binding);
    }

    function visit(node, scope) {
        if (scope && ts.isFunctionDeclaration(node) && node.name) bind(node.name, scope, 'method');
        if (
            ts.isFunctionLike(node) ||
            ts.isClassStaticBlockDeclaration(node) ||
            (!scope && (ts.isCatchClause(node) || ts.isIterationStatement(node, false) || ts.isBlock(node)))
        ) {
            scope = { parent: scope, names: new Set(), captures: new Set(), bindings: [], next: 1, arg: 0 };
            scopes.push(scope);
            if (ts.isFunctionExpression(node) && node.name) bind(node.name, scope, 'method');
        }
        if (scope && ts.isParameter(node) && node.name.text !== 'this') {
            const base = 'arg' + scope.arg++;
            if (!ts.isParameterPropertyDeclaration(node, node.parent)) bind(node.name, scope, base);
        } else if (scope && ts.isVariableDeclaration(node)) {
            bind(node.name, scope, ts.isCatchClause(node.parent) ? '$ex' : undefined);
        } else if (ts.isIdentifier(node)) {
            const short = shorthand(node);
            if (short || (scope && (unmapped(node.text) || generated.test(node.text)))) {
                const p = node.parent;
                if (ts.isPropertyAccessExpression(p) && p.name === node) return;
                const sym =
                    ts.isShorthandPropertyAssignment(p) && short
                        ? checker.getShorthandAssignmentValueSymbol(p)
                        : checker.getSymbolAtLocation(node);
                references.push({ node, sym, scope, short });
            }
        }
        ts.forEachChild(node, (child) => visit(child, scope));
    }
    visit(file);

    for (const { node, sym, scope } of references) {
        const binding = symbols.get(sym);
        if (!binding && !generated.test(node.text)) continue;
        for (let s = scope; s && s !== binding?.scope; s = s.parent) {
            if (binding) s.captures.add(binding);
            else s.names.add(node.text);
        }
    }
    for (const scope of scopes) {
        for (const binding of scope.captures) scope.names.add(binding.name);
        // A generated signature like (arg0: typeof h) can capture an outer
        // parameter that also becomes arg0. Give the capture priority.
        for (const binding of scope.bindings) if (binding.existing) binding.name = reserve(scope.names, binding.base);
        for (const binding of scope.bindings) binding.name ??= reserve(scope.names, binding.base);
    }

    const edits = [];
    for (const { node, sym, short } of references) {
        let text = symbols.get(sym)?.name;
        if (short) {
            const key = propertyName?.(node) ?? node.text;
            text ??= moduleName?.(node) ?? node.text;
            if (key !== text) text = key + ': ' + text;
        }
        if (text && text !== node.text) edits.push([node.getStart(file), node.end, text]);
    }
    return edits;
}
