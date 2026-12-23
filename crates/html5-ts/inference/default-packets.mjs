import { posix } from 'node:path';
import { ts, K, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const replace = (node, text) => [node.getStart(), node.end, text];
const exported = (node) => !!(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export);

function dependency(file, source, name) {
    const specifier = posix.relative(posix.dirname(file.fileName), source.fileName).slice(0, -3);
    return 'import type { ' + name + " } from '" + (specifier.startsWith('.') ? '' : './') + specifier + "';\n";
}

function factory(call, checker) {
    const target = raw(call.expression);
    if (!ts.isIdentifier(target) || call.arguments.length !== 1 || !ts.isObjectLiteralExpression(call.arguments[0])) return;
    const symbol = checker.getSymbolAtLocation(target);
    if (!(symbol?.flags & ts.SymbolFlags.Alias)) return;
    const source = checker.getAliasedSymbol(symbol);
    if (!source.declarations?.some(ts.isInterfaceDeclaration)) return;
    const impl = source.valueDeclaration?.initializer;
    if (!impl || !ts.isArrowFunction(impl) || impl.parameters.length !== 1) return;
    const options = checker.getTypeAtLocation(impl.parameters[0]);
    return { target, impl, options, properties: call.arguments[0].properties };
}

// Null means retry. Missing archive entries instead pass undefined through
// to each factory's own validation, including its original error message.
function packetArgument(call, factory, checker) {
    const [prop, extra] = factory.properties;
    if (!prop || extra || !ts.isPropertyAssignment(prop) || prop.name.getText() !== 'data' || !ts.isIdentifier(prop.initializer)) return;
    const binding = checker.getSymbolAtLocation(prop.initializer);
    const read = binding?.valueDeclaration?.initializer;
    if (!read || !ts.isCallExpression(read) || !ts.isPropertyAccessExpression(read.expression) || read.expression.name.text !== 'getFile')
        return;
    const receiver = read.expression.expression;
    if (!ts.isPropertyAccessExpression(receiver) || receiver.name.text !== 'js5ResourceProvider') return;
    const provider = checker.getSymbolAtLocation(receiver.name)?.valueDeclaration;
    if (!provider?.type || provider.getSourceFile() !== call.getSourceFile()) return;
    const branch = ts.findAncestor(call, (n) => ts.isBlock(n) && ts.isIfStatement(n.parent) && n === n.parent.elseStatement);
    const test = branch?.parent.expression;
    if (
        !test ||
        !ts.isBinaryExpression(test) ||
        test.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        test.right.kind !== K.NullKeyword ||
        checker.getSymbolAtLocation(test.left) !== binding
    )
        return;
    const data = factory.options.getProperty('data')?.valueDeclaration;
    if (!data?.type || data.getSourceFile() !== factory.impl.getSourceFile()) return;
    const guarded = factory.impl.body.statements?.some((s) => {
        if (!ts.isIfStatement(s) || !ts.isBinaryExpression(s.expression)) return false;
        const { left, right, operatorToken } = s.expression;
        return (
            operatorToken.kind === K.ExclamationEqualsEqualsToken &&
            ts.isPropertyAccessExpression(left) &&
            checker.getSymbolAtLocation(left.name)?.valueDeclaration === data &&
            ts.isIdentifier(right) &&
            checker.isUndefinedSymbol(checker.getSymbolAtLocation(right))
        );
    });
    if (guarded) return { provider, data };
}

// The stats factory also uses a server-details getter on the manager.
// Resolve it from the requested membership query, which has a different
// generated name in each revision. Require a single matching export.
function serverGetter(manager, input, files) {
    if (!manager || !ts.isInterfaceDeclaration(manager) || !input || !ts.isTypeLiteralNode(input)) return;
    const [getter, extra] = input.members;
    const response = getter?.type;
    if (extra || !response || !ts.isFunctionTypeNode(response) || response.parameters.length || !ts.isTypeLiteralNode(response.type))
        return;
    const [query, other] = response.type.members;
    if (!query?.name || other || manager.members.some((m) => m.name?.getText() === getter.name.getText())) return;
    const key = query.name.getText();
    const matches = [];
    for (const file of files) {
        if (!file.text.includes(key)) continue;
        for (const decl of file.statements) {
            if (!ts.isInterfaceDeclaration(decl) || !exported(decl)) continue;
            const member = decl.members.find((m) => m.name?.getText() === key);
            if (
                member?.type &&
                ts.isFunctionTypeNode(member.type) &&
                !member.type.parameters.length &&
                member.type.type.kind === K.BooleanKeyword
            )
                matches.push(decl);
        }
    }
    if (matches.length !== 1) return;
    const source = input.getSourceFile();
    const original = source.statements
        .filter(ts.isInterfaceDeclaration)
        .flatMap((d) => [...d.members])
        .find((m) => m.name?.getText() === getter.name.getText());
    const comment = original && ts.getLeadingCommentRanges(source.text, original.pos)?.[0];
    const prefix = comment ? source.text.slice(comment.pos, comment.end) + '\n' : '';
    const name = getter.name.getText();
    return { owner: matches[0], name, member: prefix + name + ': () => ' + matches[0].name.text + ';' };
}

// Link list[index] = PlayerStat(...) to the actual array returned by the
// stats factory. Its allocation either succeeds or the factory throws.
function statList(checker, file, stats, item, managerEdits) {
    const local = (n) => checker.getSymbolAtLocation(raw(n))?.valueDeclaration;
    const result = item.call.parent;
    if (!ts.isVariableDeclaration(result)) return;
    let list;
    walk(file, (n) => {
        if (
            ts.isBinaryExpression(n) &&
            n.operatorToken.kind === K.EqualsToken &&
            ts.isElementAccessExpression(n.left) &&
            local(n.right) === result
        )
            list = local(n.left.expression);
    });
    const call = list?.initializer;
    if (
        !call ||
        !ts.isCallExpression(call) ||
        !ts.isPropertyAccessExpression(call.expression) ||
        local(call.expression.expression) !== stats.slot ||
        !(list.parent.flags & ts.NodeFlags.Const)
    )
        return;
    const methods = [];
    walk(stats.fn.impl.body, (n) => {
        if (ts.isMethodDeclaration(n) && n.body?.statements.length === 1 && ts.isReturnStatement(n.body.statements[0])) methods.push(n);
    });
    const getter = methods.find((n) => n.name.getText() === call.expression.name.text);
    const expression = getter?.body.statements[0].expression;
    if (!expression || !ts.isIdentifier(expression)) return;
    const array = local(expression);
    if (!array?.type || array.initializer?.kind !== K.NullKeyword) return;
    const writes = [];
    const uses = [];
    walk(stats.fn.impl.body, (n) => {
        if (!ts.isIdentifier(n) || n === array.name || local(n) !== array) return;
        if (ts.isAssignmentTarget(n)) writes.push(n.parent);
        else uses.push(n);
    });
    const [write, extra] = writes;
    if (
        !write ||
        extra ||
        !ts.isBinaryExpression(write) ||
        write.operatorToken.kind !== K.EqualsToken ||
        !ts.isNewExpression(write.right) ||
        write.right.expression.getText() !== 'Array' ||
        write.right.typeArguments?.length !== 1
    )
        return;
    const block = write.parent.parent;
    if (
        !ts.isBlock(block) ||
        !ts.isIfStatement(block.parent) ||
        block.parent.thenStatement !== block ||
        block.parent.parent !== stats.fn.impl.body
    )
        return;
    const fail = block.parent.elseStatement;
    if (
        !fail ||
        !ts.isBlock(fail) ||
        !fail.statements.length ||
        !ts.isThrowStatement(fail.statements.at(-1)) ||
        uses.some((n) => n.pos < block.parent.end)
    )
        return;
    const source = stats.fn.impl.getSourceFile();
    const type = item.fn.target.text;
    const stat = checker.getTypeAtLocation(item.fn.target).getCallSignatures()[0]?.getReturnType();
    if (!stat) return;
    const edits = [[array.type.getStart(), array.end, type + '[]'], replace(write.right.typeArguments[0], type)];
    const imports = [dependency(source, item.fn.impl.getSourceFile(), type)];
    for (const method of methods) {
        const member = checker.getContextualType(method.parent)?.getProperty(method.name.text)?.valueDeclaration;
        if (!member?.type || !ts.isFunctionTypeNode(member.type)) continue;
        if (method === getter) {
            edits.push(replace(member.type.type, type + '[]'));
            continue;
        }
        const result = method.body.statements[0].expression;
        if (!result || !ts.isCallExpression(result) || !ts.isPropertyAccessExpression(result.expression)) continue;
        const access = result.expression.expression;
        if (!ts.isElementAccessExpression(access) || local(access.expression) !== array) continue;
        const prop = stat.getProperty(result.expression.name.text);
        const value = prop && checker.getTypeOfSymbolAtLocation(prop, result).getCallSignatures()[0]?.getReturnType();
        if (value?.flags & ts.TypeFlags.NumberLike) edits.push(replace(member.type.type, 'number'));
    }
    const server = stats.getter.owner;
    imports.push(dependency(source, server.getSourceFile(), server.name.text));
    walk(source, (n) => {
        if (ts.isPropertySignature(n) && n.name.getText() === stats.getter.name && n.type && ts.isFunctionTypeNode(n.type))
            edits.push(replace(n.type.type, server.name.text));
    });
    edits.push([0, 0, imports.join('')]);
    walk(file, (n) => {
        if (ts.isNonNullExpression(n) && local(n.expression) === list) managerEdits.push([n.expression.end, n.end, '']);
    });
    return { file: source, edits };
}

export function defaultPackets(program, files) {
    const file = files.find((f) => f.fileName.endsWith('/GameStateManager.ts'));
    const provider = files.find((f) => f.fileName.endsWith('/Js5ResourceProvider.ts'));
    if (!file || !provider) return [];
    const checker = program.getTypeChecker();
    const local = (n) => checker.getSymbolAtLocation(n)?.valueDeclaration;
    const module = checker.getSymbolAtLocation(provider);
    const js5 = module && checker.getExportsOfModule(module).find((s) => s.name === 'Js5ResourceProvider');
    const getFile = js5 && checker.getTypeOfSymbolAtLocation(js5, provider).getProperty('getFile');
    const result = getFile && checker.getTypeOfSymbolAtLocation(getFile, provider).getCallSignatures()[0]?.getReturnType();
    if (
        !result?.isUnion() ||
        !result.types.some((t) => t.flags & ts.TypeFlags.Null) ||
        !result.types.some((t) => t.flags & ts.TypeFlags.Undefined)
    )
        return [];
    const packet = result.getNonNullableType().getSymbol();
    if (packet?.name !== 'Packet') return [];
    const source = packet.declarations[0].getSourceFile();
    const edits = [];
    const groups = [];
    const imports = new Map();
    const providers = new Set();
    const storage = new Map();
    const inputs = new Set();
    const calls = [];
    const old = new Set();
    let stats, stat;
    function store(decl, factory, call) {
        const name = factory.target.text + ' | null';
        if (decl.type.getText() !== name) {
            const shape = checker.getTypeFromTypeNode(decl.type).getNonNullableType().getSymbol()?.declarations?.[0];
            if (shape && ts.isInterfaceDeclaration(shape) && shape.getSourceFile() === file && !exported(shape)) old.add(shape);
            edits.push(replace(decl.type, name));
        }
        storage.set(decl, name);
        if (call.expression !== factory.target) edits.push(replace(call.expression, factory.target.text));
    }
    walk(file, (call) => {
        if (!ts.isCallExpression(call)) return;
        calls.push(call);
        if (!ts.isBinaryExpression(call.parent) || call.parent.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(call.parent.left))
            return;
        const slot = local(call.parent.left);
        if (!slot?.type || slot.initializer?.kind !== K.NullKeyword) return;
        const fn = factory(call, checker);
        const input = fn && packetArgument(call, fn, checker);
        if (!input) return;
        const { data, provider: receiver } = input;
        if (!inputs.has(data)) {
            const decoder = data.getSourceFile();
            const updates = [];
            if (data.type.getText() !== 'Packet | undefined') updates.push(replace(data.type, 'Packet | undefined'));
            if (!checker.resolveName('Packet', decoder, ts.SymbolFlags.Alias | ts.SymbolFlags.Type, true))
                updates.push([0, 0, dependency(decoder, source, 'Packet')]);
            // A decoder's data field is unrelated to a browser MessageEvent.
            const options = data.parent;
            const name = fn.impl.parent.name?.text + 'Options';
            if (
                ts.isInterfaceDeclaration(options) &&
                options.name.text.endsWith('MessageEvent') &&
                !exported(options) &&
                !checker.resolveName(name, decoder, ts.SymbolFlags.Type, true)
            ) {
                const symbol = checker.getSymbolAtLocation(options.name);
                walk(decoder, (n) => {
                    if (ts.isIdentifier(n) && n.text === options.name.text && checker.getSymbolAtLocation(n) === symbol)
                        updates.push(replace(n, name));
                });
            }
            if (updates.length) groups.push({ file: decoder, edits: updates });
            inputs.add(data);
        }
        if (!providers.has(receiver)) {
            providers.add(receiver);
            if (receiver.type.getText() !== 'typeof Js5ResourceProvider') {
                edits.push(replace(receiver.type, 'typeof Js5ResourceProvider'));
                imports.set('Js5ResourceProvider', provider);
            }
        }
        store(slot, fn, call);
    });
    if (!storage.size) return [];
    for (const call of calls) {
        const target = raw(call.expression);
        if (target === call.expression) continue;
        if (ts.isPropertyAccessExpression(target) && call.arguments.length === 1) {
            const value = storage.get(local(call.arguments[0]));
            const type = local(target.name)?.type;
            const arg = type && ts.isFunctionTypeNode(type) && type.parameters[0]?.type;
            if (value && arg?.getText() === 'null' && arg.getSourceFile() === file) {
                edits.push(replace(arg, value), replace(call.expression, target.getText()));
            }
            continue;
        }
        const fn = factory(call, checker);
        if (!fn || fn.properties.length !== 2 || !fn.properties.every(ts.isPropertyAssignment)) continue;
        const item = fn.properties.find(
            (p) =>
                ts.isCallExpression(p.initializer) &&
                ts.isPropertyAccessExpression(p.initializer.expression) &&
                storage.has(local(raw(p.initializer.expression.expression)))
        );
        if (!item) continue;
        const sibling = fn.properties.find((p) => p !== item);
        if (target.text === 'PlayerStat' && sibling.initializer.kind === K.FalseKeyword && item.initializer.arguments.length === 1) {
            edits.push(replace(call.expression, target.getText()));
            stat = { fn, call };
            continue;
        }
        if (!ts.isBinaryExpression(call.parent) || item.initializer.arguments.length || !ts.isIdentifier(sibling.initializer)) continue;
        const slot = local(call.parent.left);
        const manager = checker.getTypeAtLocation(sibling.initializer).getSymbol()?.declarations?.[0];
        if (!slot?.type || slot.initializer?.kind !== K.NullKeyword || !manager || manager.getSourceFile() !== file) continue;
        const getter = serverGetter(manager, fn.options.getProperty(sibling.name.getText())?.valueDeclaration?.type, files);
        if (!getter) continue;
        imports.set(getter.owner.name.text, getter.owner.getSourceFile());
        edits.push([manager.members.end, manager.members.end, '\n' + getter.member + '\n']);
        store(slot, fn, call);
        stats = { slot, fn, getter };
    }
    const list = stats && stat && statList(checker, file, stats, stat, edits);
    if (list) groups.push(list);
    walk(file, (n) => {
        if (!ts.isMethodDeclaration(n) || n.body?.statements.length !== 1 || !ts.isObjectLiteralExpression(n.parent)) return;
        const ret = n.body.statements[0];
        if (!ts.isReturnStatement(ret) || !ret.expression || !ts.isIdentifier(ret.expression)) return;
        const type = storage.get(local(ret.expression));
        if (!type) return;
        const slot = checker.getContextualType(n.parent)?.getProperty(n.name.text)?.valueDeclaration;
        if (slot?.type && ts.isFunctionTypeNode(slot.type) && slot.type.type.getText() !== type) edits.push(replace(slot.type.type, type));
    });
    for (const decl of old) {
        let used = false;
        walk(file, (n) => {
            if (
                ts.isTypeReferenceNode(n) &&
                n.typeName.getText() === decl.name.text &&
                !edits.some(([a, b]) => n.getStart() >= a && n.end <= b)
            )
                used = true;
        });
        if (!used) edits.push([decl.getFullStart(), decl.end, '']);
    }
    const prefix = [...imports]
        .filter(([name]) => !checker.resolveName(name, file, ts.SymbolFlags.Alias, true))
        .map(([name, source]) => dependency(file, source, name))
        .join('');
    if (prefix) edits.push([0, 0, prefix]);
    if (edits.length) groups.push({ file, edits });
    return groups;
}
