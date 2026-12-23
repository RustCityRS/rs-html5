import { basename, dirname, relative } from 'node:path';
import { locals, parameters, ts, walk } from './compiler.mjs';

const source = 'PlayerGroupDecodeSource';
const shape = (file, name) => file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
const types = (file, name) => file.statements.find((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/' + name));
const factory = (file) => locals(file).get(basename(file.fileName, '.ts'))?.initializer;

function replace(edits, node, text) {
    if (node && node.getText() !== text) edits.push([node.getStart(), node.end, text]);
}

function useType(file, edits, target, name = basename(target.fileName, '.ts')) {
    const path = relative(dirname(file.fileName), target.fileName).replaceAll('\\', '/').slice(0, -3);
    const clause = types(file, basename(target.fileName, '.ts'))?.importClause;
    if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
        const names = clause.namedBindings.elements;
        if (!names.some((n) => n.name.text === name)) edits.push([names.end, names.end, (clause.isTypeOnly ? ', ' : ', type ') + name]);
    } else {
        edits.push([0, 0, 'import type { ' + name + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n"]);
    }
}

// Follow the packet and source passed through decode rather than relying on
// a name for the member factory, which is still unidentified in early clients.
function memberCalls(file, edits, checker, member) {
    walk(file, (node) => {
        if (!ts.isCallExpression(node) || node.arguments.length !== 2) return;
        const callee = ts.skipOuterExpressions(node.expression);
        if (!ts.isIdentifier(callee)) return;
        const symbol = checker.getSymbolAtLocation(callee);
        if (!(symbol?.flags & ts.SymbolFlags.Alias)) return;
        const target = checker.getAliasedSymbol(symbol).valueDeclaration?.getSourceFile();
        const decoder = ts.findAncestor(node, ts.isMethodDeclaration);
        if (!target || decoder?.name.getText() !== 'decode' || (member && target !== member)) return;
        const params = parameters(decoder);
        if (!node.arguments.every((arg, i) => checker.getSymbolAtLocation(arg)?.valueDeclaration === params[i])) return;
        member = target;
        replace(edits, node.expression, callee.text);
    });
    return member;
}

function requiredInputs(decoder, edits) {
    if (!decoder || !ts.isArrowFunction(decoder) || !ts.isBlock(decoder.body) || decoder.parameters.length !== 2) return;
    const guard = decoder.body.statements.at(-2);
    if (!guard || !ts.isIfStatement(guard) || !guard.elseStatement || !ts.isBlock(guard.elseStatement)) return;
    if (!guard.elseStatement.statements.some(ts.isThrowStatement)) return;
    if (guard.expression.getText() !== decoder.parameters.map((p) => p.name.getText() + ' !== undefined').join(' && ')) return;
    for (const param of decoder.parameters) replace(edits, param.questionToken, '');
}

function decodeMember(file, group, provider, defaults, playerKey) {
    const edits = [[provider.pos, provider.end, '']];
    requiredInputs(factory(file), edits);
    const old = types(file, defaults);
    if (old?.importClause?.isTypeOnly) edits.push([old.getStart(), old.end, '']);
    useType(file, edits, group, source);
    walk(file, (node) => {
        if (ts.isParameter(node) && node.type?.getText() === provider.name.text) replace(edits, node.type, source);
        if (!ts.isVariableDeclaration(node) || !node.initializer || !ts.isCallExpression(node.initializer)) return;
        const read = node.initializer.expression;
        if (!ts.isPropertyAccessExpression(read) || !ts.isCallExpression(read.expression)) return;
        const getter = read.expression.expression;
        if (!ts.isPropertyAccessExpression(getter) || getter.name.text !== playerKey) return;
        // Member decoding immediately reads .id even when the var type is
        // missing. Preserve that failure instead of silently skipping a var.
        const statement = node.parent.parent;
        const block = statement.parent;
        if (!ts.isBlock(block) || !ts.isIdentifier(node.name)) return;
        const next = block.statements[block.statements.indexOf(statement) + 1];
        if (!next || !ts.isExpressionStatement(next) || !ts.isCallExpression(next.expression)) return;
        if (
            !next.expression.arguments.some(
                (arg) => ts.isPropertyAccessExpression(arg) && arg.expression.getText() === node.name.text && arg.name.text === 'id'
            )
        )
            return;
        const end = statement.end;
        edits.push([
            end,
            end,
            '\nif (' + node.name.getText() + ' === null) throw new TypeError("Cannot read properties of null (reading \'id\')");'
        ]);
    });
    return { file, edits };
}

function decodeDelta(file, group, member, checker) {
    const edits = [];
    useType(file, edits, group, source);
    memberCalls(file, edits, checker, member);
    const old = types(file, 'ConfigProvider');
    if (old?.importClause?.isTypeOnly) edits.push([old.getStart(), old.end, '']);
    const obsolete = new Set();
    const decoder = factory(file);
    requiredInputs(decoder, edits);
    const helpers = new Set();
    walk(file, (node) => {
        if ((ts.isMethodSignature(node) || ts.isMethodDeclaration(node)) && node.name.getText() === 'decode') {
            const [packet, provider] = parameters(node);
            for (const param of [packet, provider]) {
                const local = param?.type && shape(file, param.type.getText());
                if (local) obsolete.add(local);
            }
            replace(edits, packet?.type, 'Packet');
            replace(edits, provider?.type, source);
        }
        if (ts.isArrowFunction(node) && node.parameters.length === 2 && node.parameters[0].type?.getText() === 'Packet') {
            replace(edits, node.parameters[1].type, source);
            if (node !== decoder && ts.isVariableDeclaration(node.parent)) helpers.add(node.parent);
        }
        if (!ts.isCallExpression(node) || node.arguments.length !== 2) return;
        const callee = ts.skipOuterExpressions(node.expression);
        if (ts.isPropertyAccessExpression(callee) && callee.name.text === 'decode') {
            replace(edits, node.expression, callee.getText());
            for (const arg of node.arguments) replace(edits, arg, ts.skipOuterExpressions(arg).getText());
        } else if (ts.isIdentifier(callee) && helpers.has(checker.getSymbolAtLocation(callee)?.valueDeclaration)) {
            replace(edits, node.expression, callee.text);
        }
    });
    for (const local of obsolete) edits.push([local.pos, local.end, '']);
    return { file, edits };
}

// The manager builds a single object shared by the full and delta decoders.
// Its forwarding methods identify the getters even in unmapped revisions.
export function groupSource(program, files) {
    const byName = (name) => files.find((f) => basename(f.fileName, '.ts') === name);
    const group = byName('PlayerGroup');
    const delta = byName('PlayerGroupDelta');
    const manager = byName('PlayerGroupManager');
    const vars = byName('VarTypeList');
    if (!group || !delta || !manager || !vars || shape(group, source)) return [];
    const checker = program.getTypeChecker();
    const edits = [];
    const member = memberCalls(group, edits, checker);
    if (!member) return [];
    const decoder = shape(group, 'PlayerGroup')?.members.find((m) => m.name.text === 'decode')?.type;
    const provider = shape(member, factory(member)?.parameters?.[1]?.type?.getText());
    const skill = provider?.members.find((m) => m.type?.type && ts.isTypeReferenceNode(m.type.type));
    const groupKey = decoder?.parameters?.[1]?.type?.members?.[0]?.name.text;
    if (!skill || !groupKey) return [];
    const defaults = byName(skill.type.type.getText());
    const shared = manager.statements.find(
        (s) =>
            ts.isInterfaceDeclaration(s) &&
            s.members.some((m) => m.name.text === groupKey) &&
            s.members.some((m) => m.name.text === skill.name.text)
    );
    if (!defaults || shared?.members.length !== 3 || shared.members.some((m) => !m.type || !ts.isFunctionTypeNode(m.type))) return [];
    const playerKey = shared.members.find((m) => m.name.text !== groupKey && m.name.text !== skill.name.text).name.text;
    const extra = factory(delta)?.parameters?.[1]?.type?.members?.find((m) => m.name.text !== groupKey);
    const bits = byName('VarBitTypeList');
    if (extra && !bits) return [];
    const results = new Map(
        shared.members.map((m) => [m.name.text, m.name.text === skill.name.text ? skill.type.type.getText() : 'VarTypeList'])
    );
    const wiring = [[shared.pos, shared.end, '']];
    useType(manager, wiring, group, source);
    for (const target of [defaults, vars]) {
        useType(group, edits, target);
        useType(manager, wiring, target);
    }
    const declarations = shared.members.map((m) => manager.text.slice(m.pos, m.type.type.getStart()) + results.get(m.name.text) + ';');
    if (extra) {
        // Some delta handlers also access the bit list, but the manager
        // does not install this getter on the source object.
        useType(group, edits, bits);
        declarations.push('\n' + extra.name.text + '?: () => VarBitTypeList;');
    }
    const at = group.statements.find((s) => !ts.isImportDeclaration(s)).pos;
    edits.push([at, at, '\n\nexport interface ' + source + ' {' + declarations.join('') + '\n}\n']);
    replace(edits, decoder.parameters[1].type, source);
    walk(manager, (node) => {
        if (ts.isTypeReferenceNode(node) && node.typeName.getText() === shared.name.text) replace(wiring, node, source);
        if (
            ts.isPropertySignature(node) &&
            ts.isTypeLiteralNode(node.parent) &&
            results.has(node.name.text) &&
            node.type &&
            ts.isFunctionTypeNode(node.type) &&
            !node.type.parameters.length
        ) {
            replace(wiring, node.type.type, results.get(node.name.text));
        }
    });
    return [
        { file: group, edits },
        { file: manager, edits: wiring },
        decodeMember(member, group, provider, skill.type.type.getText(), playerKey),
        decodeDelta(delta, group, member, checker)
    ];
}
