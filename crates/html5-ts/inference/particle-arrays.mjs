import { basename, dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

const shape = (file, name) => file.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === name);
const member = (type, key) => type?.members.find((n) => n.name?.text === key);
const value = ts.skipOuterExpressions;
const assigned = (node) => ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
const field = (node, key) => ts.isPropertyAccessExpression(node) && node.name.text === key;

function change(edits, node, type) {
    if (node && node.getText() !== type) edits.push([node.getStart(), node.end, type]);
}

function particleFactory(checker, file) {
    let result;
    walk(file, (node) => {
        if (result || !assigned(node) || !ts.isCallExpression(node.right)) return;
        const lhs = value(node.left);
        if (!ts.isElementAccessExpression(lhs) || !field(lhs.expression, 'particleEmitter')) return;
        const callee = value(node.right.expression);
        const symbol = checker.getSymbolAtLocation(callee);
        if (!ts.isIdentifier(callee) || !(symbol?.flags & ts.SymbolFlags.Alias)) return;
        const factory = checker.getAliasedSymbol(symbol).valueDeclaration;
        const target = factory?.getSourceFile();
        const name = callee.text;
        const api = target && shape(target, name);
        const options = target && shape(target, factory.initializer?.parameters?.[0]?.type?.getText());
        if (member(api, 'serialize') && member(options, 'vertexA')) result = { target, api, options, name, symbol };
    });
    return result;
}

function typeFactory({ target, options, api }, packet) {
    const edits = [];
    const buffer = basename(packet.fileName, '.ts');
    const fields = member(api, 'serialize').type.type;
    const batch = fields.members.find((m) => m.type?.getText() === 'number | undefined')?.name.text;
    const input = options.members.find((m) => !member(fields, m.name.text));
    for (const option of options.members) {
        if (!option.questionToken) edits.push([option.name.end, option.name.end, '?']);
        if (option === input) change(edits, option.type, buffer);
        if (option.name.text === batch) change(edits, option.type, 'number');
    }
    const path = relative(dirname(target.fileName), packet.fileName).replaceAll('\\', '/').slice(0, -3);
    edits.push([0, 0, 'import type { ' + buffer + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n"]);
    const writer = shape(target, api.name.text + 'Source');
    if (writer)
        for (const m of writer.members) {
            const arg = m.type.parameters[0];
            const type = arg.type.getText().includes('undefined') ? 'number | undefined' : arg.type.getText();
            change(edits, m, m.name.text + '(' + arg.name.text + ': ' + type + '): void;');
        }
    edits.push([options.getStart(), options.getStart(), 'export ']);
    return { file: target, edits, batch, input: input.name.text, buffer, writer };
}

function typeModel(file, checker, factory, packet, { batch, input, buffer, writer }, files, worker, workerEdits) {
    const { name, symbol } = factory;
    const array = name + '[]';
    const optional = array + ' | undefined';
    const edits = [];
    const entry = shape(file, 'ModelRT7Entry');
    const api = shape(file, 'ModelRT7');
    const storage = member(api, 'particleEmitter');
    if (!entry || !storage) return [];
    edits.push([entry.pos, entry.end, '']);
    change(edits, storage.type, optional);
    const imported = symbol.declarations[0].parent.elements;
    edits.push([imported.end, imported.end, ', type ' + name + 'Options']);
    let getter, batchGetter, clone, reader;
    const vertices = new Set();
    const batchId = factory.api.members.find((m) => m.type?.type?.getText() === 'number | undefined')?.name.text;
    const vertexMethods = new Set(
        factory.api.members
            .filter((m) => m.type?.type && ts.isTypeLiteralNode(m.type.type) && m.type.type.members.length === 2)
            .map((m) => m.name.text)
    );
    const hasFactory = (call) => ts.isCallExpression(call) && checker.getSymbolAtLocation(value(call.expression)) === symbol;
    walk(file, (node) => {
        if (
            ts.isVariableDeclaration(node) &&
            node.initializer &&
            ts.isCallExpression(node.initializer) &&
            ts.isPropertyAccessExpression(node.initializer.expression) &&
            vertexMethods.has(node.initializer.expression.name.text)
        ) {
            vertices.add(node);
        }
        if (ts.isMethodDeclaration(node) && ['translate', 'transform'].includes(node.name.text)) {
            const argument = node.parameters.at(-1);
            if (argument.type?.kind === K.UnknownKeyword || argument.type?.getText().includes('undefined'))
                change(edits, argument.type, 'number[] | Float32Array');
        }
        if (
            ts.isElementAccessExpression(node) &&
            ts.isCallExpression(node.argumentExpression) &&
            field(node.argumentExpression.expression, batchId)
        ) {
            edits.push([node.argumentExpression.end, node.argumentExpression.end, '!']);
        }
        if (ts.isMethodDeclaration(node) && node.body?.statements.length === 1) {
            const stmt = node.body.statements[0];
            if (ts.isReturnStatement(stmt) && stmt.expression?.getText() === 'this.particleEmitter') getter = node.name.text;
        }
        if (!assigned(node)) return;
        if (field(node.left, batch) && ts.isCallExpression(node.right) && ts.isPropertyAccessExpression(node.right.expression)) {
            batchGetter = node.right.expression.name.text;
        }
        if (!hasFactory(node.right)) return;
        const ref = value(node.left);
        if (!ts.isElementAccessExpression(ref)) return;
        const arg = node.right.arguments[0];
        change(edits, node.left, ref.getText());
        change(edits, node.right.expression, name);
        if (arg.getText() === ref.getText()) edits.push([arg.end, arg.end, ' as ' + name + 'Options']);
        if (ts.isObjectLiteralExpression(arg)) {
            const param = arg.properties.find((p) => p.name?.text === input)?.initializer;
            if (param) reader = checker.getSymbolAtLocation(param)?.valueDeclaration?.type?.getText();
        }
        if (ts.isIdentifier(ref.expression)) {
            const fn = ts.findAncestor(node, ts.isArrowFunction);
            if (fn && assigned(fn.parent)) clone = fn.parent;
        }
    });
    if (!getter || !clone) return [];
    if (reader && reader !== buffer) {
        const old = shape(file, reader);
        if (old) edits.push([old.pos, old.end, '']);
    }
    if (!file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/' + buffer))) {
        const path = relative(dirname(file.fileName), packet.fileName).replaceAll('\\', '/').slice(0, -3);
        edits.push([0, 0, 'import type { ' + buffer + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n"]);
    }
    const helper = checker.getSymbolAtLocation(clone.left)?.valueDeclaration;
    change(edits, helper?.type, '(arg0: ' + array + ') => ' + array);
    change(edits, clone.right.parameters[0].type, array);
    const ids = new Set(entry.members.map((m) => m.name.text));
    const serialize = entry.members.find((m) => m.type?.parameters?.[0]?.type && ts.isTypeReferenceNode(m.type.parameters[0].type));
    const sink = serialize && shape(file, serialize.type.parameters[0].type.getText());
    if (sink && writer) {
        const geometry = files.find((f) => f.fileName.endsWith('/GeometryBatch.ts'));
        const stream = geometry?.statements.find(
            (s) =>
                ts.isInterfaceDeclaration(s) &&
                sink.members.every((m) => member(s, m.name.text)) &&
                s.members.some((m) => m.type?.getText().includes('ArrayBuffer | undefined'))
        );
        const known = new Set(sink.members.map((m) => m.name.text));
        for (const m of [...(stream?.members ?? []), ...writer.members]) {
            if (known.has(m.name.text)) continue;
            known.add(m.name.text);
            edits.push([sink.members.end, sink.members.end, '\n' + m.getFullText()]);
        }
        if (worker && stream) {
            const updated = new Set();
            walk(worker, (node) => {
                if (!ts.isCallExpression(node) || !field(node.expression, serialize.name.text) || node.arguments.length !== 1) return;
                const param = checker.getSymbolAtLocation(node.arguments[0])?.valueDeclaration;
                if (!param?.type || !ts.isParameter(param)) return;
                const type = ts.isTypeLiteralNode(param.type) ? param.type : shape(worker, param.type.getText());
                if (!type || updated.has(type) || !sink.members.every((m) => member(type, m.name.text))) return;
                updated.add(type);
                const fields = new Map([...writer.members, ...stream.members].map((m) => [m.name.text, m]));
                for (const [key, decl] of fields) {
                    if (!member(type, key)) workerEdits.push([type.members.end, type.members.end, '\n' + decl.getFullText() + '\n']);
                }
            });
        }
    }
    const insideEdits = (node) => edits.some(([start, end]) => node.getStart() >= start && node.end <= end);
    walk(file, (node) => {
        if (ts.isAsExpression(node) && vertices.has(checker.getSymbolAtLocation(node.expression)?.valueDeclaration)) {
            const wrapper = ts.isParenthesizedExpression(node.parent) ? node.parent : node;
            change(edits, wrapper, node.expression.getText());
        }
        if (
            ts.isCallExpression(node) &&
            value(node.expression).getText() === 'vec3.set' &&
            ts.isPropertyAccessExpression(node.arguments[0]) &&
            vertices.has(checker.getSymbolAtLocation(node.arguments[0].expression)?.valueDeclaration)
        ) {
            change(edits, node.expression, 'vec3.set');
        }
        if (ts.isTypeReferenceNode(node) && node.typeName.getText() === entry.name.text && !insideEdits(node)) change(edits, node, name);
        if (reader && ts.isTypeReferenceNode(node) && node.typeName.getText() === reader && !insideEdits(node)) change(edits, node, buffer);
        if (
            ts.isTypeLiteralNode(node) &&
            node.members.length === ids.size &&
            node.members.every((m) => ids.has(m.name?.text)) &&
            ts.isParameter(node.parent)
        )
            change(edits, node, name);
        if ((ts.isMethodSignature(node) || ts.isMethodDeclaration(node)) && node.name.text === getter) change(edits, node.type, optional);
        if (ts.isPropertySignature(node) && node.type && ts.isFunctionTypeNode(node.type)) {
            if (node.name.text === getter) change(edits, node.type.type, optional);
            if (node.name.text === batchGetter) change(edits, node.type.type, 'number | undefined');
        }
        if (ts.isVariableDeclaration(node) && node.initializer) {
            const call = value(node.initializer);
            if (ts.isCallExpression(call) && field(call.expression, getter)) {
                if (node.type) edits.push([node.name.end, node.type.end, '']);
                change(edits, node.initializer, call.getText());
            }
            if (ts.isNewExpression(call) && ts.findAncestor(node, ts.isArrowFunction) === clone.right)
                change(edits, call.typeArguments?.[0], name);
        }
        if (assigned(node) && field(value(node.left), 'particleEmitter')) {
            change(edits, node.left, value(node.left).getText());
            if (ts.isAsExpression(node.right)) change(edits, node.right.type, optional);
        }
    });
    return edits;
}

export function particleArrays(program, files) {
    const file = files.find((f) => f.fileName.endsWith('/ModelRT7.ts'));
    const worker = files.find((f) => f.fileName.endsWith('/BuildCombinedLocationWorker.ts'));
    const local = worker && shape(worker, 'BuildCombinedLocationWorkerSource');
    const packet =
        (!local && files.find((f) => f.fileName.endsWith('/AssetTransferBuffer.ts'))) ||
        files.find((f) => f.fileName.endsWith('/Packet.ts'));
    if (!file || !packet || !shape(file, 'ModelRT7Entry')) return [];
    const checker = program.getTypeChecker();
    const factory = particleFactory(checker, file);
    if (!factory) return [];
    const input = typeFactory(factory, packet);
    const workerEdits = [];
    const edits = typeModel(file, checker, factory, packet, input, files, worker, workerEdits);
    if (!edits.length) return [];
    const changes = [
        { file, edits },
        { file: input.file, edits: input.edits }
    ];
    if (local) {
        const path = relative(dirname(worker.fileName), packet.fileName).replaceAll('\\', '/').slice(0, -3);
        workerEdits.push([0, 0, "import type { Packet } from '" + path + "';\n"], [local.pos, local.end, '']);
        walk(worker, (n) => {
            if (ts.isTypeReferenceNode(n) && n.typeName.getText() === local.name.text) change(workerEdits, n, 'Packet');
        });
    }
    if (workerEdits.length) changes.push({ file: worker, edits: workerEdits });
    const vec = files.find((f) => f.fileName.endsWith('/vec3.ts'));
    if (vec)
        walk(vec, (m) => {
            if (
                !ts.isMethodDeclaration(m) ||
                m.name.text !== 'set' ||
                m.parameters.length !== 2 ||
                m.parameters.some((p) => p.type?.getText() !== 'unknown[]')
            )
                return;
            changes.push({
                file: vec,
                edits: [
                    [m.name.end, m.name.end, '<T extends unknown[] | Float32Array>'],
                    [m.parameters[0].type.getStart(), m.parameters[0].type.end, 'ArrayLike<unknown>'],
                    [m.parameters[1].type.getStart(), m.parameters[1].type.end, 'T'],
                    [m.type.getStart(), m.type.end, 'T']
                ]
            });
        });
    return changes;
}
