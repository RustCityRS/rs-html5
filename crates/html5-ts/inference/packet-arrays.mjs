import { posix } from 'node:path';
import { K, parameters, ts, walk } from './compiler.mjs';

const readers = new WeakMap();
const numbers = (type) => type && ts.isArrayTypeNode(type) && type.elementType.kind === K.NumberKeyword;

// The destination is used only for its length and indexed float writes.
// This also recognizes the reader in revisions without a public mapping.
function floatDestination(method, checker) {
    const [dest] = parameters(method);
    if (!numbers(dest?.type) || !ts.isIdentifier(dest.name)) return false;
    const symbol = checker.getSymbolAtLocation(dest.name);
    let writes = false;
    let safe = true;
    walk(method.body, (id) => {
        if (!ts.isIdentifier(id) || id.text !== dest.name.text || checker.getSymbolAtLocation(id) !== symbol) return;
        const access = id.parent;
        if (
            ts.isPropertyAccessExpression(access) &&
            access.expression === id &&
            access.name.text === 'length' &&
            !ts.isAssignmentTarget(access)
        )
            return;
        const assignment = access.parent;
        if (
            ts.isElementAccessExpression(access) &&
            access.expression === id &&
            ts.isBinaryExpression(assignment) &&
            assignment.left === access &&
            assignment.operatorToken.kind === K.EqualsToken &&
            ts.isCallExpression(assignment.right) &&
            ts.isPropertyAccessExpression(assignment.right.expression) &&
            assignment.right.expression.name.text === 'getFloat32'
        )
            writes = true;
        else safe = false;
    });
    return safe && writes;
}

// Earlier clients map only g1. Recognize the unsigned, big-endian two-byte
// read by its cursor movement and combination of the two preceding bytes.
function unsignedShort(method) {
    if (parameters(method).length || method.type?.kind !== K.NumberKeyword || method.body.statements.length !== 2) return false;
    const [step, result] = method.body.statements;
    if (!ts.isExpressionStatement(step) || !ts.isReturnStatement(result) || !result.expression) return false;
    const binary = (node, op) => ts.isBinaryExpression(node) && node.operatorToken.kind === op;
    const advance = step.expression;
    if (!binary(advance, K.PlusEqualsToken) || advance.left.getText() !== 'this.pos' || advance.right.getText() !== '2') return false;
    const sum = ts.skipParentheses(result.expression);
    if (!binary(sum, K.PlusToken)) return false;
    const high = ts.skipParentheses(sum.left);
    if (!binary(high, K.LessThanLessThanToken) || high.right.getText() !== '8') return false;
    const byte = (node, offset) =>
        ts.isElementAccessExpression(node) &&
        binary(node.argumentExpression, K.MinusToken) &&
        node.argumentExpression.left.getText() === 'this.pos' &&
        node.argumentExpression.right.getText() === offset;
    return byte(high.left, '2') && byte(sum.right, '1') && high.left.expression.getText() === sum.right.expression.getText();
}

function packetReaders(file, checker) {
    if (readers.has(file)) return readers.get(file);
    const result = { scalar: new Set(['g1', 'g2']), edits: [] };
    readers.set(file, result);
    for (const owner of file.statements) {
        if (!ts.isClassDeclaration(owner)) continue;
        for (const method of owner.members) {
            if (!ts.isMethodDeclaration(method) || !method.body || !ts.isIdentifier(method.name)) continue;
            const self = method.parameters[0];
            if (owner.name?.text !== 'Packet' && !(self?.name.getText() === 'this' && self.type?.getText() === 'Packet')) continue;
            const name = method.name.text;
            if (unsignedShort(method)) result.scalar.add(name);
            if (!floatDestination(method, checker)) continue;
            result.float = name;
            const api = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'Packet');
            for (const fn of [method, ...(api?.members ?? [])]) {
                if (!(ts.isMethodDeclaration(fn) || ts.isMethodSignature(fn)) || fn.name.getText() !== name) continue;
                const type = parameters(fn)[0]?.type;
                if (numbers(type)) result.edits.push([type.end, type.end, ' | Float32Array']);
            }
        }
    }
    return result;
}

function dependency(file, name, program) {
    for (const s of file.statements) {
        if (!ts.isImportDeclaration(s) || !s.moduleSpecifier.text.endsWith('/' + name)) continue;
        const bindings = s.importClause?.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings) || !bindings.elements.some((e) => e.name.text === name)) continue;
        return program?.getSourceFile(posix.join(posix.dirname(file.fileName), s.moduleSpecifier.text + '.ts'));
    }
}

function packetShape(type, reader) {
    if (!type || !ts.isTypeLiteralNode(type)) return false;
    let float = false;
    for (const member of type.members) {
        const fn = ts.isMethodSignature(member) ? member : member.type;
        if (!fn || !(ts.isMethodSignature(fn) || ts.isFunctionTypeNode(fn))) return false;
        const key = member.name?.getText();
        if (key === reader.float) {
            if (fn.parameters.length !== 1 || fn.parameters[0].type?.getText() !== 'Float32Array' || fn.type?.kind !== K.VoidKeyword)
                return false;
            float = true;
        } else if (!reader.scalar.has(key) || fn.parameters.length || ![K.NumberKeyword, K.UnknownKeyword].includes(fn.type?.kind))
            return false;
    }
    return float;
}

function contract(method, checker) {
    const literal = method.parent;
    const parent = literal.parent;
    const target =
        ts.isCallExpression(parent) && parent.expression.getText() === 'Object.assign' && parent.arguments[1] === literal
            ? checker.getTypeAtLocation(parent.arguments[0])
            : checker.getContextualType(literal);
    const slot = target?.getProperty(method.name.getText())?.valueDeclaration;
    if (slot && ts.isMethodSignature(slot)) return slot;
    if (slot?.type && ts.isFunctionTypeNode(slot.type)) return slot.type;
}

// With noResolve, follow the local matrix constructor back to its declared
// output parameter. Older clients have no mapped name for mat4.identity.
function matrixResult(value, checker, program) {
    if (!ts.isIdentifier(value)) return false;
    const variable = checker.getSymbolAtLocation(value)?.valueDeclaration;
    const call = variable?.initializer;
    if (!call || !(variable.parent.flags & ts.NodeFlags.Const) || !ts.isCallExpression(call) || call.arguments.length) return false;
    const access = call.expression;
    if (!ts.isPropertyAccessExpression(access) || !ts.isIdentifier(access.expression)) return false;
    const imported = checker.getSymbolAtLocation(access.expression)?.declarations?.[0];
    if (!imported || !ts.isImportSpecifier(imported)) return false;
    const path = imported.parent.parent.parent.moduleSpecifier.text;
    if (!path.endsWith('/mat4')) return false;
    const file = program?.getSourceFile(posix.join(posix.dirname(value.getSourceFile().fileName), path + '.ts'));
    const module = file && checker.getSymbolAtLocation(file);
    const mat = module && checker.getExportsOfModule(module).find((s) => s.name === (imported.propertyName ?? imported.name).text);
    const slot = mat && checker.getTypeOfSymbolAtLocation(mat, file).getProperty(access.name.text);
    const fn = slot && checker.getTypeOfSymbolAtLocation(slot, file).getCallSignatures()[0]?.declaration;
    if (!fn?.body || !ts.isBlock(fn.body) || fn.parameters.length !== 1) return false;
    const [dest] = fn.parameters;
    const last = fn.body.statements.at(-1);
    if (
        !dest.questionToken ||
        !dest.type ||
        !ts.isTypeReferenceNode(dest.type) ||
        !last ||
        !ts.isReturnStatement(last) ||
        last.expression?.getText() !== dest.name.getText()
    )
        return false;
    const type = checker.getSymbolAtLocation(dest.type.typeName)?.declarations?.[0]?.type;
    return type && ts.isUnionTypeNode(type) && type.types.every((t) => numbers(t) || t.getText() === 'Float32Array');
}

export function packetArrays(file, checker, program) {
    if (!file.text.includes('Packet')) return [];
    if (posix.basename(file.fileName) === 'Packet.ts') return packetReaders(file, checker).edits;
    if (!file.text.includes('Float32Array') && !file.text.includes('as number[]')) return [];
    const packet = dependency(file, 'Packet', program);
    const reader = packet ? packetReaders(packet, checker) : { float: 'gFloatArray', scalar: new Set(['g1', 'g2']) };
    if (!reader.float || !file.text.includes(reader.float)) return [];
    const edits = [];
    walk(file, (node) => {
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === reader.float) {
            const [dest] = node.arguments;
            const receiver = node.expression.expression;
            if (!dest || !ts.isAsExpression(dest) || !numbers(dest.type) || !ts.isIdentifier(receiver)) return;
            const param = checker.getSymbolAtLocation(receiver)?.valueDeclaration;
            if (param?.type?.getText() === 'Packet' && matrixResult(dest.expression, checker, program)) {
                edits.push([dest.expression.end, dest.end, '']);
            }
            return;
        }
        if (!ts.isMethodDeclaration(node) || !ts.isObjectLiteralExpression(node.parent)) return;
        for (const [index, param] of parameters(node).entries()) {
            if (!packetShape(param.type, reader)) continue;
            const fn = contract(node, checker);
            if (fn && parameters(fn)[index]?.type?.getText() === 'Packet') edits.push([param.type.getStart(), param.type.end, 'Packet']);
        }
    });
    return edits;
}
