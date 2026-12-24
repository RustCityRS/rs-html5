import { dirname, relative } from 'node:path';
import { ts, K, walk, applyEdits } from './compiler.mjs';

const mapped = (n) =>
    (ts.getLeadingCommentRanges(n.getSourceFile().text, n.pos) ?? [])
        .map((r) => n.getSourceFile().text.slice(r.pos, r.end))
        .filter((t) => /^\/\/ \d+ obf:/.test(t))
        .join('\n');
const decl = (c, n) => c.getSymbolAtLocation(n)?.valueDeclaration;
const edit = (node, text) => [node.getStart(), node.end, text];
const exported = (s) => s.modifiers?.some((m) => m.kind === K.ExportKeyword);
const variable = (s) =>
    ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
const equivalent = (a, b) => a.replace(/\s+/g, '') === b.replace(/\s+/g, '');

// Some browser modules install their methods on self/window, and export
// only an unused undefined placeholder. The ordered bundle still registers
// each method at the same statement. Keep the host's global keys intact.
function moduleInfo(c, file) {
    const aliases = file.statements.filter(
        (s) =>
            ts.isTypeAliasDeclaration(s) &&
            exported(s) &&
            ts.isTypeLiteralNode(s.type) &&
            s.type.members.length > 0 &&
            s.type.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type) && ts.isIdentifier(m.name))
    );
    const [alias, other] = aliases;
    if (!alias || other) return;
    const [stub, extra] = file.statements.filter((s) => exported(s) && ts.isVariableStatement(s));
    const output = stub && variable(stub);
    if (extra || !output || output.initializer?.getText() !== 'undefined' || !ts.isIdentifier(output.name) || !mapped(stub)) return;
    const [global, conflict] = file.statements
        .map(variable)
        .filter(
            (d) =>
                d?.type &&
                ts.isIntersectionTypeNode(d.type) &&
                d.type.types.some((t) => ts.isTypeQueryNode(t) && t.exprName.getText() === 'self')
        );
    if (!global || conflict || !ts.isIdentifier(global.name)) return;
    const members = global.type.types.find(ts.isTypeLiteralNode)?.members;
    if (!members) return;
    const actions = new Map();
    const sources = new Set();
    let invalid = false;
    walk(file, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
        if (ts.isIdentifier(n.left) && decl(c, n.left) === global) sources.add(n.right.getText());
        if (!ts.isPropertyAccessExpression(n.left) || decl(c, n.left.expression) !== global) return;
        const key = n.left.name.text;
        const slot = members.find((m) => m.name?.text === key);
        if (!slot?.type || !ts.isFunctionTypeNode(slot.type)) return;
        const fn = n.right;
        if (
            actions.has(key) ||
            !ts.isArrowFunction(fn) ||
            !ts.isBlock(fn.body) ||
            !ts.isExpressionStatement(n.parent) ||
            n.parent.parent !== file ||
            fn.modifiers ||
            fn.parameters.some((p) => !ts.isIdentifier(p.name) || p.initializer || p.questionToken) ||
            !mapped(n.parent)
        ) {
            invalid = true;
            return;
        }
        walk(fn.body, (m) => {
            if (m.kind === K.ThisKeyword || m.kind === K.SuperKeyword || (ts.isIdentifier(m) && m.text === 'arguments')) invalid = true;
        });
        const contract = alias.type.members.find((m) => m.name.text === key)?.type;
        actions.set(key, { key, slot, contract, fn, marker: mapped(n.parent), special: new Map() });
    });
    if (
        invalid ||
        !sources.size ||
        [...sources].some((s) => s !== 'self' && s !== 'window') ||
        !alias.type.members.every((m) => actions.has(m.name.text))
    )
        return;
    return { alias, output, global, actions, stub, file, name: output.name.text };
}

// The same platform extension can occur on dozens of callers. Keep one
// signature per requested browser key and one overload for standard keys.
function extension(c, cast, call, action) {
    const key = call.arguments[1];
    if (!key || !ts.isStringLiteral(key) || call.arguments.length !== 2) return false;
    const types = cast.type.types.find(ts.isTypeLiteralNode);
    const signatures = types?.members.filter((m) => ts.isMethodSignature(m) && m.name.text === action.key);
    const generic = signatures?.find((s) => s.typeParameters?.length === 2 && s.type && ts.isIndexedAccessTypeNode(s.type));
    if (!generic) return false;
    if (action.generic && !equivalent(action.generic, generic.getText())) return false;
    action.generic = generic.getText();
    for (const s of signatures) {
        const constraint = s.typeParameters?.[0]?.constraint;
        if (
            !constraint ||
            !ts.isTypeOperatorNode(constraint) ||
            constraint.operator !== K.KeyOfKeyword ||
            !ts.isTypeLiteralNode(constraint.type)
        )
            continue;
        const field = constraint.type.members.find((x) => x.name?.text === key.text);
        if (!field?.type) continue;
        const text = field.type.getText().replace(/\/\/ \d+ mapped synthetic member\s*\n/g, '');
        const previous = action.special.get(key.text);
        if (previous && !equivalent(previous, text)) return false;
        action.special.set(key.text, text);
    }
    return true;
}

function renderMethod({ contract, slot, fn, marker, key, special, generic }) {
    const prefix = marker + '\nstatic ' + key;
    if (!contract) {
        if (!generic || fn.parameters.length !== 2 || !slot.type.typeParameters?.length || slot.type.parameters.length !== 2) return;
        const [target, id] = fn.parameters;
        const overloads = [...special].map(
            ([key, type]) => prefix + '(target: object, key: ' + JSON.stringify(key) + '): (' + type + ') | undefined;'
        );
        overloads.push(marker + '\nstatic ' + generic);
        overloads.push(
            prefix + '(' + target.name.text + ': Record<string, unknown>, ' + id.name.text + ': string): unknown ' + fn.body.getText()
        );
        return overloads.join('\n');
    }
    if (contract.parameters.length !== fn.parameters.length) return;
    const body = fn.body.getText();
    const params = fn.parameters.map((p, i) => {
        const declared = contract.parameters[i],
            type = declared.dotDotDotToken ? declared.type : (p.type ?? slot.type.parameters[i]?.type);
        if (!type) return;
        return (p.dotDotDotToken ? '...' : '') + p.name.text + ': ' + type.getText();
    });
    if (params.includes(undefined)) return;
    const genericParams = fn.typeParameters ? '<' + fn.typeParameters.map((t) => t.getText()).join(', ') + '>' : '';
    return prefix + genericParams + '(' + params.join(', ') + '): ' + contract.type.getText() + ' ' + body;
}
function convert(sources, inspect, base, info) {
    const { file, alias, stub, actions, name } = info;
    const c = base.program.getTypeChecker(),
        edits = new Map(),
        paths = [...sources.keys()];
    let invalid = false;
    const add = (unit, e) => {
        if (!edits.has(unit)) edits.set(unit, []);
        edits.get(unit).push(e);
    };
    const values = new Set();
    for (const unit of base.files) {
        if (unit === file) continue;
        // Only a type-only import can refer to the old module placeholder.
        // A value import could observe undefined, including dynamic imports.

        let used = false,
            rel;
        for (const stmt of unit.statements) {
            if (
                !ts.isImportDeclaration(stmt) ||
                !ts.isStringLiteral(stmt.moduleSpecifier) ||
                c.getSymbolAtLocation(stmt.moduleSpecifier)?.declarations?.[0] !== file
            )
                continue;
            const imports = stmt.importClause?.namedBindings;
            if (
                !imports ||
                !ts.isNamedImports(imports) ||
                imports.elements.length !== 1 ||
                imports.elements[0].name.text !== alias.name.text ||
                stmt.importClause.name
            )
                return base;
            rel = stmt.moduleSpecifier.text;
            add(unit, edit(stmt, ''));
        }
        if (
            !unit.text.includes('globalThis') &&
            !unit.text.includes('window') &&
            !unit.text.includes('self') &&
            !unit.text.includes('import(')
        )
            continue;
        walk(unit, (n) => {
            if (
                ts.isStringLiteral(n) &&
                ts.isCallExpression(n.parent) &&
                n.parent.expression.kind === K.ImportKeyword &&
                c.getSymbolAtLocation(n)?.declarations?.[0] === file
            )
                invalid = true;
            if (!ts.isPropertyAccessExpression(n) || !actions.has(n.name.text)) return;
            if (ts.isAssignmentTarget(n) && ['globalThis', 'self', 'window'].includes(ts.skipOuterExpressions(n.expression).getText())) {
                invalid = true;
                return;
            }
            const cast = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(cast) || cast.expression.getText() !== 'globalThis' || !ts.isIntersectionTypeNode(cast.type)) return;
            if (ts.isAssignmentTarget(n) || c.resolveName(name, n, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true)) {
                invalid = true;
                return;
            }
            const action = actions.get(n.name.text);
            if (!action.contract) {
                if (!ts.isCallExpression(n.parent) || n.parent.expression !== n || !extension(c, cast, n.parent, action)) {
                    invalid = true;
                    return;
                }
            } else if (!cast.type.types.some((t) => ts.isTypeReferenceNode(t) && t.typeName.getText() === alias.name.text)) return;
            used = true;
            values.add(action);
            add(unit, edit(n.expression, name));
        });
        if (!used) continue;
        if (!rel) {
            rel = relative(dirname(unit.fileName), file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
            if (!rel.startsWith('.')) rel = './' + rel;
        }
        const pos = unit.statements.find((s) => !ts.isPrologueDirective(s))?.pos ?? 0;
        add(unit, [pos, pos, 'import { ' + name + " } from '" + rel + "';\n"]);
    }
    if (invalid || !values.size) return base;
    const methods = [];
    for (const action of actions.values()) {
        if (!action.contract && !values.has(action)) continue;
        const method = renderMethod(action);
        if (!method) return base;
        methods.push(method);
        add(file, edit(action.fn, name + '.' + action.key));
        add(file, edit(action.slot.type, 'typeof ' + name + '.' + action.key));
    }
    const start = (n) => ts.getLeadingCommentRanges(file.text, n.pos)?.[0]?.pos ?? n.getStart();
    add(file, [
        start(alias),
        alias.end,
        mapped(stub) + '\nexport class ' + name + ' {\nprivate constructor() {}\n\n' + methods.join('\n\n') + '\n}'
    ]);
    add(file, [start(stub), stub.end, '']);
    for (const [unit, changes] of edits) {
        changes.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        if (changes.some(([a], i) => i > 0 && a < changes[i - 1][1])) return base;
    }
    for (const [unit, changes] of edits) sources.set(paths[base.files.indexOf(unit)], applyEdits(unit.text, changes));
    const result = inspect();
    if (!result.diagnostics.length) return result;
    for (const unit of edits.keys()) sources.set(paths[base.files.indexOf(unit)], unit.text);
    return base;
}

export function runtimeModules(sources, inspect, base) {
    const c = base.program.getTypeChecker();
    const matches = base.files
        .filter((f) => !f.fileName.includes('/host/') && f.text.includes('typeof self'))
        .map((f) => moduleInfo(c, f))
        .filter(Boolean);
    return matches.length === 1 ? convert(sources, inspect, base, matches[0]) : base;
}
