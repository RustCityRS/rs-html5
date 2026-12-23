import { ts, K, parameters, walk } from './compiler.mjs';

function raw(node) {
    node = ts.skipParentheses(node);
    while (ts.isAsExpression(node)) node = ts.skipParentheses(node.expression);
    return node;
}

function replace(edits, node, text) {
    edits.push([node.getStart(), node.end, text]);
}

function declaration(file, name) {
    return file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
}

function slot(file, name) {
    for (const s of file.statements)
        if (ts.isVariableStatement(s)) {
            const item = s.declarationList.declarations.find((d) => d.name.text === name);
            if (item) return item;
        }
}

function property(owner, key) {
    return owner?.members.find((m) => m.name?.text === key);
}

function removeShape(file, name, edits) {
    const shape = declaration(file, name);
    if (!shape) return;
    const marker = ts
        .getLeadingCommentRanges(file.text, shape.pos)
        ?.find((c) => file.text.slice(c.pos, c.end).includes('mapped synthetic interface'));
    if (marker) edits.push([marker.pos, shape.end, '']);
}

function readSetup(file) {
    const init = slot(file, 'GraphicsAutoSetup')?.initializer;
    if (!init || !ts.isAsExpression(init)) return;
    const api = declaration(file, init.type.getText());
    const literal = raw(init);
    if (!api || !ts.isObjectLiteralExpression(literal)) return;
    for (const method of literal.properties) {
        if (!ts.isMethodDeclaration(method) || method.parameters.length !== 1) continue;
        const targets = [],
            effects = [],
            models = [];
        walk(method.body, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(n.left)) return;
            const call = raw(n.right);
            if (!ts.isCallExpression(call) && !ts.isNewExpression(call)) return;
            const fn = raw(call.expression);
            const item = { name: n.left.text, call, fn, stmt: n.parent };
            if (
                ts.isPropertyAccessExpression(fn) &&
                call.arguments?.length === 5 &&
                call.arguments.slice(2).every((a) => [K.TrueKeyword, K.FalseKeyword].includes(a.kind))
            )
                targets.push(item);
            else if (ts.isIdentifier(fn) && ['FXAAEffect', 'BloomEffect'].includes(fn.text)) effects.push(item);
            else if (ts.isIdentifier(fn) && fn.text === 'ModelRT7' && ts.isNewExpression(call)) models.push(item);
        });
        if (targets.length !== 2 || effects.length !== 2 || models.length !== 2) continue;
        const renderer = targets[0].fn.expression;
        if (!ts.isIdentifier(renderer) || targets[1].fn.getText() !== targets[0].fn.getText()) continue;
        return { method, targets, effects, models, renderer: renderer.text, api, init };
    }
}

// Methods on the public renderer have stable bindings even when the archive
// has different property names. In particular, the GUI slot is assigned the
// manager itself, not just the initialization callback observed at startup.
function guiSlot(file, edits) {
    const type = declaration(file, 'RT7CoreApi');
    walk(file, (n) => {
        // This limit comes from the WebGL MAX_TEXTURE_SIZE query.
        if (ts.isPropertySignature(n) && n.name.getText() === 'maxTextureSize' && n.type?.kind === K.UnknownKeyword)
            replace(edits, n.type, 'number');
        if (
            !ts.isPropertyAssignment(n) ||
            !ts.isArrowFunction(n.initializer) ||
            !n.initializer.body.getText().endsWith('.data.params.maxTextureSize')
        )
            return;
        const getter = property(type, n.name.text)?.type;
        if (getter && ts.isFunctionTypeNode(getter) && getter.type.kind === K.UnknownKeyword) replace(edits, getter.type, 'number');
    });
    walk(file, (n) => {
        if (
            !ts.isBinaryExpression(n) ||
            n.operatorToken.kind !== K.EqualsToken ||
            !ts.isPropertyAccessExpression(n.left) ||
            n.left.expression.getText() !== 'RT7Core' ||
            n.right.getText() !== 'GUIManager'
        )
            return;
        const member = property(type, n.left.name.text);
        if (member?.type && ts.isTypeLiteralNode(member.type)) replace(edits, member.type, 'typeof GUIManager');
    });
}

function clientOptions(file, edits, entry) {
    const keys = new Set();
    walk(file, (n) => {
        if (!ts.isCallExpression(n) || n.expression.getText() !== 'GraphicsAutoSetup.' + entry) return;
        const arg = n.arguments[0];
        if (!arg || !ts.isAsExpression(arg) || !ts.isIdentifier(arg.expression)) return;
        let method = n.parent;
        while (method && !ts.isMethodDeclaration(method)) method = method.parent;
        const input = method?.parameters[0];
        if (!input?.type || input.name.text !== arg.expression.text) return;
        replace(edits, arg, arg.expression.text);
        keys.add(method.name.text);
    });
    if (!keys.size) return;
    walk(file, (n) => {
        if (!n.name || !keys.has(n.name.text)) return;
        const signature = ts.isPropertySignature(n) ? n.type : n;
        const p = signature?.parameters?.[0];
        if (p?.type && p.type.getText() === 'ClientOptionsOptions') replace(edits, p.type, 'typeof RT7Core');
    });
    edits.push([0, 0, "import type { RT7Core } from '../../../graphics/runetek7/RT7Core';\n"]);
}

function model(file, rawModel, draw, edits) {
    const ctor = slot(file, 'ModelRT7')?.initializer;
    if (!ctor || !ts.isAsExpression(ctor)) return;
    const signature = ts.isConstructorTypeNode(ctor.type) ? ctor.type : ctor.type.members?.find(ts.isConstructSignatureDeclaration);
    const source = signature?.parameters[1];
    const instance = rawModel?.statements.find(
        (s) => ts.isInterfaceDeclaration(s) && ts.getCombinedModifierFlags(s) & ts.ModifierFlags.Export
    );
    if (source?.type && instance && !source.type.getText().includes(instance.name.text) && !file.text.includes("from './ModelRaw'")) {
        const type = instance.name.text;
        edits.push([0, 0, 'import type { ' + type + " } from './ModelRaw';\n"]);
        replace(edits, source.type, source.type.getText() + ' | ' + type);
    }
    // The short draw path supplies six arguments. The final four are
    // optional, as confirmed by the alpha-mode and colour checks.
    if (!draw) return;
    for (const owner of file.statements.filter((s) => ts.isClassDeclaration(s) || ts.isInterfaceDeclaration(s))) {
        const method = property(owner, draw);
        if (!method?.parameters) continue;
        const params = parameters(method);
        if (params.length !== 10 || params[6].type?.getText() !== 'number' || params[7].type?.getText() !== 'number[]') continue;
        for (const p of params.slice(6)) if (!p.questionToken) edits.push([p.name.end, p.name.end, '?']);
    }
}

// The default effect state is assigned together with the current state.
// The setter is called with the default during the graphics benchmark.
function defaultEffect(file, edits, key) {
    const api = declaration(file, 'EffectManagerApi');
    const init = slot(file, 'EffectManager')?.initializer;
    if (!api || !init || !ts.isObjectLiteralExpression(raw(init))) return;
    const getter = raw(init).properties.find((p) => p.name?.text === key);
    const value = getter?.body?.statements[0]?.expression;
    const signature = property(api, key)?.type;
    if (!value || !ts.isIdentifier(value) || !signature || !ts.isFunctionTypeNode(signature)) return;
    const variable = slot(file, value.text);
    if (variable?.type?.kind !== K.UnknownKeyword) return;
    walk(file, (n) => {
        if (!ts.isBinaryExpression(n) || n.left.getText() !== value.text || !ts.isBinaryExpression(n.right)) return;
        const shared = slot(file, n.right.left.getText());
        if (!shared?.type || !ts.isUnionTypeNode(shared.type)) return;
        replace(edits, variable.type, shared.type.getText());
        replace(edits, signature.type, shared.type.getText());
    });
}

// A benchmark receives its score on the first sample. The registration
// records contain only a name and a draw method until then.
function benchmarkScores(file, edits) {
    const writes = [];
    for (const step of file.statements) {
        if (!ts.isExpressionStatement(step) || !ts.isBinaryExpression(step.expression)) continue;
        const { left, right, operatorToken } = step.expression;
        const target = raw(left);
        if (
            operatorToken.kind !== K.EqualsToken ||
            !ts.isElementAccessExpression(target) ||
            !ts.isObjectLiteralExpression(right) ||
            !ts.isAsExpression(ts.skipParentheses(left)) ||
            !target.argumentExpression.getText().startsWith('GraphicsAutoSetup.')
        )
            continue;
        writes.push({ left, target, right });
    }
    if (!writes.length) return;
    const table = writes[0].target.expression.getText();
    const type = slot(file, table)?.initializer?.typeArguments?.[0];
    if (!type || !ts.isTypeLiteralNode(type) || writes.some((w) => w.target.expression.getText() !== table)) return;
    const missing = type.members.filter((m) =>
        writes.every((w) => !w.right.properties.some((p) => p.name?.getText() === m.name.getText()))
    );
    if (missing.length !== 1 || missing[0].type?.kind !== K.NumberKeyword) return;
    const score = missing[0].name;
    const field = (node) =>
        ts.isPropertyAccessExpression(node) &&
        node.name.text === score.text &&
        ts.isElementAccessExpression(node.expression) &&
        node.expression.expression.getText() === table;
    const results = [];
    walk(file, (n) => {
        if (
            !ts.isIfStatement(n) ||
            !ts.isBlock(n.parent) ||
            !ts.isBinaryExpression(n.expression) ||
            n.expression.operatorToken.kind !== K.BarBarToken
        )
            return;
        const test = n.expression.right;
        const stmt = n.parent.statements[n.parent.statements.indexOf(n) - 1];
        if (
            !stmt ||
            !ts.isExpressionStatement(stmt) ||
            !ts.isBinaryExpression(stmt.expression) ||
            stmt.expression.operatorToken.kind !== K.EqualsToken
        )
            return;
        if (
            !ts.isBinaryExpression(test) ||
            test.operatorToken.kind !== K.LessThanEqualsToken ||
            !field(test.left) ||
            !field(test.right) ||
            stmt.expression.left.getText() !== test.left.getText() ||
            !ts.isPropertyAccessExpression(test.right.expression.argumentExpression)
        )
            return;
        results.push({ stmt, test });
    });
    if (results.length !== 1) return;
    const { stmt, test } = results[0];
    const body = stmt.parent.parent;
    if (/\b(?:var2|var3)\b/.test(body.getText())) return;
    edits.push([score.end, score.end, '?']);
    for (const { left, target } of writes) replace(edits, left, target.getText());
    replace(
        edits,
        stmt,
        'const var2 = ' +
            test.left.expression.getText() +
            ';\nvar2.' +
            score.text +
            ' = ' +
            stmt.expression.right.getText() +
            ';\nconst var3 = ' +
            test.right.getText() +
            ';'
    );
    replace(edits, test, '(var3 !== undefined && var2.' + score.text + ' <= var3)');
}

function setup(file, info, edits) {
    benchmarkScores(file, edits);
    const { method, renderer, api, targets, effects, models, init } = info;
    const param = method.parameters[0];
    const signature = property(api, method.name.text).type;
    if (!ts.isFunctionTypeNode(signature)) return;
    removeShape(file, param.type.getText(), edits);
    replace(edits, param.type, 'typeof RT7Core');
    replace(edits, signature.parameters[0].type, 'typeof RT7Core');
    replace(edits, slot(file, renderer).type, 'typeof RT7Core | undefined');
    edits.push([
        0,
        0,
        "import type { RT7Core } from '../../../graphics/runetek7/RT7Core';\nimport type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';\n"
    ]);
    const publicName = slot(file, 'GraphicsAutoSetup').name;
    edits.push([publicName.end, publicName.end, ': ' + api.name.text], [init.expression.end, init.end, '']);
    for (const { name, call, stmt } of targets) {
        const storage = slot(file, name);
        if (ts.isUnionTypeNode(storage.type))
            for (const part of storage.type.types) if (ts.isTypeReferenceNode(part)) removeShape(file, part.getText(), edits);
        replace(edits, storage.type, 'Framebuffer' + (storage.initializer?.kind === K.NullKeyword ? ' | null' : '') + ' | undefined');
        replace(edits, stmt.expression.right, call.getText());
        const block = stmt.parent;
        const next = block.statements[block.statements.indexOf(stmt) + 1];
        const receiver = next?.expression?.expression?.expression;
        if (receiver && ts.isNonNullExpression(receiver) && receiver.expression.getText() === name) replace(edits, receiver, name);
        if (block !== method.body && block.statements.length === 2) {
            edits.push([block.getStart(), block.getStart() + 1, ''], [block.end - 1, block.end, '']);
        }
    }
    const modelNames = new Set(models.map((x) => x.name));
    const effectNames = new Set(effects.map((x) => x.name));
    for (const { name, fn } of effects) replace(edits, slot(file, name).type, 'ReturnType<typeof ' + fn.text + '> | undefined');
    let draw, defaultState, perform;
    walk(file, (n) => {
        if (!ts.isCallExpression(n) && !ts.isNewExpression(n)) return;
        const member = raw(n.expression);
        if (
            ts.isPropertyAccessExpression(member) &&
            modelNames.has(ts.skipOuterExpressions(member.expression).getText()) &&
            n.arguments?.length === 6
        ) {
            draw = member.name.text;
            const assignment = n.parent;
            if (ts.isBinaryExpression(assignment) && ts.isIdentifier(assignment.left)) {
                let scope = assignment;
                while (scope && !ts.isMethodDeclaration(scope)) scope = scope.parent;
                const local = scope?.body.statements.find(
                    (s) => ts.isVariableStatement(s) && s.declarationList.declarations[0].name.getText() === assignment.left.text
                );
                const type = local?.declarationList.declarations[0].type;
                if (type && !type.getText().includes('number') && !edits.some(([a]) => a === type.getStart()))
                    replace(edits, type, 'number | boolean | undefined');
            }
        }
        if (
            ts.isPropertyAccessExpression(member) &&
            member.expression.getText() === 'EffectManager' &&
            n.arguments.length === 1 &&
            ts.isCallExpression(n.arguments[0])
        ) {
            defaultState = n.arguments[0].expression.name.text;
            edits.push([n.arguments[0].end, n.arguments[0].end, '!']);
        }
        if (ts.isIdentifier(member) && effectNames.has(n.arguments?.[0]?.getText())) perform = member.text;
        if (ts.isPropertyAccessExpression(member) && ts.skipOuterExpressions(member.expression).getText() === renderer) {
            const target = n.arguments[0];
            if (target && targets.some((t) => target.getText() === t.name)) edits.push([target.end, target.end, '!']);
        }
        if (member !== n.expression && ts.isAsExpression(ts.skipParentheses(n.expression))) replace(edits, n.expression, member.getText());
    });
    const fn = perform && slot(file, perform)?.initializer;
    if (fn && ts.isArrowFunction(fn)) {
        replace(edits, fn.parameters[0].type, effects.map((x) => 'ReturnType<typeof ' + x.fn.text + '>').join(' | ') + ' | undefined');
        walk(fn.body, (n) => {
            if (
                ts.isCallExpression(n) &&
                n.arguments.length === 2 &&
                ts.isCallExpression(n.arguments[0]) &&
                targets.some((t) => n.arguments[1].getText() === t.name)
            ) {
                for (const arg of n.arguments) edits.push([arg.end, arg.end, '!']);
            }
        });
    }
    const contexts = new Set();
    walk(file, (n) => {
        if (ts.isPropertyAccessExpression(n) && n.name.text === 'gl' && ts.skipOuterExpressions(n.expression).getText() === renderer) {
            let statement = n;
            while (statement.parent && !ts.isBlock(statement.parent)) statement = statement.parent;
            const block = statement.parent;
            if (!contexts.has(block)) {
                edits.push([statement.getStart(), statement.getStart(), 'const gl = ' + n.getText() + '!;\n']);
                contexts.add(block);
            }
            replace(edits, n, 'gl');
        }
        if (
            ts.isAsExpression(n) &&
            n.type.kind === K.NumberKeyword &&
            ts.isCallExpression(n.expression) &&
            ts.isPropertyAccessExpression(n.expression.expression) &&
            ts.skipOuterExpressions(n.expression.expression.expression).getText() === renderer
        ) {
            const outer = ts.isParenthesizedExpression(n.parent) ? n.parent : n;
            replace(edits, outer, n.expression.getText());
        }
    });
    return { draw, defaultState };
}

export function graphicsSetup(program, files) {
    const changes = new Map();
    function edit(f) {
        if (!changes.has(f)) changes.set(f, []);
        return changes.get(f);
    }
    const byPath = new Map(files.map((f) => [f.fileName, f]));
    for (const file of files) {
        if (!file.fileName.endsWith('/GraphicsAutoSetup.ts')) continue;
        const info = readSetup(file);
        if (!info) continue;
        const prefix = file.fileName.split('/game/runetek5/clientoptions/')[0];
        const related = (path) => byPath.get(prefix + '/' + path + '.ts');
        const core = related('graphics/runetek7/RT7Core');
        const effect = related('graphics/runetek7/effects/EffectManager');
        const options = related('game/runetek5/clientoptions/ClientOptions');
        const renderer = related('graphics/runetek7/model/ModelRT7');
        if (!core || !options || !effect || !renderer) continue;
        const keys = setup(file, info, edit(file));
        if (!keys) continue;
        guiSlot(core, edit(core));
        clientOptions(options, edit(options), info.method.name.text);
        defaultEffect(effect, edit(effect), keys.defaultState);
        model(renderer, related('graphics/runetek7/model/ModelRaw'), keys.draw, edit(renderer));
    }
    for (const file of files)
        if (file.fileName.endsWith('/ModelRT7.ts') && !changes.has(file))
            model(file, byPath.get(file.fileName.replace(/ModelRT7\.ts$/, 'ModelRaw.ts')), undefined, edit(file));
    return [...changes].map(([file, edits]) => ({ file, edits }));
}
