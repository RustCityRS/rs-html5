import { basename, dirname, relative } from 'node:path';
import { K, parameters, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const api = (file, name) => file?.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
const member = (owner, name) => owner?.members.find((m) => m.name?.text === name);
const local = (checker, n) => checker.getSymbolAtLocation(raw(n))?.valueDeclaration;
const call = (n) => ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression);

function replace(edits, node, text) {
    if (node && node.getText() !== text) edits.push([node.getStart(), node.end, text]);
}

function typeImport(edits, file, target) {
    const name = basename(target.fileName, '.ts');
    if (file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/' + name))) return;
    const path = relative(dirname(file.fileName), target.fileName).replaceAll('\\', '/').slice(0, -3);
    edits.push([0, 0, 'import type { ' + name + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n"]);
}

function guard(edits, stmt, expr, value = 'undefined') {
    edits.push([stmt.getStart(), stmt.getStart(), 'if (' + expr + ' === ' + value + ') throw new TypeError();\n']);
}

// Both the list and its private LRU cache hold the result of the factory
// assigned on a miss. The imported constructor can be anonymous in older builds.
function variableList(checker, file, packet, config, changes) {
    const list = member(api(file, basename(file.fileName, '.ts')), 'list')?.type;
    if (!list || !ts.isFunctionTypeNode(list)) return;
    const edits = [];
    walk(file, (n) => {
        if (!assignment(n) || !(ts.isCallExpression(n.right) || ts.isNewExpression(n.right))) return;
        const factory = raw(n.right.expression);
        if (!ts.isIdentifier(factory) || !(checker.getSymbolAtLocation(factory)?.flags & ts.SymbolFlags.Alias)) return;
        const found = local(checker, n.left)?.initializer;
        if (!found || !call(found) || found.expression.name.text !== 'find') return;
        const cache = local(checker, found.expression.expression)?.initializer;
        if (!cache || !ts.isNewExpression(cache) || cache.expression.getText() !== 'LRUCache' || cache.typeArguments) return;
        edits.push([cache.expression.end, cache.expression.end, '<' + factory.text + '>']);
        replace(edits, list.type, factory.text + ' | null');
        const read = file.statements
            .filter(ts.isInterfaceDeclaration)
            .map((s) => member(s, 'getFile'))
            .find(Boolean);
        if (!read) return;
        typeImport(edits, file, packet);
        replace(edits, read.type.type, 'Packet | null | undefined');
        walk(n.parent.parent, (expr) => {
            if (!call(expr) || expr.expression.name.text !== 'decode') return;
            const receiver = expr.expression.expression;
            if (local(checker, receiver) !== local(checker, n.left)) return;
            replace(edits, receiver, raw(receiver).getText());
            if (!config || !expr.arguments[1]) return;
            const provider = local(checker, expr.arguments[1]);
            if (provider?.initializer?.kind !== K.NullKeyword) return;
            walk(file, (write) => {
                if (!assignment(write) || local(checker, write.left) !== provider || !ts.isPropertyAccessExpression(write.right)) return;
                const field = checker.getSymbolAtLocation(write.right.name)?.valueDeclaration;
                if (!field?.type || field.getSourceFile() !== file) return;
                typeImport(edits, file, config);
                replace(edits, field.type, 'typeof ConfigProvider');
                edits.push([provider.name.end, provider.end, ': typeof ConfigProvider']);
            });
        });
    });
    if (edits.length) changes.push({ file, edits });
}

function variableWrite(edits, stmt, update) {
    const [lookup] = update.arguments;
    if (!lookup || !call(lookup) || lookup.expression.name.text !== 'list') return;
    const provider = lookup.expression.expression;
    if (!call(provider)) return;
    const getter = raw(provider.expression.expression).getText() + '.' + provider.expression.name.text;
    const bit = update.expression.name.text === 'setVarBitValue';
    // The original provider does not always expose the bit list. Do not
    // swallow a failed lookup or turn a decoded null into a missing delta.
    const statements = ['const variables = ' + update.expression.expression.getText() + ';'];
    if (bit) statements.push('const types = ' + getter + '?.();', 'if (types === undefined) throw new TypeError();');
    else {
        const field = update.arguments[1].expression;
        statements.push('const types = ' + getter + '();');
        statements.push('if (' + field.getText() + ' === null) throw new TypeError();');
    }
    statements.push('const type = types.list(' + lookup.arguments[0].getText() + ');', 'if (type === null) throw new TypeError();');
    statements.push('variables.' + update.expression.name.text + '(type, ' + update.arguments[1].getText() + ');');
    replace(edits, stmt, statements.join('\n'));
}

function deltas(checker, file, packet, list) {
    const edits = [];
    const removed = new Set();
    const packetApi = api(packet, 'Packet');
    const listApi = api(list, 'VarTypeList');
    walk(file, (n) => {
        if ((ts.isMethodSignature(n) || ts.isMethodDeclaration(n)) && n.name.text === 'apply') {
            const arg = parameters(n)[0];
            if (!arg?.type || arg.type.getText() === 'PlayerGroup') return;
            const shape = api(file, arg.type.getText());
            if (shape) removed.add(shape);
            replace(edits, arg.type, 'PlayerGroup');
        }
        if (ts.isMethodDeclaration(n) && n.name.text === 'decode') {
            const self = n.parameters.find((p) => p.name.getText() === 'this');
            const shape = api(file, self?.type?.getText());
            if (!shape) return;
            walk(n.body, (write) => {
                if (!assignment(write) || !ts.isPropertyAccessExpression(write.left) || write.left.expression.kind !== K.ThisKeyword)
                    return;
                const field = member(shape, write.left.name.text);
                const rhs = raw(write.right);
                if (!field?.type || !ts.isCallExpression(rhs)) return;
                const target = raw(rhs.expression);
                if (ts.isIdentifier(target) && checker.getSymbolAtLocation(target)?.flags & ts.SymbolFlags.Alias) {
                    replace(edits, field.type, target.text);
                } else if (ts.isPropertyAccessExpression(target)) {
                    const receiver = target.expression;
                    if (local(checker, receiver) === parameters(n)[0]) {
                        const type = member(packetApi, target.name.text)?.type;
                        if (type?.kind === K.NumberKeyword) replace(edits, field.type, 'number');
                    } else if (call(receiver) && local(checker, receiver.expression.expression) === parameters(n)[1]) {
                        const result = member(listApi, target.name.text)?.type?.type;
                        if (!result || !ts.isUnionTypeNode(result) || !result.types.some(ts.isTypeLiteralNode)) return;
                        replace(edits, field.type, result.getText() + ' | undefined');
                        replace(edits, write.right, target.getText() + '(' + rhs.arguments[0].getText() + ')');
                    }
                }
            });
        }
        if (!ts.isExpressionStatement(n) || !ts.isCallExpression(n.expression)) return;
        const expr = n.expression;
        const target = raw(expr.expression);
        if (!ts.isPropertyAccessExpression(target)) return;
        if (target.name.text === 'apply' && ts.isElementAccessExpression(raw(target.expression))) {
            if (target.expression === raw(target.expression)) replace(edits, expr.expression, target.getText());
            else {
                // One archive attaches apply to a constructor instead of its
                // prototype. Keep the missing-method failure on that path.
                replace(
                    edits,
                    n,
                    'const update = ' +
                        raw(target.expression).getText() +
                        ";\nif (!('apply' in update)) throw new TypeError();\nupdate.apply(" +
                        expr.arguments[0].getText() +
                        ');'
                );
            }
        } else if (['setVarValue', 'setVarBitValue'].includes(target.name.text)) variableWrite(edits, n, expr);
    });
    for (const shape of removed) edits.push([shape.getFullStart(), shape.end, '']);
    return edits;
}

function manager(checker, file, packet, sparse) {
    const edits = [];
    const handlers = file.statements
        .filter(ts.isExpressionStatement)
        .map((s) => s.expression)
        .filter((e) => assignment(e) && ts.isArrowFunction(e.right) && ts.isPropertyAccessExpression(e.left));
    let group;
    const removed = new Set();
    for (const handler of handlers) {
        const target = raw(handler.left.expression);
        if (!ts.isPropertyAccessExpression(target)) continue;
        const receiver = ts.skipParentheses(handler.left.expression);
        if (!ts.isAsExpression(receiver) || !ts.isIntersectionTypeNode(receiver.type)) continue;
        const signature = receiver.type.types.map((t) => t.members && member(t, handler.left.name.text)?.type).find(Boolean);
        if (!signature || !ts.isFunctionTypeNode(signature)) continue;
        const param = signature.parameters[0];
        const shape = api(file, param.type?.getText());
        if (shape && shape.name.text !== 'Packet') removed.add(shape);
        for (const p of [param, handler.right.parameters[0]]) replace(edits, p.type, 'Packet');
        const body = handler.right.body;
        walk(body, (n) => {
            if (assignment(n) && n.left !== raw(n.left)) {
                const init = local(checker, n.right)?.initializer;
                if (init && ts.isCallExpression(init) && raw(init.expression).getText() === 'PlayerGroup') {
                    group = local(checker, n.left);
                    replace(edits, n.left, raw(n.left).getText());
                }
            }
            if (!ts.isCallExpression(n)) return;
            const callee = raw(n.expression);
            if (callee.getText() === 'PlayerGroupDelta') replace(edits, n.expression, callee.getText());
            if (!ts.isPropertyAccessExpression(callee)) return;
            if (callee.name.text === 'decode') {
                replace(edits, n.expression, callee.getText());
                replace(edits, n.arguments[0], raw(n.arguments[0]).getText());
            } else if (
                group &&
                n.arguments.length === 1 &&
                local(checker, n.arguments[0]) === group &&
                ts.isExpressionStatement(n.parent)
            ) {
                guard(edits, n.parent, group.name.text);
                replace(edits, n.expression, callee.getText());
            } else if (group && local(checker, callee.expression) === group && ts.isVariableDeclaration(n.parent)) {
                const stmt = n.parent.parent.parent;
                guard(edits, stmt, group.name.text);
                replace(edits, callee.expression, group.name.text);
                edits.push([stmt.end, stmt.end, '\nif (' + n.parent.name.text + ' === undefined) throw new TypeError();']);
            } else if (callee.expression !== raw(callee.expression)) {
                const target = raw(callee.expression);
                if (ts.isCallExpression(target) && ts.isVariableDeclaration(n.parent)) replace(edits, callee.expression, target.getText());
                if (
                    ts.isIdentifier(target) &&
                    ts.isExpressionStatement(n.parent) &&
                    n.arguments.length === 2 &&
                    n.arguments.every(ts.isPropertyAccessExpression)
                ) {
                    guard(edits, n.parent, target.text);
                    replace(edits, callee.expression, target.text);
                    for (const arg of n.arguments) replace(edits, arg.expression, raw(arg.expression).getText());
                }
            }
        });
    }
    if (!group?.type || !ts.isUnionTypeNode(group.type)) return [];
    for (const type of group.type.types) {
        const shape = api(file, type.getText());
        if (shape && shape.name.text !== 'PlayerGroup') removed.add(shape);
    }
    replace(edits, group.type, 'PlayerGroup | undefined');
    walk(file, (n) => {
        if (!ts.isReturnStatement(n) || !n.expression || !ts.isMethodDeclaration(n.parent.parent)) return;
        if (local(checker, n.expression) === group) replace(edits, n.parent.parent.type, 'PlayerGroup | undefined');
        if (call(n.expression) && local(checker, n.expression.expression.expression) === group) {
            typeImport(edits, file, sparse);
            replace(edits, n.parent.parent.type, basename(sparse.fileName, '.ts') + ' | undefined');
        }
    });
    typeImport(edits, file, packet);
    for (const shape of removed) edits.push([shape.getFullStart(), shape.end, '']);
    return edits;
}

export function groupUpdates(program, files) {
    const find = (name) => files.find((f) => f.fileName.endsWith('/' + name + '.ts'));
    const delta = find('PlayerGroupDelta');
    const handler = find('PlayerGroupManager');
    const packet = find('Packet');
    const group = find('PlayerGroup');
    const list = find('VarTypeList');
    if (!delta || !handler || !packet || !group || !list) return [];
    const checker = program.getTypeChecker();
    let sparse;
    walk(group, (n) => {
        if (!assignment(n) || !ts.isIdentifier(n.left) || !ts.isCallExpression(n.right) || n.right.arguments.length !== 0) return;
        const imported = checker.getSymbolAtLocation(raw(n.right.expression));
        if (imported?.flags & ts.SymbolFlags.Alias) sparse = checker.getAliasedSymbol(imported).valueDeclaration?.getSourceFile();
    });
    if (!sparse) return [];
    const changes = [];
    if (delta.text.includes('.setVarBitValue(')) {
        variableList(checker, list, packet, undefined, changes);
        const bit = find('VarBitTypeList');
        const type = find('VarBitType');
        if (bit && type) {
            variableList(checker, bit, packet, find('ConfigProvider'), changes);
            const setter = member(api(sparse, 'VarContainerSparse'), 'setVarBitValue')?.type;
            if (setter && ts.isFunctionTypeNode(setter)) {
                const edits = [];
                typeImport(edits, sparse, type);
                replace(edits, setter.parameters[0].type, 'VarBitType');
                replace(edits, setter.parameters[1].type, 'number');
                changes.push({ file: sparse, edits });
            }
        }
    }
    changes.push({ file: delta, edits: deltas(checker, delta, packet, list) });
    changes.push({ file: handler, edits: manager(checker, handler, packet, sparse) });
    return changes.filter((c) => c.edits.length);
}
