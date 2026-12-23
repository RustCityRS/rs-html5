import { basename, dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

const shape = (file, name) => file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
const assignment = (node) => ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
const value = ts.skipOuterExpressions;

function declaration(checker, name) {
    let symbol = checker.getSymbolAtLocation(name);
    if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol?.valueDeclaration;
}

function addImport(edits, file, target) {
    const name = basename(target.fileName, '.ts');
    if (file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/' + name))) return;
    const path = relative(dirname(file.fileName), target.fileName).replaceAll('\\', '/').slice(0, -3);
    edits.push([0, 0, 'import type { ' + name + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n"]);
}

function replace(edits, node, text) {
    if (node && node.getText() !== text) edits.push([node.getStart(), node.end, text]);
}

// An indexed store identifies both the type of the backing array and the
// factory which constructs each entry. Follow the symbol through the getter.
function indexedStores(checker, file) {
    const stores = [];
    walk(file, (node) => {
        if (!assignment(node) || !ts.isElementAccessExpression(node.left) || !ts.isCallExpression(node.right)) return;
        const call = node.right;
        const callee = value(call.expression);
        if (!ts.isIdentifier(callee) || call.arguments.length !== 1 || !ts.isObjectLiteralExpression(call.arguments[0])) return;
        const factory = declaration(checker, callee);
        const array = declaration(checker, value(node.left.expression));
        if (!factory || !array || array.getSourceFile() !== file || factory.getSourceFile() === file) return;
        stores.push({ call, factory, array, name: callee.text, properties: call.arguments[0].properties.filter(ts.isPropertyAssignment) });
    });
    return stores;
}

function typeArray(checker, file, edits, { array, name }) {
    const same = (expr) => declaration(checker, value(expr)) === array;
    if (array.type)
        walk(array.type, (n) => {
            if (ts.isArrayTypeNode(n)) replace(edits, n.elementType, name);
        });
    const api = shape(file, basename(file.fileName, '.ts'));
    walk(file, (node) => {
        if (assignment(node) && ts.isNewExpression(node.right) && same(node.left)) {
            replace(edits, node.right.typeArguments?.[0], name);
        }
        if (
            !ts.isReturnStatement(node) ||
            !node.expression ||
            !ts.isElementAccessExpression(node.expression) ||
            !same(node.expression.expression)
        )
            return;
        const method = node.parent.parent;
        if (!ts.isMethodDeclaration(method)) return;
        const member = api?.members.find((m) => m.name.getText() === method.name.getText());
        if (member?.type && ts.isFunctionTypeNode(member.type)) replace(edits, member.type.type, name);
    });
}

// A table's default static member and the custom entries are both made by
// the same factory. The number[] belongs to its input, never its result.
function tableInstance(checker, defaults, edits, store, table, changes) {
    const { name, factory, array } = table;
    const file = factory.getSourceFile();
    const api = shape(file, name + 'Api');
    const statics = shape(file, name + 'Factory');
    if (!api || statics?.members.length !== 1 || !factory.initializer) return;
    const arrow = value(factory.initializer);
    if (!ts.isArrowFunction(arrow) || !ts.isAsExpression(factory.initializer)) return;
    const field = statics.members[0].name.getText();
    const initializes = file.statements.some(
        (s) =>
            ts.isExpressionStatement(s) &&
            assignment(s.expression) &&
            s.expression.left.getText() === name + '.' + field &&
            ts.isCallExpression(s.expression.right) &&
            declaration(checker, s.expression.right.expression) === factory
    );
    if (!initializes) return;
    for (const property of store.properties) {
        if (!ts.isIdentifier(property.initializer)) continue;
        const local = declaration(checker, property.initializer);
        if (!local?.initializer || value(local.initializer).getText() !== name + '.' + field) continue;
        const reads = [];
        walk(defaults, (n) => {
            if (!assignment(n) || declaration(checker, n.left) !== local) return;
            const access = value(n.right);
            if (ts.isElementAccessExpression(access) && declaration(checker, value(access.expression)) === array) reads.push(n.right);
        });
        if (!reads.length) continue;
        typeArray(checker, defaults, edits, table);
        if (local.type) edits.push([local.name.end, local.type.end, '']);
        for (const expr of [local.initializer, ...reads]) replace(edits, expr, value(expr).getText());
        const tableEdits = [
            [statics.getFullStart(), statics.end, ''],
            [api.getStart(), api.name.end, 'export interface ' + name],
            [factory.initializer.getStart(), arrow.getStart(), ''],
            [arrow.end, factory.initializer.end, '']
        ];
        walk(arrow, (n) => {
            if (ts.isTypeReferenceNode(n) && n.typeName.getText() === api.name.text) replace(tableEdits, n, name);
        });
        changes.push({ file, edits: tableEdits });
        return property.name.getText();
    }
}

function skillOptions(checker, store, table, tableKey) {
    const file = store.factory.getSourceFile();
    const options = shape(file, store.name + 'Options');
    const api = shape(file, store.name);
    const edits = [];
    const types = new Map();
    for (const p of store.properties) {
        const key = p.name.getText();
        if (checker.getTypeAtLocation(p.initializer).flags & ts.TypeFlags.BooleanLike) types.set(key, 'boolean');
        if (tableKey === key) {
            types.set(key, table.name);
            addImport(edits, file, table.factory.getSourceFile());
        }
    }
    for (const m of options.members) if (types.has(m.name.getText())) replace(edits, m.type, types.get(m.name.getText()));
    const parameter = value(store.factory.initializer).parameters[0];
    walk(file, (node) => {
        const rhs = assignment(node) ? node.right : ts.isVariableDeclaration(node) ? node.initializer : undefined;
        if (!rhs || !ts.isPropertyAccessExpression(rhs) || declaration(checker, rhs.expression) !== parameter) return;
        const type = types.get(rhs.name.text);
        if (!type) return;
        if (ts.isVariableDeclaration(node)) {
            if (node.type) edits.push([node.name.end, node.type.end, '']);
        } else {
            const local = declaration(checker, node.left);
            if (local && local.getSourceFile() === file) replace(edits, local.type, type);
        }
        const getter = api.members.find((m) => m.name.getText() === rhs.name.text);
        if (getter?.type && ts.isFunctionTypeNode(getter.type)) replace(edits, getter.type.type, type);
    });
    return { file, edits };
}

// The same defaults are queried by the stat update handler and, in builds
// with groups, the group member reader. Match their method names to the
// actual factory APIs in this script, including partially mapped versions.
function statReaders(checker, files, stat, defaults, changes) {
    const name = basename(defaults.fileName, '.ts');
    const lookup = shape(defaults, name)?.members.find((m) => m.type && ts.isFunctionTypeNode(m.type) && m.type.parameters.length === 1);
    const methods = shape(stat, 'PlayerStat')?.members;
    if (!lookup || !methods) return;
    const key = lookup.name.getText();
    const statMethod = (key) => methods.find((m) => m.name.getText() === key);
    for (const file of files) {
        if (
            file === defaults ||
            !file.text.includes('.' + key + '(') ||
            (!file.text.includes('/PlayerStat') && !file.fileName.endsWith('/Variables.ts'))
        )
            continue;
        const edits = [];
        const getters = new Set();
        walk(file, (n) => {
            if (!ts.isPropertySignature(n) || !n.type || !ts.isFunctionTypeNode(n.type) || n.type.parameters.length) return;
            const result = n.type.type;
            const members = ts.isUnionTypeNode(result) ? result.types : [result];
            if (members.every(ts.isTypeLiteralNode) && members.some((t) => t.members.some((m) => m.name?.getText() === key))) {
                getters.add(n);
                replace(edits, result, name);
            }
        });
        if (!getters.size) continue;
        addImport(edits, file, defaults);
        const lists = new Set();
        walk(file, (n) => {
            if (
                ts.isAsExpression(n) &&
                ts.isCallExpression(n.expression) &&
                ts.isPropertyAccessExpression(n.expression.expression) &&
                getters.has(declaration(checker, n.expression.expression.name))
            )
                replace(edits, n, n.expression.getText());
            if (!assignment(n)) return;
            const left = value(n.left);
            if (!ts.isElementAccessExpression(left)) return;
            const origin = declaration(checker, n.right)?.initializer;
            if (!origin || !ts.isCallExpression(origin) || declaration(checker, value(origin.expression))?.getSourceFile() !== stat) return;
            const array = declaration(checker, value(left.expression));
            if (!array || array.getSourceFile() !== file) return;
            typeArray(checker, file, edits, { array, name: 'PlayerStat' });
            replace(edits, n.left, left.getText());
        });
        walk(file, (n) => {
            if (!ts.isPropertyAccessExpression(n) || !statMethod(n.name.text)) return;
            const ref = value(n.expression);
            if (!ts.isElementAccessExpression(ref)) return;
            if (ts.isPropertyAccessExpression(ref.expression) && ref.expression.name.text === 'xpAtJoin') {
                const type = declaration(checker, ref.expression.name)?.type;
                const ret = statMethod(n.name.text).type.type;
                if (type && ts.isArrayTypeNode(type) && ts.isTypeLiteralNode(type.elementType) && ret.kind === K.NumberKeyword) {
                    const member = type.elementType.members.find((m) => m.name?.getText() === n.name.text);
                    if (member?.type && ts.isFunctionTypeNode(member.type)) replace(edits, member.type.type, 'number');
                }
                return;
            }
            if (n.expression === ref || !ts.isIdentifier(ref.expression)) return;
            const read = declaration(checker, ref.expression)?.initializer;
            if (!read || !ts.isCallExpression(read) || !ts.isPropertyAccessExpression(read.expression)) return;
            const getter = declaration(checker, read.expression.name);
            if (
                getter?.getSourceFile() !== file ||
                !getter.type ||
                !ts.isFunctionTypeNode(getter.type) ||
                getter.type.type.getText() !== 'unknown[]'
            )
                return;
            lists.add(getter.type.type);
            replace(edits, n.expression, ref.getText());
        });
        if (lists.size) {
            addImport(edits, file, stat);
            for (const result of lists) replace(edits, result, 'PlayerStat[]');
        }
        changes.push({ file, edits });
    }
}

export function skillTables(program, files) {
    const stat = files.find((f) => f.fileName.endsWith('/PlayerStat.ts'));
    if (!stat) return [];
    const checker = program.getTypeChecker();
    const ref = shape(stat, 'PlayerStatOptions')?.members.find((m) => m.type && ts.isTypeReferenceNode(m.type));
    const skill = ref && declaration(checker, ref.type.typeName);
    if (!skill?.initializer || !ts.isArrowFunction(value(skill.initializer))) return [];
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('new Array<unknown>') || !file.text.includes('/' + skill.name.text)) continue;
        const stores = indexedStores(checker, file);
        const store = stores.find((s) => s.factory === skill);
        if (!store || !shape(skill.getSourceFile(), store.name + 'Options') || !shape(skill.getSourceFile(), store.name)) continue;
        const edits = [];
        const table = stores.find((s) => s !== store && s.array !== store.array);
        const tableKey = table && tableInstance(checker, file, edits, store, table, changes);
        typeArray(checker, file, edits, store);
        changes.push(skillOptions(checker, store, table, tableKey), { file, edits });
        statReaders(checker, files, stat, file, changes);
    }
    return changes;
}
