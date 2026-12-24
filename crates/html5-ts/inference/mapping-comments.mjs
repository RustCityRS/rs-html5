import { applyEdits, K, ts, walk } from './compiler.mjs';

function unwrap(node) {
    while (
        node &&
        (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node) || ts.isSatisfiesExpression(node))
    ) {
        node = node.expression;
    }
    return node;
}

function binding(statement) {
    if (ts.isVariableStatement(statement)) return statement.declarationList.declarations[0];
    return statement;
}

function assignment(node) {
    if (ts.isExpressionStatement(node)) node = node.expression;
    else if (ts.isVariableStatement(node)) node = binding(node).initializer;
    const op = unwrap(node);
    if (op && ts.isBinaryExpression(op) && op.operatorToken.kind === K.EqualsToken) return op;
}

function callable(node) {
    if (ts.isFunctionLike(node)) return true;
    const decl = binding(node);
    const value = unwrap(assignment(node)?.right ?? decl.initializer);
    return (value && ts.isFunctionLike(value)) || (ts.isPropertySignature(node) && node.type && ts.isFunctionTypeNode(node.type));
}

// The exported JS binding and the instance, constructor and factory views
// recovered from it all refer to the same archive module. Argument shapes
// are inferred types. Their keys belong to the script's property namespace.
function classOwners(origin, instances) {
    const result = new Map();
    function add(name, owner) {
        for (const suffix of ['', 'Api', 'Impl', 'Methods', 'Factory', 'Constructor']) result.set(name + suffix, owner);
        result.set(name + 'Initializer', owner + '.<init>');
    }
    if (origin) {
        add(origin.name, origin.owner);
        for (const [name, local] of instances ?? []) add(name, origin.owner + '.' + local);
    }
    return result;
}

function property(name) {
    if (name && ts.isComputedPropertyName(name)) name = name.expression;
    if (name && (ts.isIdentifier(name) || ts.isStringLiteralLike(name) || ts.isNumericLiteral(name))) return name.text;
}

function key(origin, name) {
    if (name === undefined || !Object.hasOwn(origin.members, name)) return;
    const raw = origin.members[name];
    if (raw == null) return;
    // Property strings can contain line breaks, including JS line separators.
    if (/^[\w$]+$/.test(raw)) return '.' + raw;
    return '[' + JSON.stringify(raw).replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029') + ']';
}

// A registration can extend another module (e.g. a ClientScriptOpCode
// handler). Keep the receiver's original owner and every part of the key.
function target(node, origin, owners) {
    let path = '';
    node = unwrap(node);
    while (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
        const name = ts.isPropertyAccessExpression(node) ? node.name : node.argumentExpression;
        if (ts.isElementAccessExpression(node) && !ts.isStringLiteralLike(name)) return;
        const part = key(origin, property(name));
        if (!part) return;
        if (part !== '.prototype') path = part + path;
        node = unwrap(node.expression);
    }
    if (!ts.isIdentifier(node)) return;
    if (!path) return origin.locals.includes(node.text) ? origin.owner + '.' + node.text : undefined;
    return (owners.get(node.text) ?? origin.owner) + path;
}

function declaration(node, origin, owners, classes) {
    const decl = binding(node);
    const name = property(decl.name);
    if (classes.has(name)) return classes.get(name);
    const op = assignment(node);
    if (op) {
        const path = target(op.left, origin, owners);
        if (path) return path;
    }
    if (name && origin.locals.includes(name)) return origin.owner + '.' + name;
}

// Process the final declarations after class promotion, object lifting and
// type recovery. Prettier gives inserted lines the declaration's indentation.
export function mappingComments({ revision, modules }) {
    const scripts = new Map();
    for (const { name, owner, members } of Object.values(modules)) {
        const script = owner.split('.')[0];
        if (!scripts.has(script)) scripts.set(script, { owners: new Map(), properties: new Map() });
        const { owners, properties } = scripts.get(script);
        owners.set(name, owner);
        // Some signatures are recovered from writes in other modules. Only
        // use script-wide evidence if all occurrences agree on one key.
        for (const [field, raw] of Object.entries(members)) {
            properties.set(field, properties.has(field) && properties.get(field) !== raw ? null : raw);
        }
    }
    return (file, source, instances) => {
        const origin = modules[file];
        const script = origin?.owner.split('.')[0];
        const { owners, properties } = scripts.get(script) ?? {};
        const classes = classOwners(origin, instances);
        const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
        const edits = [];

        function group(nodes, describe) {
            let previous;
            for (const node of nodes) {
                const start = node.getStart(tree);
                const info = origin && describe?.(node);
                const gap =
                    previous &&
                    callable(node) &&
                    (describe !== undefined || callable(previous)) &&
                    !(ts.isConstructorDeclaration(previous) && !previous.body && ts.isConstructorDeclaration(node));
                if (info || gap) {
                    const line = source.lastIndexOf('\n', start - 1) + 1;
                    let text = source.slice(line, start).trim() ? '\n' : '';
                    if (gap && !/\n\s*\n/.test(source.slice(previous.end, start))) text += '\n';
                    if (info) text += '// ' + revision + ' ' + info + '\n';
                    if (text) edits.push([start, start, text]);
                }
                previous = node;
            }
        }

        function statement(node) {
            if (ts.isImportDeclaration(node)) return;
            const type = ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node);
            if (
                !type &&
                !ts.isClassDeclaration(node) &&
                !ts.isFunctionDeclaration(node) &&
                !ts.isVariableStatement(node) &&
                !assignment(node)
            )
                return;
            const path = declaration(node, origin, owners, classes);
            if (path) return 'obf: ' + path;
            if (type) return ts.isInterfaceDeclaration(node) ? 'mapped synthetic interface' : 'mapped synthetic type';
            if (ts.isClassDeclaration(node)) return 'mapped synthetic class';
            if (ts.isVariableStatement(node) || ts.isFunctionDeclaration(node)) return 'mapped synthetic binding';
        }

        function member(node) {
            const parent = node.parent;
            const owner = ts.isObjectLiteralExpression(parent) ? origin.owner : classes.get(parent.name?.text);
            if (ts.isConstructorDeclaration(node) || ts.isConstructSignatureDeclaration(node) || ts.isCallSignatureDeclaration(node)) {
                return owner ? 'obf: ' + owner + '.<init>' : 'mapped synthetic constructor';
            }
            if (!node.name) return;
            const name = property(node.name);
            const part = key(origin, name);
            if (part) return 'obf: ' + (owner ?? script) + part;
            const raw = properties.get(name);
            if (raw?.startsWith('_')) return 'obf: ' + script + '.' + raw;
            return 'mapped synthetic member';
        }

        walk(tree, (node) => {
            if (ts.isSourceFile(node)) group(node.statements, statement);
            else if (ts.isBlock(node)) group(node.statements);
            else if (ts.isInterfaceDeclaration(node) || ts.isClassLike(node)) group(node.members, member);
            else if (ts.isObjectLiteralExpression(node)) {
                // Annotate module tables and Object.assign publications, not
                // temporary records passed as data inside method bodies.
                let parent = node.parent;
                while (parent && !ts.isStatement(parent) && !ts.isFunctionLike(parent) && !ts.isObjectLiteralExpression(parent))
                    parent = parent.parent;
                const table = parent?.parent === tree && (ts.isVariableStatement(parent) || ts.isExpressionStatement(parent));
                group(node.properties, (item) => (table || callable(item) ? member(item) : undefined));
            }
        });
        return applyEdits(source, edits);
    };
}

// Late promotions take place after the original mapping tables have
// been consumed. A mapped public class supplies its constructor owner.
export function constructorMappings(program, files) {
    const changes = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        const edits = [];
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name) continue;
            const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
            if (!ctor || ctor.modifiers || /\/[*/]/.test(file.text.slice(ctor.pos, ctor.getStart()))) continue;
            const owners = new Set(
                (ts.getLeadingCommentRanges(file.text, cls.pos) ?? [])
                    .map((r) => file.text.slice(r.pos, r.end))
                    .filter((text) => /^\/\/ \d+ obf: [\w$]+\.[\w$]+$/.test(text))
            );
            if (owners.size !== 1) continue;
            const [marker] = owners;
            edits.push([ctor.getStart(), ctor.getStart(), marker + '.<init>\n']);
        }
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
