import { ts, walk, applyEdits } from './compiler.mjs';
import { localEdits } from './fernflower-locals.mjs';

// Minified properties occupy a script-wide namespace in the archive. A key
// shared by different receiver types must resolve identically, even on a
// structural type or on an expression with no inferred receiver.
const placeholder = /^(?:_[a-z]{1,3}|member\d+)$/;
const fallbackClass = /^(?:Worker)?Class\d+$/;
const shortBinding = /^(?:[a-zA-Z][a-zA-Z0-9]?|_[a-z]{1,3})(?:\$\d+)?$/;

function propertyKey(node) {
    const p = node.parent;
    if (
        ts.isPropertyAccessExpression(p) ||
        ts.isPropertyDeclaration(p) ||
        ts.isPropertyAssignment(p) ||
        ts.isMethodDeclaration(p) ||
        ts.isGetAccessorDeclaration(p) ||
        ts.isSetAccessorDeclaration(p) ||
        ts.isEnumMember(p) ||
        ts.isPropertySignature(p) ||
        ts.isMethodSignature(p) ||
        ts.isShorthandPropertyAssignment(p)
    )
        return node === p.name;
    if (ts.isBindingElement(p))
        return p.propertyName === node || (!p.propertyName && !p.dotDotDotToken && ts.isObjectBindingPattern(p.parent));
    if (ts.isQualifiedName(p)) return p.right === node;
    if (ts.isIdentifier(node)) return false;
    if (ts.isComputedPropertyName(p) || ts.isElementAccessExpression(p)) return true;
    if (ts.isLiteralTypeNode(p)) {
        let key = p;
        while (ts.isParenthesizedTypeNode(key.parent) || ts.isUnionTypeNode(key.parent)) key = key.parent;
        const owner = key.parent;
        if (ts.isIndexedAccessTypeNode(owner)) return owner.indexType === key;
        const utility = ts.isTypeReferenceNode(owner)
            ? owner.typeName
            : ts.isExpressionWithTypeArguments(owner)
              ? owner.expression
              : undefined;
        return (
            utility &&
            ts.isIdentifier(utility) &&
            ['Pick', 'Omit', 'FactoryOption'].includes(utility.text) &&
            owner.typeArguments?.[1] === key
        );
    }
    if (ts.isBinaryExpression(p)) return p.operatorToken.kind === ts.SyntaxKind.InKeyword && p.left === node;
    if (!ts.isCallExpression(p) || !ts.isPropertyAccessExpression(p.expression)) return false;
    const { expression, name } = p.expression;
    if (name.text === 'hasOwnProperty' || name.text === 'propertyIsEnumerable') return p.arguments[0] === node;
    if (p.arguments[1] !== node || !ts.isIdentifier(expression)) return false;
    if (expression.text === 'Object') return ['defineProperty', 'getOwnPropertyDescriptor', 'hasOwn'].includes(name.text);
    return (
        expression.text === 'Reflect' &&
        ['defineProperty', 'deleteProperty', 'get', 'getOwnPropertyDescriptor', 'has', 'set'].includes(name.text)
    );
}

function callable(node) {
    if (ts.isComputedPropertyName(node.parent)) node = node.parent;
    const p = node.parent;
    if (ts.isMethodDeclaration(p) || ts.isMethodSignature(p)) return true;
    if (p.type && ts.isFunctionTypeNode(p.type)) return true;
    if (p.initializer && ts.isFunctionLike(p.initializer)) return true;
    if (!ts.isPropertyAccessExpression(p) && !ts.isElementAccessExpression(p)) return false;
    let access = p;
    while (ts.isParenthesizedExpression(access.parent) || ts.isAsExpression(access.parent) || ts.isNonNullExpression(access.parent))
        access = access.parent;
    return (
        (ts.isCallExpression(access.parent) && access.parent.expression === access) ||
        (ts.isBinaryExpression(access.parent) && access.parent.left === access && ts.isFunctionLike(access.parent.right))
    );
}

export function namingPlan(rows, reserved = new Set()) {
    const classes = new Map(),
        scripts = new Map();
    const counters = { class: 1, field: 1, method: 1 };
    function allocate(kind) {
        let name;
        do {
            name = kind + '_' + counters[kind]++;
        } while (reserved.has(name));
        reserved.add(name);
        return name;
    }
    function forScript(script) {
        if (!scripts.has(script)) scripts.set(script, { managed: new Set(), owners: new Map(), locals: new Map(), classes: new Map() });
        return scripts.get(script);
    }
    // Sort by the original symbol, then coalesce aliases of the same module.
    for (const [kind, owner, key, , , , name] of [...rows].sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0))) {
        if (!owner || !name) continue;
        const config = forScript(owner.split('.')[0]);
        if (kind === 'class') {
            const symbol = name.split('/').at(-1);
            config.owners.set(symbol, owner);
            if (!fallbackClass.test(symbol)) continue;
            if (!classes.has(name)) classes.set(name, allocate('class'));
            config.classes.set(symbol, classes.get(name));
        } else if ((kind === 'wire' || kind === 'property') && !/^member\d+$/.test(name)) {
            config.managed.add(name);
        } else if (kind === 'local') config.locals.set(owner + '.' + key, name);
    }
    return { forScript, allocate };
}

function moduleBindings(file, checker, config, allocate) {
    const symbols = new Map();
    const owner = config.owners.get(file.fileName.split('/').at(-1).replace(/\.ts$/, ''));
    const used = new Set(file.identifiers.keys());
    for (const s of file.statements) {
        if (ts.getCombinedModifierFlags(s) & ts.ModifierFlags.Export) continue;
        const declarations = ts.isVariableStatement(s)
            ? s.declarationList.declarations
            : ts.isFunctionDeclaration(s) || ts.isClassDeclaration(s)
              ? [s]
              : [];
        for (const d of declarations) {
            if (!d.name || !ts.isIdentifier(d.name) || !shortBinding.test(d.name.text)) continue;
            const symbol = checker.getSymbolAtLocation(d.name);
            if (!symbol || symbols.has(symbol)) continue;
            const mapped = config.locals.get(owner + '.' + d.name.text);
            const fn =
                ts.isFunctionDeclaration(d) ||
                (d.initializer && ts.isFunctionLike(d.initializer)) ||
                (d.type && ts.isFunctionTypeNode(d.type)) ||
                checker.getTypeAtLocation(d.name).getCallSignatures().length;
            const name = mapped && !used.has(mapped) ? mapped : allocate(ts.isClassDeclaration(d) ? 'class' : fn ? 'method' : 'field');
            symbols.set(symbol, name);
            used.add(name);
        }
    }
    return symbols;
}

function shorthand(node) {
    const p = node.parent;
    if (p.name !== node) return false;
    return (
        ts.isShorthandPropertyAssignment(p) ||
        (ts.isBindingElement(p) && !p.propertyName && !p.dotDotDotToken && ts.isObjectBindingPattern(p.parent))
    );
}

export function fernflower(program, files, config, allocate) {
    const checker = program.getTypeChecker();
    const properties = new Map();
    const names = new Map();
    // Discover call sites before numbering fields. A storage slot may be
    // assigned its implementation in a different statement or module.
    for (const file of files) {
        walk(file, (node) => {
            if (
                (!ts.isIdentifier(node) && !ts.isStringLiteralLike(node)) ||
                !placeholder.test(node.text) ||
                config.managed.has(node.text) ||
                !propertyKey(node)
            )
                return;
            if (!properties.get(node.text)) properties.set(node.text, callable(node));
        });
    }
    for (const [key, method] of properties) names.set(key, allocate(method ? 'method' : 'field'));
    const runtime = Object.fromEntries([...config.classes, ...names].map(([old, name]) => [name, old]));
    const results = new Map();
    for (const file of files) {
        const module = moduleBindings(file, checker, config, allocate);
        const moduleName = (node) => {
            const symbol = ts.isShorthandPropertyAssignment(node.parent)
                ? checker.getShorthandAssignmentValueSymbol(node.parent)
                : checker.getSymbolAtLocation(node);
            return module.get(symbol) ?? config.classes.get(node.text);
        };
        const edits = localEdits(
            file,
            checker,
            (node) => names.get(node.text),
            moduleName,
            () => allocate('method')
        );
        function replace(node, text) {
            edits.push([node.getStart(), node.end, text]);
        }
        walk(file, (node) => {
            if (!ts.isIdentifier(node) && !ts.isStringLiteralLike(node)) return;
            if (shorthand(node)) return;
            const p = node.parent;
            if (ts.isStringLiteralLike(node) && (ts.isImportDeclaration(p) || ts.isExportDeclaration(p)) && p.moduleSpecifier === node) {
                const key = node.text.split('/').at(-1);
                const renamed = config.classes.get(key);
                if (renamed) replace(node, "'" + node.text.slice(0, -key.length) + renamed + "'");
                return;
            }
            if (propertyKey(node)) {
                const name = names.get(node.text);
                if (name) replace(node, ts.isIdentifier(node) ? name : "'" + name + "'");
                return;
            }
            if (!ts.isIdentifier(node)) return;
            const prefix = /^(?:Worker)?Class\d+/.exec(node.text)?.[0];
            const renamed = prefix && config.classes.get(prefix);
            if (renamed) replace(node, renamed + node.text.slice(prefix.length));
            else if (shortBinding.test(node.text)) {
                const name = moduleName(node);
                if (name) replace(node, name);
            }
        });
        if (edits.length) results.set(file, applyEdits(file.text, edits));
    }
    return { runtime, results };
}
