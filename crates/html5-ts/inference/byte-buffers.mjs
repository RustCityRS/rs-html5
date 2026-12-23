import { posix } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

function replace(edits, node, text) {
    if (node && node.getText() !== text) edits.push([node.getStart(), node.end, text]);
}

function importType(file, edits, source, name) {
    if (
        !source ||
        source === file ||
        file.statements.some((s) => ts.isImportDeclaration(s) && s.importClause?.namedBindings?.elements?.some((n) => n.name.text === name))
    )
        return;
    let path = posix.relative(posix.dirname(file.fileName), source.fileName).replace(/\.ts$/, '');
    if (!path.startsWith('.')) path = './' + path;
    edits.push([0, 0, 'import type { ' + name + " } from '" + path + "';\n"]);
}

function removeShape(file, edits, shape) {
    const marker = ts
        .getLeadingCommentRanges(file.text, shape.pos)
        ?.find(({ pos, end }) => file.text.slice(pos, end).includes('mapped synthetic interface'));
    if (marker) edits.push([marker.pos, shape.end, '']);
}

function assigned(step) {
    const expr = ts.isExpressionStatement(step) && step.expression;
    if (
        expr &&
        ts.isBinaryExpression(expr) &&
        expr.operatorToken.kind === K.EqualsToken &&
        ts.isPropertyAccessExpression(expr.left) &&
        expr.left.expression.kind === K.ThisKeyword
    )
        return expr;
}

// Packet accepts a size or a backing buffer. A successful construction
// initializes both the ArrayBuffer and its view in either branch.
function packetBuffers(file, edits) {
    const api = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'Packet');
    const impl = file.statements.find(
        (s) => ts.isClassDeclaration(s) && s.members.some((m) => ts.isMethodDeclaration(m) && m.name.text === 'getData')
    );
    const ctor = impl?.members.find(ts.isConstructorDeclaration);
    if (!api || !ctor?.body || impl.heritageClauses?.length || impl.members.some(ts.isPropertyDeclaration)) return new Set();
    const branch = ctor.body.statements.find(ts.isIfStatement);
    if (!branch?.elseStatement || !ts.isIfStatement(branch.elseStatement) || !branch.elseStatement.elseStatement) return new Set();
    const failure = branch.elseStatement.elseStatement;
    if (!ts.isBlock(failure) || !failure.statements.some(ts.isThrowStatement)) return new Set();
    let earlyReturn = false;
    walk(ctor.body, (n) => {
        if (ts.isReturnStatement(n)) earlyReturn = true;
    });
    if (earlyReturn) return new Set();
    const pairs = [branch.thenStatement, branch.elseStatement.thenStatement].map((s) =>
        ts.isBlock(s) ? s.statements.map(assigned).filter(Boolean) : []
    );
    const [[alloc, view], [reuse, second]] = pairs;
    if (
        !alloc ||
        !view ||
        !reuse ||
        !second ||
        pairs.some((p) => p.length !== 2) ||
        alloc.left.name.text !== 'data' ||
        reuse.left.name.text !== 'data' ||
        !ts.isNewExpression(alloc.right) ||
        alloc.right.expression.getText() !== 'ArrayBuffer' ||
        reuse.right.getText() !== ctor.parameters[1]?.name.getText() ||
        branch.elseStatement.expression.getText() !== reuse.right.getText() + ' !== undefined' ||
        view.left.name.text !== second.left.name.text ||
        ![view, second].every((a) => a.right.getText() === 'new Uint8Array(this.data)')
    )
        return new Set();
    const getters = new Set();
    const fields = [];
    for (const [index, [field, type]] of [
        ['data', 'ArrayBuffer'],
        [view.left.name.text, 'Uint8Array']
    ].entries()) {
        const initial = ctor.body.statements[index];
        const expr = initial && assigned(initial);
        const property = api.members.find((p) => ts.isPropertySignature(p) && p.name.text === field);
        if (
            !expr ||
            expr.left.name.text !== field ||
            expr.right.getText() !== 'undefined' ||
            property?.type?.getText() !== type + ' | undefined'
        )
            continue;
        let changed = false;
        walk(impl, (n) => {
            if (
                ts.isPropertyAccessExpression(n) &&
                n.expression.kind === K.ThisKeyword &&
                n.name.text === field &&
                ts.isAssignmentTarget(n) &&
                !pairs.flat().includes(n.parent) &&
                n.parent !== expr
            )
                changed = true;
        });
        if (changed) continue;
        for (const m of impl.members) {
            if (!ts.isMethodDeclaration(m) || m.body?.statements.length !== 1) continue;
            const stmt = m.body.statements[0];
            if (!ts.isReturnStatement(stmt) || stmt.expression?.getText() !== 'this.' + field) continue;
            const sig = api.members.find((p) => ts.isMethodSignature(p) && p.name.text === m.name.text);
            if (!sig || m.type?.getText() !== type + ' | undefined') continue;
            getters.add(m.name.text);
            // Preserve the original property creation order with native class
            // fields, while keeping explicit undefined writes out of the body.
            const comments = ts.getLeadingCommentRanges(file.text, property.pos) ?? [];
            const marker = comments.map(({ pos, end }) => file.text.slice(pos, end)).find((s) => s.includes(' obf: '));
            fields.push((marker ? marker + '\n' : '') + field + ': ' + type + ';');
            edits.push([initial.getStart(), initial.end, '']);
            replace(edits, property.type, type);
            replace(edits, m.type, type);
            replace(edits, sig.type, type);
            walk(impl, (n) => {
                if (
                    ts.isNonNullExpression(n) &&
                    ts.isPropertyAccessExpression(n.expression) &&
                    n.expression.expression.kind === K.ThisKeyword &&
                    n.expression.name.text === field
                )
                    edits.push([n.expression.end, n.end, '']);
            });
            break;
        }
    }
    if (fields.length !== 2) {
        edits.length = 0;
        return new Set();
    }
    edits.push([impl.members.pos, impl.members.pos, '\n' + fields.join('\n') + '\n']);
    return getters;
}

function apiFor(file, method) {
    const owner = method.parent.parent;
    const type = ts.isVariableDeclaration(owner) && owner.type;
    const api = type && file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === type.getText());
    return api?.members.find((m) => m.name?.text === method.name.text)?.type;
}

// Only numeric arrays used exclusively through byte indexing are valid
// typed-array arguments. Arrays grown with push or splice stay number[].
function codec(file, edits, checker) {
    const keys = new Set();
    walk(file, (method) => {
        if (!ts.isMethodDeclaration(method) || !method.body) return;
        const api = apiFor(file, method);
        if (!api?.parameters) return;
        for (const [i, param] of method.parameters.entries()) {
            if (param.type?.getText() !== 'number[]' || api.parameters[i]?.type?.getText() !== 'number[]') continue;
            const symbol = checker.getSymbolAtLocation(param.name);
            let indexed = false,
                safe = true;
            walk(method.body, (n) => {
                if (!ts.isIdentifier(n) || n.text !== param.name.text || checker.getSymbolAtLocation(n) !== symbol) return;
                if (ts.isElementAccessExpression(n.parent) && n.parent.expression === n) indexed = true;
                else if (!ts.isPropertyAccessExpression(n.parent) || n.parent.name.text !== 'length' || ts.isAssignmentTarget(n.parent))
                    safe = false;
            });
            if (!safe || !indexed) continue;
            keys.add(method.name.text);
            for (const p of [param, api.parameters[i]]) replace(edits, p.type, 'number[] | Uint8Array');
        }
    });
    return keys;
}

function sourceTypes(files, checker) {
    const client = files.find((f) => posix.basename(f.fileName) === 'Client.ts');
    const provider = files.find((f) => posix.basename(f.fileName) === 'Js5ResourceProvider.ts');
    if (!client || !provider) return;
    let result;
    walk(client, (n) => {
        if (
            !ts.isCallExpression(n) ||
            n.arguments.length !== 3 ||
            n.arguments[0].getText() !== 'Js5ResourceProvider' ||
            n.arguments[2].text !== 'huffman' ||
            !ts.isPropertyAccessExpression(n.expression)
        )
            return;
        const archive = checker.getTypeAtLocation(n.arguments[1]).getSymbol();
        const settings = archive?.declarations?.find(ts.isInterfaceDeclaration);
        if (settings) result = { provider, settings, init: n.expression.name.text, owner: n.expression.expression.getText(), client };
    });
    return result;
}

function setup(file, edits, checker, source) {
    if (!source) return;
    const { provider, settings, init } = source;
    importType(file, edits, provider, 'Js5ResourceProvider');
    importType(file, edits, settings.getSourceFile(), settings.name.text);
    const types = ['typeof Js5ResourceProvider', settings.name.text, 'string'];
    walk(file, (n) => {
        if (!ts.isMethodDeclaration(n) || n.name.text !== init || n.parameters.length !== 3) return;
        const api = apiFor(file, n);
        if (!api?.parameters) return;
        const old = api.parameters[0].type;
        const shape =
            old && ts.isTypeReferenceNode(old) && checker.getSymbolAtLocation(old.typeName)?.declarations?.find(ts.isInterfaceDeclaration);
        if (shape && shape.parent === file) removeShape(file, edits, shape);
        for (const [i, p] of n.parameters.entries()) {
            replace(edits, api.parameters[i].type, types[i]);
            replace(edits, p.type, types[i]);
            for (const statement of n.body.statements) {
                const expr = ts.isExpressionStatement(statement) && statement.expression;
                if (!expr || !ts.isBinaryExpression(expr) || expr.right.getText() !== p.name.getText() || !ts.isIdentifier(expr.left))
                    continue;
                const slot = checker.getSymbolAtLocation(expr.left)?.valueDeclaration;
                if (slot && ts.isVariableDeclaration(slot)) replace(edits, slot.type, types[i]);
            }
        }
    });
}

function wordCodec(file, edits, checker, packet, keys, source) {
    importType(file, edits, packet, 'Packet');
    setup(file, edits, checker, source);
    walk(file, (method) => {
        if (!ts.isMethodDeclaration(method) || !method.body) return;
        const api = apiFor(file, method);
        if (!api?.parameters) return;
        const first = method.parameters[0];
        const packetMethod =
            first &&
            method.body.getText().includes(first.name.getText() + '.getData()') &&
            method.body.getText().includes(first.name.getText() + '.getPos()');
        if (packetMethod) {
            const old = api.parameters[0].type;
            const shape =
                ts.isTypeReferenceNode(old) && checker.getSymbolAtLocation(old.typeName)?.declarations?.find(ts.isInterfaceDeclaration);
            if (shape && shape.parent === file) removeShape(file, edits, shape);
            replace(edits, old, 'Packet');
            replace(edits, first.type, 'Packet');
            if (method.parameters.length === 1 && api.type.kind === K.UnknownKeyword) replace(edits, api.type, 'string');
        }
        walk(method.body, (n) => {
            if (ts.isCallExpression(n) && ts.isAsExpression(ts.skipParentheses(n.expression))) {
                const fn = ts.skipOuterExpressions(n.expression);
                if (
                    ts.isPropertyAccessExpression(fn) &&
                    (keys.has(fn.name.text) || fn.name.text === source?.init) &&
                    checker.getSymbolAtLocation(fn.expression)?.valueDeclaration?.type?.getText() === 'typeof Huffman'
                )
                    replace(edits, n.expression, fn.getText());
            }
            if (!packetMethod || !ts.isAsExpression(n)) return;
            const value = ts.isIdentifier(n.expression)
                ? checker.getSymbolAtLocation(n.expression)?.valueDeclaration?.initializer
                : n.expression;
            if (
                !value ||
                !ts.isCallExpression(value) ||
                !ts.isPropertyAccessExpression(value.expression) ||
                value.expression.expression.getText() !== first.name.getText()
            )
                return;
            const name = value.expression.name.text;
            if ((name === 'getData' && n.type.getText() === 'Iterable<number>') || (name === 'getPos' && n.type.kind === K.NumberKeyword)) {
                replace(edits, ts.isParenthesizedExpression(n.parent) ? n.parent : n, n.expression.getText());
            }
        });
    });
}

function wordBinding({ client, owner }, edits, checker) {
    let key;
    walk(client, (node) => {
        if (
            !ts.isBinaryExpression(node) ||
            node.operatorToken.kind !== K.EqualsToken ||
            node.right.getText() !== owner ||
            !ts.isBinaryExpression(node.parent)
        )
            return;
        const property = ts.skipOuterExpressions(node.left);
        const outer = node.parent.left;
        if (!ts.isPropertyAccessExpression(property) || !ts.isPropertyAccessExpression(outer) || property.name.text !== outer.name.text)
            return;
        key = outer.name.text;
        if (ts.isAsExpression(ts.skipParentheses(node.left))) replace(edits, node.left, property.getText());
        for (const target of [property, outer]) {
            const declaration = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
            if (declaration && ts.isPropertySignature(declaration) && declaration.getSourceFile() === client)
                replace(edits, declaration.type, 'typeof ' + owner);
        }
    });
    return key;
}

function chatPackets(file, edits, checker, word, owner, key, packet) {
    const iface = packet.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'Packet');
    const methods = new Set(iface.members.filter(ts.isMethodSignature).map((m) => m.name.text));
    const shape = (t) => t && ts.isTypeLiteralNode(t) && t.members.length && t.members.every((m) => methods.has(m.name?.text));
    const api = new Set();
    walk(word, (n) => {
        if (ts.isMethodDeclaration(n) && n.body?.getText().includes('.getData()')) api.add(n.name.text);
    });
    const slots = [];
    walk(file, (n) => {
        if (
            ts.isPropertySignature(n) &&
            n.name.text === key &&
            n.type &&
            ts.isTypeLiteralNode(n.type) &&
            n.type.members.some((p) => api.has(p.name?.text))
        )
            slots.push(n);
    });
    if (!slots.length) return;
    importType(file, edits, word, owner);
    importType(file, edits, packet, 'Packet');
    for (const slot of slots) replace(edits, slot.type, 'typeof ' + owner);
    const outgoing = new Set();
    const replaced = new Map();
    const phrases = [];
    let phrase;
    const typed = new Set();
    walk(file, (n) => {
        if (ts.isPropertySignature(n) && n.name.text === 'activeChatPhrase' && n.type && ts.isTypeLiteralNode(n.type)) phrases.push(n.type);
        if (
            ts.isBinaryExpression(n) &&
            ts.isPropertyAccessExpression(n.left) &&
            n.left.name.text === 'activeChatPhrase' &&
            ts.isCallExpression(n.right)
        ) {
            const fn = checker.getTypeAtLocation(ts.skipOuterExpressions(n.right.expression)).getCallSignatures()[0];
            if (fn) phrase = fn.getReturnType();
        }
        if (
            ts.isPropertySignature(n) &&
            n.name.text === 'packet' &&
            n.type?.kind === K.UnknownKeyword &&
            ts.isTypeLiteralNode(n.parent) &&
            n.parent.members.length === 1 &&
            ts.isFunctionTypeNode(n.parent.parent)
        ) {
            outgoing.add(n);
            replace(edits, n.type, 'Packet');
        }
        if (
            ts.isParameter(n) &&
            ts.isFunctionTypeNode(n.parent) &&
            n.parent.parameters[0] === n &&
            n.type &&
            ts.findAncestor(n, ts.isAsExpression) &&
            n.parent.parameters[1]?.questionToken &&
            n.parent.parameters[1]?.type?.kind === K.UnknownKeyword
        ) {
            const declaration =
                ts.isTypeReferenceNode(n.type) &&
                checker.getSymbolAtLocation(n.type.typeName)?.declarations?.find(ts.isInterfaceDeclaration);
            if (shape(n.type)) replace(edits, n.type, 'Packet');
            if (
                declaration &&
                declaration.parent === file &&
                declaration.members.length &&
                declaration.members.every((m) => methods.has(m.name?.text))
            ) {
                replace(edits, n.type, 'Packet');
                replaced.set(declaration, checker.getSymbolAtLocation(declaration.name));
            }
        }
        if (
            ts.isAsExpression(n) &&
            ts.isPropertyAccessExpression(n.expression) &&
            n.expression.name.text === 'packet' &&
            (shape(n.type) || (ts.isUnionTypeNode(n.type) && n.type.types.every(shape))) &&
            checker.getSymbolAtLocation(n.expression.name)?.declarations?.some((d) => outgoing.has(d))
        ) {
            replace(edits, ts.isParenthesizedExpression(n.parent) ? n.parent : n, n.expression.getText());
        }
        if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
        const receiver = ts.skipOuterExpressions(n.expression.expression);
        if (!api.has(n.expression.name.text) && !(ts.isPropertyAccessExpression(receiver) && receiver.name.text === 'packet')) return;
        const fn = ts.findAncestor(n, ts.isArrowFunction);
        if (
            !fn ||
            typed.has(fn) ||
            !ts.isBinaryExpression(fn.parent) ||
            !ts.isIdentifier(fn.parent.left) ||
            !fn.parameters.every((p) => p.type?.kind === K.UnknownKeyword)
        )
            return;
        typed.add(fn);
        const symbol = checker.getSymbolAtLocation(fn.parent.left);
        const slot = symbol?.valueDeclaration;
        if (!slot?.type || !ts.isFunctionTypeNode(slot.type)) return;
        const callers = [];
        const exports = [];
        walk(file, (call) => {
            if (ts.isCallExpression(call) && ts.isIdentifier(call.expression) && checker.getSymbolAtLocation(call.expression) === symbol)
                callers.push(call);
            if (
                ts.isPropertyAssignment(call) &&
                ts.isIdentifier(call.initializer) &&
                checker.getSymbolAtLocation(call.initializer) === symbol
            )
                exports.push(apiFor(file, call));
        });
        if (!callers.length) return;
        for (const [i, p] of fn.parameters.entries()) {
            const hasType = (flags) =>
                callers.every((call) => call.arguments[i] && checker.getTypeAtLocation(call.arguments[i]).flags & flags);
            const type = hasType(ts.TypeFlags.StringLike) ? 'string' : hasType(ts.TypeFlags.NumberLike) ? 'number' : undefined;
            if (!type) continue;
            replace(edits, p.type, type);
            replace(edits, slot.type.parameters[i]?.type, type);
            for (const api of exports) replace(edits, api?.parameters?.[i]?.type, type);
        }
    });
    if (phrase)
        for (const type of phrases)
            for (const member of type.members) {
                if (member.type?.type?.kind !== K.UnknownKeyword || member.type.parameters?.length !== 0) continue;
                const property = phrase.getProperty(member.name.text);
                const call = property && checker.getTypeOfSymbolAtLocation(property, member).getCallSignatures()[0];
                if (call && call.getReturnType().flags & ts.TypeFlags.NumberLike) replace(edits, member.type.type, 'number');
            }
    for (const [shape, symbol] of replaced) {
        let used = false;
        walk(file, (n) => {
            if (
                ts.isIdentifier(n) &&
                n !== shape.name &&
                n.text === shape.name.text &&
                checker.getSymbolAtLocation(n) === symbol &&
                !edits.some(([a, b]) => a <= n.getStart() && n.end <= b)
            )
                used = true;
        });
        if (!used) removeShape(file, edits, shape);
    }
}

export function byteBuffers(program, files) {
    const packet = files.find((f) => posix.basename(f.fileName) === 'Packet.ts');
    if (!packet) return [];
    const checker = program.getTypeChecker();
    const changes = new Map();
    const editsFor = (file) => {
        if (!changes.has(file)) changes.set(file, []);
        return changes.get(file);
    };
    const getters = packetBuffers(packet, editsFor(packet));
    if (!getters.has('getData')) return [];
    const huffman = files.find((f) => posix.basename(f.fileName) === 'Huffman.ts');
    const word = huffman && files.find((f) => f.text.includes('typeof Huffman') && f.text.includes('.getData()'));
    if (huffman) {
        const edits = editsFor(huffman);
        const keys = codec(huffman, edits, checker);
        const source = sourceTypes(files, checker);
        const key = source && wordBinding(source, editsFor(source.client), checker);
        if (word && key)
            for (const file of files)
                if (file !== source.client && file.text.includes('.' + key + '.ready('))
                    chatPackets(file, editsFor(file), checker, word, source.owner, key, packet);
        setup(huffman, edits, checker, source);
        if (source)
            walk(huffman, (n) => {
                if (
                    !ts.isCallExpression(n) ||
                    !ts.isPropertyAccessExpression(n.parent) ||
                    !ts.isCallExpression(n.parent.parent) ||
                    n.arguments.length !== 1
                )
                    return;
                const declaration = n.parent.parent.parent;
                if (
                    !ts.isVariableDeclaration(declaration) ||
                    declaration.initializer !== n.parent.parent ||
                    !ts.isPropertyAccessExpression(n.expression)
                )
                    return;
                const statement = declaration.parent.parent;
                if (!ts.isBlock(statement.parent)) return;
                const steps = statement.parent.statements;
                const before = steps[steps.indexOf(statement) - 1];
                if (
                    !before ||
                    !ts.isIfStatement(before) ||
                    !ts.isPrefixUnaryExpression(before.expression) ||
                    before.expression.operator !== K.ExclamationToken
                )
                    return;
                const ready = before.expression.operand;
                if (
                    !ts.isCallExpression(ready) ||
                    !ts.isPropertyAccessExpression(ready.expression) ||
                    ready.arguments[0]?.getText() !== n.arguments[0].getText()
                )
                    return;
                // Keep the original readiness probe. The JS5 provider can still
                // report an unavailable index when it is fetched.
                if (
                    ready.expression.expression.getText() === n.expression.expression.getText() &&
                    ts.isBlock(before.thenStatement) &&
                    before.thenStatement.statements.some(ts.isReturnStatement)
                ) {
                    let name = 'index';
                    while (checker.resolveName(name, n, ts.SymbolFlags.Value, false)) name += 'Local';
                    const at = statement.getStart();
                    edits.push([at, at, 'const ' + name + ' = ' + n.getText() + ';\nif (' + name + ' === null) return false;\n']);
                    replace(edits, n, name);
                }
            });
        if (word) wordCodec(word, editsFor(word), checker, packet, keys, source);
    }
    for (const file of files) {
        if (file === word || file === packet || ![...getters].some((key) => file.text.includes('.' + key + '()'))) continue;
        walk(file, (n) => {
            if (ts.isNewExpression(n) && n.arguments?.length === 1 && ts.isAsExpression(ts.skipParentheses(n.expression))) {
                const ctor = ts.skipOuterExpressions(n.expression);
                const input = n.arguments[0];
                if (
                    ts.isIdentifier(ctor) &&
                    ctor.text === 'Uint8Array' &&
                    ts.isCallExpression(input) &&
                    ts.isPropertyAccessExpression(input.expression) &&
                    input.expression.name.text === 'getData' &&
                    checker.getSymbolAtLocation(input.expression.name)?.declarations?.some((d) => d.getSourceFile() === packet)
                )
                    replace(editsFor(file), n.expression, ctor.text);
                return;
            }
            if (!ts.isNonNullExpression(n) && !ts.isAsExpression(n)) return;
            const call = n.expression;
            if (
                !ts.isCallExpression(call) ||
                call.arguments.length ||
                !ts.isPropertyAccessExpression(call.expression) ||
                !getters.has(call.expression.name.text)
            )
                return;
            const member = checker.getSymbolAtLocation(call.expression.name);
            if (!member?.declarations?.some((d) => d.getSourceFile() === packet)) return;
            if (
                ts.isAsExpression(n) &&
                !checker.isTypeAssignableTo(checker.getNonNullableType(checker.getTypeAtLocation(call)), checker.getTypeAtLocation(n))
            )
                return;
            editsFor(file).push([call.end, n.end, '']);
        });
    }
    return [...changes].map(([file, edits]) => ({ file, edits })).filter(({ edits }) => edits.length);
}
