import { posix } from 'node:path';
import { ts, K, walk } from './compiler.mjs';

const property = (type, name) => type.members?.find((m) => m.name?.text === name);
const signature = (m) => (m?.type && ts.isFunctionTypeNode(m.type) ? m.type : undefined);
const outer = (cast) => (ts.isParenthesizedExpression(cast.parent) ? cast.parent : cast);
const member = (checker, name) => checker.getSymbolAtLocation(name)?.declarations?.find(ts.isPropertySignature);

// The registration object provides the contextual type of the handler.
// Resolve the packet by its reader signatures, including unmapped revisions.
function ignoreHandler(file, packet, checker, replace) {
    for (const statement of file.statements) {
        const expr = ts.isExpressionStatement(statement) && statement.expression;
        if (
            !expr ||
            !ts.isBinaryExpression(expr) ||
            !ts.isPropertyAccessExpression(expr.left) ||
            !ts.isArrowFunction(expr.right) ||
            expr.right.parameters.length !== 2
        )
            continue;
        const target = ts.skipParentheses(expr.left.expression);
        if (!ts.isAsExpression(target) || !ts.isIntersectionTypeNode(target.type)) continue;
        const handler = target.type.types.map((type) => signature(property(type, expr.left.name.text))).find(Boolean);
        if (handler?.parameters.length !== 2) continue;
        const input = handler.parameters[0].type;
        if (
            !input ||
            !ts.isTypeLiteralNode(input) ||
            !property(input, 'getPos') ||
            !property(input, 'g1') ||
            !input.members.every((p) => property(packet, p.name?.text)) ||
            !input.members.some((p) => property(packet, p.name.text).type?.kind === K.StringKeyword)
        )
            continue;
        const [reader, limit] = expr.right.parameters;
        const source = checker.getSymbolAtLocation(reader.name);
        const length = checker.getSymbolAtLocation(limit.name);
        let comparison = false;
        walk(expr.right.body, (node) => {
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.LessThanToken) return;
            const call = ts.skipOuterExpressions(node.left);
            if (
                ts.isCallExpression(call) &&
                ts.isPropertyAccessExpression(call.expression) &&
                call.expression.name.text === 'getPos' &&
                checker.getSymbolAtLocation(call.expression.expression) === source &&
                checker.getSymbolAtLocation(ts.skipOuterExpressions(node.right)) === length
            )
                comparison = true;
        });
        if (!comparison) continue;
        replace(input, 'Packet');
        for (const p of [limit, handler.parameters[1]]) if (p.type?.kind === K.UnknownKeyword) replace(p.type, 'number');
        walk(expr.right.body, (node) => {
            if (!ts.isAsExpression(node) || node.type.kind !== K.NumberKeyword) return;
            const value = node.expression;
            const access = ts.isCallExpression(value) ? value.expression : value;
            if (checker.getSymbolAtLocation(value) !== length) {
                if (!ts.isPropertyAccessExpression(access)) return;
                if (checker.getSymbolAtLocation(access.expression) === source) {
                    if (access.name.text !== 'getPos') return;
                } else {
                    // List size and capacity are also compared numerically.
                    const p = member(checker, access.name);
                    if (p?.getSourceFile() !== file || !ts.isTypeLiteralNode(p.parent)) return;
                    const type = ts.isCallExpression(value) ? signature(p)?.type : p.type;
                    if (type?.kind !== K.UnknownKeyword) return;
                    replace(type, 'number');
                }
            }
            replace(outer(node), value.getText());
        });
        // The initialization method and its public signature describe the
        // same options. Keep the named declaration as the single definition.
        const options = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text.endsWith('Options'));
        if (options)
            for (const s of file.statements) {
                if (!ts.isInterfaceDeclaration(s) || !s.name.text.endsWith('Api')) continue;
                for (const m of s.members) {
                    const type = signature(m)?.parameters[0]?.type;
                    if (
                        type &&
                        ts.isTypeLiteralNode(type) &&
                        type.members.length === options.members.length &&
                        type.members.every((p) => property(options, p.name?.text))
                    )
                        replace(type, options.name.text);
                }
            }
        return true;
    }
    return false;
}

function textureSource(type) {
    const result = signature(property(type, 'getFile'))?.type;
    if (!result || !ts.isUnionTypeNode(result) || result.types.length !== 2) return false;
    const names = result.types.map((t) => signature(property(t, 'getData'))?.type?.getText());
    return names.includes('unknown') && names.includes('ArrayBuffer');
}

function textureResult(file, checker, replace) {
    const outputs = [];
    walk(file, (node) => {
        if (!ts.isTypeLiteralNode(node) || node.members.length !== 4 || !ts.isUnionTypeNode(node.parent)) return;
        if (!property(node, 'width') || !property(node, 'height') || !node.members.some((m) => m.type?.kind === K.BooleanKeyword)) return;
        const bytes = node.members.find((m) => m.type?.kind === K.UnknownKeyword);
        if (bytes) outputs.push(bytes);
    });
    for (const bytes of outputs) {
        const result = bytes.parent;
        const owner = result.parent.parent;
        if (
            ts.isAsExpression(owner) &&
            ts.isElementAccessExpression(owner.expression) &&
            result.parent.types.some((t) => property(t, bytes.name.text)?.type?.getText() === 'ArrayBuffer')
        ) {
            replace(outer(owner), owner.expression.getText());
            continue;
        }
        // Some revisions store the method in a private variable after
        // installing it. Type that binding once and reuse it at registration.
        const method = ts.isFunctionTypeNode(owner) && ts.isPropertySignature(owner.parent) && owner.parent.name.text;
        const alias =
            method &&
            file.statements.find((s) => {
                const expr = ts.isExpressionStatement(s) && s.expression;
                return (
                    expr &&
                    ts.isBinaryExpression(expr) &&
                    ts.isIdentifier(expr.left) &&
                    ts.isPropertyAccessExpression(expr.right) &&
                    expr.right.name.text === method
                );
            })?.expression;
        const symbol = alias && checker.getSymbolAtLocation(alias.left);
        const slot = symbol?.valueDeclaration;
        const binding = alias && ts.skipParentheses(alias.right.expression);
        if (!slot || slot.type?.kind !== K.UnknownKeyword || !ts.isAsExpression(binding) || !ts.isIntersectionTypeNode(binding.type)) {
            replace(bytes.type, 'ArrayBuffer');
            continue;
        }
        const read = binding.type.types.map((t) => property(t, method)).find(Boolean);
        if (read?.type?.kind !== K.UnknownKeyword) continue;
        const text = file.text.slice(owner.getStart(), bytes.type.getStart()) + 'ArrayBuffer' + file.text.slice(bytes.type.end, owner.end);
        replace(slot.type, text);
        replace(owner, 'typeof ' + slot.name.text);
        replace(read.type, 'typeof ' + slot.name.text);
        walk(file, (cast) => {
            if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression)) return;
            const value = checker.getSymbolAtLocation(cast.expression);
            if (value === symbol && ts.isFunctionTypeNode(cast.type)) {
                replace(outer(cast), cast.expression.text);
                return;
            }
            const call = value?.valueDeclaration?.initializer;
            const access = outer(cast).parent;
            if (
                call &&
                ts.isCallExpression(call) &&
                checker.getSymbolAtLocation(ts.skipOuterExpressions(call.expression)) === symbol &&
                ts.isPropertyAccessExpression(access) &&
                property(result, access.name.text)
            )
                replace(outer(cast), cast.expression.text);
        });
    }
}

function texture(file, checker, replace) {
    const provider = file.statements.find((s) => ts.isInterfaceDeclaration(s) && textureSource(s));
    if (!provider) return false;
    const get = property(provider, 'getFile');
    const ready = provider.members.find((m) => m !== get && signature(m)?.parameters.length === 4);
    const index = provider.members.find((m) => signature(m)?.parameters.length === 1);
    if (!ready || !index) return false;
    const fetch = (id) => {
        if (!ts.isIdentifier(id)) return;
        const call = checker.getSymbolAtLocation(id)?.valueDeclaration?.initializer;
        if (!call || !ts.isCallExpression(call)) return;
        const fn = ts.skipOuterExpressions(call.expression);
        return ts.isPropertyAccessExpression(fn) && member(checker, fn.name) === get;
    };
    function buffer(value) {
        if (ts.isIdentifier(value)) value = checker.getSymbolAtLocation(value)?.valueDeclaration?.initializer;
        if (!value || !ts.isCallExpression(value) || !ts.isPropertyAccessExpression(value.expression)) return false;
        return value.expression.name.text === 'getData' && fetch(value.expression.expression);
    }
    const arrays = [];
    walk(file, (node) => {
        if (ts.isAsExpression(node) && node.type.getText() === 'Iterable<number>' && buffer(node.expression)) arrays.push(node);
    });
    if (!arrays.length) return false;
    for (const cast of arrays) replace(cast, cast.expression.getText());
    // The texture reader checks file readiness before accessing either buffer.
    replace(signature(get).type, 'Packet');
    replace(signature(ready).type, 'boolean | undefined');
    replace(signature(index).type, 'boolean');
    const archive = signature(index).parameters[0].type;
    if (archive?.kind === K.UndefinedKeyword) replace(archive, 'unknown');
    walk(file, (node) => {
        if (
            ts.isPropertySignature(node) &&
            node.name.text === 'js5ResourceProvider' &&
            node.type &&
            ts.isTypeLiteralNode(node.type) &&
            textureSource(node.type) &&
            node.type.members.every((m) => property(provider, m.name.text))
        )
            replace(node.type, provider.name.text);
        if (!ts.isAsExpression(node)) return;
        const value = node.expression;
        if (
            ts.isCallExpression(value) &&
            ts.isPropertyAccessExpression(value.expression) &&
            member(checker, value.expression.name) === ready &&
            node.type.getText() === 'boolean | undefined'
        )
            replace(node, value.getText());
        if (ts.isPropertyAccessExpression(value) && member(checker, value.name) === index) replace(outer(node), value.getText());
    });
    textureResult(file, checker, replace);
    return true;
}

export function packetConsumers(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    const byPath = new Map(files.map((f) => [f.fileName, f]));
    for (const file of files) {
        const textures = file.fileName.endsWith('/TextureManager.ts');
        if (!textures && (!file.text.includes('.getPos()') || !file.text.includes('getPos:') || !file.text.includes('temp:'))) continue;
        const root = file.fileName.lastIndexOf('/jagex7/');
        if (root < 0) continue;
        const path = file.fileName.slice(0, root) + '/jagex7/bytepacking/Packet';
        const packet = byPath.get(path + '.ts')?.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'Packet');
        if (!packet) continue;
        const changes = new Map();
        const replace = (node, text) => {
            if (node.getText() !== text) changes.set(node.getStart(), [node.getStart(), node.end, text]);
        };
        const changed = textures ? texture(file, checker, replace) : ignoreHandler(file, packet, checker, replace);
        if (!changed) continue;
        const edits = [...changes.values()];
        if (
            !file.statements.some(
                (s) => ts.isImportDeclaration(s) && s.importClause?.namedBindings?.elements?.some((n) => n.name.text === 'Packet')
            )
        ) {
            const specifier = posix.relative(posix.dirname(file.fileName), path);
            edits.push([0, 0, "import type { Packet } from '" + specifier + "';\n"]);
        }
        groups.push({ file, edits });
    }
    return groups;
}
