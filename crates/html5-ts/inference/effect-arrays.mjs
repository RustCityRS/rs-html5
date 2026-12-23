import { basename } from 'node:path';
import { ts, K, walk } from './compiler.mjs';

const value = ts.skipOuterExpressions;
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const shape = (file, name) => file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
const replace = (edits, node, text) => {
    if (node.getText() !== text) edits.push([node.getStart(), node.end, text]);
};

function declaration(checker, node) {
    let symbol = checker.getSymbolAtLocation(value(node));
    if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol?.valueDeclaration;
}

// The effects are built by extending one shared object. Follow the returned
// binding to its guarded initialization, including factories whose names
// have not yet been mapped. A missing or ambiguous initializer is unsafe.
function implementation(checker, factory, base) {
    const fn = factory?.initializer && value(factory.initializer);
    if (!fn || !ts.isArrowFunction(fn) || !ts.isBlock(fn.body)) return;
    const result = fn.body.statements.at(-1);
    if (!ts.isReturnStatement(result) || !result.expression || !ts.isIdentifier(value(result.expression))) return;
    const local = declaration(checker, result.expression);
    if (!local?.type || local.initializer?.kind !== K.NullKeyword || !ts.isUnionTypeNode(local.type)) return;
    const refs = local.type.types.filter(ts.isTypeReferenceNode);
    if (refs.length !== 1 || local.type.types.length !== 2) return;
    const file = factory.getSourceFile();
    const api = shape(file, refs[0].getText());
    if (!api || api.heritageClauses) return;
    const writes = [];
    const methods = new Set();
    const assertions = [];
    walk(fn.body, (n) => {
        if (ts.isNonNullExpression(n) && declaration(checker, n.expression) === local) assertions.push(n);
        if (!assignment(n)) return;
        const left = value(n.left);
        if (ts.isIdentifier(left) && declaration(checker, left) === local) writes.push(n);
        if (ts.isPropertyAccessExpression(left) && declaration(checker, left.expression) === local && ts.isArrowFunction(n.right))
            methods.add(left.name.text);
    });
    if (writes.length !== 1) return;
    const init = writes[0].right;
    const call = value(init);
    if (!ts.isAsExpression(init) || !ts.isCallExpression(call) || declaration(checker, call.expression) !== base) return;
    const guard = writes[0].parent.parent.parent;
    if (
        !ts.isIfStatement(guard) ||
        guard.parent !== fn.body ||
        guard.thenStatement !== writes[0].parent.parent ||
        !guard.elseStatement ||
        !ts.isBlock(guard.elseStatement) ||
        !ts.isThrowStatement(guard.elseStatement.statements.at(-1))
    )
        return;
    const edits = [
        [api.name.end, api.name.end, ' extends Effect'],
        [local.type.getStart(), local.end, api.name.text]
    ];
    replace(edits, init.type, api.name.text);
    for (const n of assertions) edits.push([n.expression.end, n.end, '']);
    const options = fn.parameters[0]?.type && shape(file, fn.parameters[0].type.getText());
    if (!options) return;
    return { file, edits, methods, api, options };
}

// Each factory receives the same renderer. The union of its requirements
// comes from its published parameter type, including the worker variants
// that have no RT7Core module. Reuse those types without copying fields.
function inputs(checker, state, stores, implementations, edits, revision) {
    const options = shape(state, 'EffectStateOptions');
    const renderer = stores[0].node.right.arguments[0]?.properties?.[0]?.initializer;
    if (!options || !renderer || !ts.isIdentifier(renderer)) return;
    const local = declaration(checker, renderer);
    const previous = local?.type && shape(state, local.type.getText());
    if (!previous) return;
    const key = stores[0].node.right.arguments[0].properties[0].name.getText();
    const screen = options.members.find((m) => m.name.text === key);
    const resources = options.members.find((m) => m.name.text === 'js5ResourceProvider');
    if (!screen || !resources) return;
    const setup = new Map();
    const mappings = '// ' + revision + ' mapped synthetic interface\n';
    let provider;
    const programs = new Set();
    const imports = new Map();
    for (const effect of implementations.values()) {
        const names = [];
        const expose = (decl) => {
            if (!(ts.getCombinedModifierFlags(decl) & ts.ModifierFlags.Export))
                effect.edits.push([decl.getStart(), decl.getStart(), 'export ']);
            names.push('type ' + decl.name.text);
            return decl.name.text;
        };
        const prop = effect.options.members.find((m) => m.name.text === key);
        const resource = effect.options.members.find((m) => m.name.text === 'js5ResourceProvider');
        if (resource) provider = resource.type;
        if (!prop) return;
        const signature = prop.type.getText();
        if (prop.type.kind !== K.UnknownKeyword && !setup.has(signature)) {
            if (signature === 'typeof RT7Core') {
                edits.push([0, 0, "import type { RT7Core } from '../RT7Core';\n"]);
                setup.set(signature, signature);
            } else if (ts.isTypeLiteralNode(prop.type)) {
                const name = basename(effect.file.fileName, '.ts') + 'Renderer';
                names.push('type ' + name);
                setup.set(signature, name);
                effect.edits.push([
                    effect.options.getFullStart(),
                    effect.options.getFullStart(),
                    '\n' + mappings + 'export interface ' + name + ' ' + signature + '\n'
                ]);
                replace(effect.edits, prop.type, name);
            } else return;
        }
        const member = effect.api.members.find((m) => m.name.getText() === 'bind');
        const input = member?.type?.parameters?.[0]?.type;
        if (input && input.getText() !== 'GLProgram') {
            const named = shape(effect.file, input.getText());
            if (!named) return;
            programs.add(expose(named));
        }
        if (!names.length) continue;
        const specifier = state.statements.find(
            (s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/' + basename(effect.file.fileName, '.ts'))
        );
        const list = specifier?.importClause?.namedBindings;
        if (!list || !ts.isNamedImports(list)) return;
        imports.set(list, names);
    }
    if (!setup.size || !programs.size || !provider || !ts.isTypeLiteralNode(provider)) return;
    for (const [list, names] of imports) edits.push([list.elements.end, list.elements.end, ', ' + names.join(', ')]);
    replace(edits, local.type, 'EffectRenderer');
    const programType = ['GLProgram', ...programs].join(' & ');
    const type = '// ' + revision + ' mapped synthetic type\n';
    replace(
        edits,
        previous,
        'export interface EffectResources ' +
            provider.getText() +
            '\n\n' +
            type +
            'export type EffectRenderer = ' +
            [...setup.values()].join(' & ') +
            ';\n\n' +
            type +
            'type EffectProgram = ' +
            programType +
            ';'
    );
    replace(edits, screen.type, 'EffectRenderer');
    replace(edits, resources.type, 'EffectResources');
    for (const { node } of stores) replace(edits, node.right.expression, value(node.right.expression).getText());
    return true;
}

function consumers(checker, files, state) {
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('EffectState(')) continue;
        const edits = [];
        walk(file, (node) => {
            if (
                !ts.isCallExpression(node) ||
                node.expression.getText() !== 'EffectState' ||
                declaration(checker, node.expression)?.getSourceFile() !== state
            )
                return;
            const method = ts.findAncestor(node, ts.isMethodDeclaration);
            const arg = node.arguments[0];
            if (!method || !arg || !ts.isObjectLiteralExpression(arg)) return;
            const api = shape(file, basename(file.fileName, '.ts'));
            const member = api?.members.find((m) => m.name.getText() === method.name.getText());
            if (!member || !ts.isMethodSignature(member)) return;
            for (const prop of arg.properties) {
                if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.initializer)) continue;
                const param = declaration(checker, prop.initializer);
                if (!param || param.parent !== method) continue;
                const other = member.parameters.find((p) => p.name.getText() === param.name.getText());
                if (!other) continue;
                const type = prop.name.text === 'js5ResourceProvider' ? 'EffectResources' : param.type.getText() + ' & EffectRenderer';
                replace(edits, param.type, type);
                replace(edits, other.type, type);
            }
        });
        if (!edits.length) continue;
        const binding = file.statements.find((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/EffectState'));
        const list = binding.importClause.namedBindings;
        edits.push([list.elements.end, list.elements.end, ', type EffectRenderer, type EffectResources']);
        changes.push({ file, edits });
    }
    return changes;
}

function baseMethods(checker, base) {
    const fn = value(base.initializer);
    if (!ts.isArrowFunction(fn) || !ts.isBlock(fn.body)) return;
    const result = fn.body.statements.at(-1);
    if (!ts.isReturnStatement(result) || !result.expression) return;
    const local = declaration(checker, result.expression);
    if (!local?.initializer || !ts.isObjectLiteralExpression(local.initializer)) return;
    const methods = new Map();
    for (const stmt of fn.body.statements) {
        if (!ts.isExpressionStatement(stmt) || !assignment(stmt.expression)) continue;
        const { left, right } = stmt.expression;
        if (!ts.isPropertyAccessExpression(left) || declaration(checker, left.expression) !== local || !ts.isArrowFunction(right)) continue;
        methods.set(left.name.text, right);
    }
    return methods;
}

export function effectArrays(program, files) {
    const state = files.find((f) => basename(f.fileName) === 'EffectState.ts');
    const baseFile = files.find((f) => basename(f.fileName) === 'Effect.ts');
    if (!state || !baseFile || shape(baseFile, 'Effect')) return [];
    const checker = program.getTypeChecker();
    const base = baseFile.statements
        .filter(ts.isVariableStatement)
        .flatMap((s) => [...s.declarationList.declarations])
        .find((n) => n.name.getText() === 'Effect');
    const common = base?.initializer && baseMethods(checker, base);
    if (!common?.has('isEnabled')) return [];
    const stores = [];
    walk(state, (n) => {
        if (!assignment(n)) return;
        const left = value(n.left);
        if (
            !ts.isElementAccessExpression(left) ||
            !ts.isPropertyAccessExpression(left.argumentExpression) ||
            left.argumentExpression.expression.getText() !== 'EffectId'
        )
            return;
        stores.push({ node: n, slot: left, id: left.argumentExpression.getText(), array: declaration(checker, left.expression) });
    });
    const array = stores[0]?.array;
    const init = array?.initializer;
    if (!init || !ts.isNewExpression(init) || init.expression.getText() !== 'Array' || !init.typeArguments?.length || stores.length < 2)
        return [];
    const entry = shape(state, init.typeArguments[0].getText());
    const api = shape(state, 'EffectState');
    if (!entry || !api) return [];
    const implementations = new Map();
    const edits = [];
    for (const { node, slot, id, array: target } of stores) {
        if (target !== array || implementations.has(id) || !ts.isCallExpression(node.right)) return [];
        const effect = implementation(checker, declaration(checker, node.right.expression), base);
        if (!effect) return [];
        implementations.set(id, effect);
        replace(edits, node.left, slot.getText());
    }
    const effects = [...implementations.values()];
    const shared = [];
    const partial = new Map();
    const flags = new Set();
    for (const member of entry.members) {
        const key = member.name.getText();
        const fn = common.get(key);
        if (fn) {
            const boolean = fn.type?.kind === K.BooleanKeyword;
            shared.push(member.getFullText().replace(/=> unknown;/, boolean ? '=> boolean;' : '=> unknown;'));
            edits.push([member.pos, member.end, '']);
            if (boolean) flags.add(key);
            for (const effect of effects) {
                const inherited = effect.api.members.find((m) => m.name.getText() === key);
                if (inherited && !effect.methods.has(key)) effect.edits.push([inherited.pos, inherited.end, '']);
            }
            continue;
        }
        const ids = stores.filter((s) => implementations.get(s.id).methods.has(key)).map((s) => s.id);
        if (!ids.length) return [];
        if (ids.length !== stores.length) {
            partial.set(key, ids);
            edits.push([member.name.end, member.name.end, '?']);
            if (key === 'bind') replace(edits, member.type.parameters[0].type, 'EffectProgram');
        }
    }
    if (!shared.length) return [];
    const revision = /\/\/ (\d+) obf:/.exec(state.text)?.[1];
    if (!revision) return [];
    if (!inputs(checker, state, stores, implementations, edits, revision)) return [];
    edits.push([0, 0, "import type { Effect } from './Effect';\n"]);
    replace(edits, entry.name, 'RegisteredEffect extends Effect');
    replace(edits, init.typeArguments[0], 'RegisteredEffect');
    const baseEdits = [
        [0, 0, '// ' + revision + ' mapped synthetic interface\nexport interface Effect {\n' + shared.join('\n') + '\n}\n\n']
    ];
    let valid = true;
    walk(state, (n) => {
        if (!ts.isElementAccessExpression(n) || declaration(checker, n.expression) !== array) return;
        const method = ts.findAncestor(n, ts.isMethodDeclaration);
        if (!method) return;
        const contract = api.members.find((m) => m.name.getText() === method.name.getText())?.type;
        if (!contract || !ts.isFunctionTypeNode(contract)) return;
        if (ts.isReturnStatement(n.parent)) {
            replace(edits, contract.type, 'RegisteredEffect');
            return;
        }
        if (!ts.isPropertyAccessExpression(n.parent) || !ts.isCallExpression(n.parent.parent)) return;
        const key = n.parent.name.text;
        if (flags.has(key) && ts.isReturnStatement(n.parent.parent.parent)) replace(edits, contract.type, 'boolean');
        const ids = partial.get(key);
        if (!ids) return;
        if (!ids.includes(n.argumentExpression.getText())) {
            if (key !== 'bind' || method.parameters.length !== 2 || declaration(checker, n.argumentExpression) !== method.parameters[0]) {
                valid = false;
                return;
            }
            const allowed = ids.map((id) => 'typeof ' + id).join(' | ');
            for (const signature of [method, contract]) replace(edits, signature.parameters[0].type, allowed);
            replace(edits, method.parameters[1].type, 'EffectProgram');
        }
        // Direct calls use literal keys checked above. Dynamic bind dispatch
        // accepts exactly the IDs whose factories install the bind hook.
        edits.push([n.parent.end, n.parent.end, '!']);
    });
    if (!valid) return [];
    return [
        { file: state, edits },
        { file: baseFile, edits: baseEdits },
        ...effects.map(({ file, edits }) => ({ file, edits })),
        ...consumers(checker, files, state)
    ];
}
