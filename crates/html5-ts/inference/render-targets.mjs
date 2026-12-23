import { posix } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

function edit(list, node, text) {
    if (node && node.getText() !== text) list.push([node.getStart(), node.end, text]);
}

function removeInterface(edits, file, node) {
    const comment = ts
        .getLeadingCommentRanges(file.text, node.pos)
        ?.find(({ pos, end }) => file.text.slice(pos, end).includes('mapped synthetic interface'));
    const start = comment ? comment.pos : node.getStart();
    edits.push([start, node.end, '']);
}

function factory(core) {
    let result;
    walk(core, (node) => {
        if (!ts.isMethodDeclaration(node) || node.parameters.length !== 6 || !node.body) return;
        const last = node.body.statements.at(-1);
        if (!last || !ts.isReturnStatement(last) || !last.expression || !ts.isNewExpression(last.expression)) return;
        const creation = last.expression;
        if (ts.skipOuterExpressions(creation.expression).getText() !== 'Framebuffer') return;
        const options = creation.arguments?.[0];
        if (!options || !ts.isObjectLiteralExpression(options)) return;
        const args = new Map(options.properties.filter(ts.isPropertyAssignment).map((p) => [p.name.getText(), p.initializer.getText()]));
        if (!['width', 'height', 'floatTexels'].every((key, i) => args.get(key) === node.parameters[[0, 1, 4][i]].name.getText())) return;
        let otherReturn = false;
        walk(node.body, (n) => {
            if (ts.isReturnStatement(n) && n !== last) otherReturn = true;
        });
        if (!otherReturn) result = node;
    });
    return result;
}

function frameTypes(file, producer, color) {
    const getters = new Set();
    const info = {};
    const edits = [];
    const creation = producer.body.statements.at(-1).expression;
    const option = creation.arguments[0].properties.find((p) => ts.isPropertyAssignment(p) && p.initializer.getText() === 'RT7Core');
    let forwardsContext = false;
    if (option)
        walk(file, (node) => {
            if (!ts.isNewExpression(node) || node.expression.getText() !== 'ColorRenderbuffer') return;
            const options = node.arguments?.[0];
            if (options && ts.isObjectLiteralExpression(options) && options.properties.some((p) => p.name?.text === option.name.text))
                forwardsContext = true;
        });
    const context = (!forwardsContext || color) && option?.name.text;
    // The renderer stores getContext()'s nullable result. A framebuffer
    // requires a live context at the point it captures that result.
    walk(file, (node) => {
        if (context && ts.isPropertySignature(node) && node.name.getText() === context && node.type && ts.isTypeLiteralNode(node.type)) {
            const gl = node.type.members.find((m) => m.name?.text === 'gl');
            if (gl?.type?.getText() === 'WebGLRenderingContext') {
                edit(edits, gl.type, 'WebGLRenderingContext | null');
                info.context = true;
            }
        }
        if (
            context &&
            ts.isBinaryExpression(node) &&
            node.operatorToken.kind === K.EqualsToken &&
            node.left.getText() === 'this.gl' &&
            node.right.getText() === 'this.' + context + '.gl'
        )
            edits.push([node.right.end, node.right.end, '!']);
        if (!ts.isMethodDeclaration(node) || node.type?.kind !== K.UnknownKeyword || node.body?.statements.length !== 1) return;
        const statement = node.body.statements[0];
        if (!ts.isReturnStatement(statement) || !statement.expression || !ts.isCallExpression(statement.expression)) return;
        const call = statement.expression.expression;
        if (
            !ts.isPropertyAccessExpression(call) ||
            !call.questionDotToken ||
            !['this.color', 'this.depth'].includes(call.expression.getText())
        )
            return;
        getters.add(node.name.text);
        if (call.expression.getText() === 'this.color') info.color = node.name.text;
        edit(edits, node.type, 'Texture2D | undefined');
    });
    for (const s of file.statements)
        if (ts.isInterfaceDeclaration(s) && s.name.text === 'Framebuffer') {
            for (const m of s.members)
                if (ts.isMethodSignature(m)) {
                    if (getters.has(m.name.text)) edit(edits, m.type, 'Texture2D | undefined');
                    if (m.parameters.length === 1 && m.parameters[0].type?.getText() === 'Texture2D') info.setColor = m.name.text;
                    if (m.type?.getText().includes('WebGLFramebuffer')) info.id = m.name.text;
                }
        }
    if (forwardsContext && color) {
        const changes = [];
        walk(color, (node) => {
            if (
                ts.isPropertySignature(node) &&
                node.name.text === 'gl' &&
                ts.isTypeLiteralNode(node.parent) &&
                node.type?.getText() === 'WebGLRenderingContext'
            )
                edit(changes, node.type, 'WebGLRenderingContext | null');
            if (ts.isBinaryExpression(node) && node.left.getText() === 'this.gl' && node.right.getText() === 'this.' + context + '.gl')
                changes.push([node.right.end, node.right.end, '!']);
        });
        info.forwarded = { file: color, edits: changes };
    }
    return { edits, info };
}

function coreTypes(core, producer, info) {
    const edits = [];
    const api = core.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'RT7CoreApi');
    const bind = api?.members.find((m) => m.name?.text === 'bindOnscreenFramebuffer')?.type;
    const shape = bind?.parameters?.[0]?.type?.getText();
    const signature = api?.members.find((m) => m.name?.text === producer.name.text)?.type;
    const creation = producer.body.statements.at(-1).expression;
    if (info.context) edit(edits, creation.expression, 'Framebuffer');
    for (const fn of [signature, producer]) {
        if (!fn?.parameters || fn.parameters.length !== 6) continue;
        for (const [i, p] of fn.parameters.entries()) {
            edit(edits, p.type, i < 2 ? 'number' : 'boolean');
            if (i === 5 && !p.questionToken) edits.push([p.name.end, p.name.end, '?']);
        }
    }
    walk(core, (node) => {
        if (shape && ts.isTypeReferenceNode(node) && node.getText() === shape && ts.isParameter(node.parent))
            edit(edits, node, 'Framebuffer | null');
        if (ts.isInterfaceDeclaration(node) && node.name.text === shape && shape !== 'Framebuffer') removeInterface(edits, core, node);
        if (ts.isInterfaceDeclaration(node) && node.name.text === 'BindTextureOptions') {
            for (const m of node.members)
                if (m.type?.kind === K.BooleanKeyword && !m.questionToken) edits.push([m.name.end, m.name.end, '?']);
        }
        if (!ts.isCallExpression(node)) return;
        const expr = ts.skipOuterExpressions(node.expression);
        if (
            expr.getText() === 'RT7Core.bindTexture' &&
            ts.isAsExpression(ts.skipParentheses(node.expression)) &&
            node.arguments[0]?.getText().startsWith('TextureUnits.')
        )
            edit(edits, node.expression, expr.getText());
        if (!ts.isPropertyAccessExpression(expr) || expr.name.text !== 'bindFramebuffer') return;
        const id = node.arguments[1];
        // A bound target must be live. Only destroy() clears the WebGL ID.
        if (id && ts.isCallExpression(id) && ts.isPropertyAccessExpression(id.expression) && id.expression.expression.getText() === 'arg0')
            edits.push([id.end, id.end, '!']);
    });
    return edits;
}

// An atlas has several construction branches. Its dimension is definite
// only if every successful branch invokes the same numeric initializer.
function atlasDimension(symbol, refs, checker) {
    const decl = symbol?.valueDeclaration;
    if (!decl || !ts.isVariableDeclaration(decl) || decl.initializer || decl.type?.getText() !== 'number | undefined') return false;
    const scope = decl.parent.parent.parent;
    if (!ts.isBlock(scope) || !ts.isReturnStatement(scope.statements.at(-1))) return false;
    const writes = refs.filter((id) => ts.isAssignmentTarget(id));
    if (!writes.length) return false;
    const body = writes[0].parent.parent.parent;
    if (!ts.isBlock(body) || !ts.isArrowFunction(body.parent) || !ts.isVariableDeclaration(body.parent.parent)) return false;
    if (body.statements.some(ts.isReturnStatement)) return false;
    if (
        !writes.every(
            (id) =>
                ts.isBinaryExpression(id.parent) &&
                id.parent.operatorToken.kind === K.EqualsToken &&
                id.parent.parent.parent === body &&
                checker.getTypeAtLocation(id.parent.right).flags & ts.TypeFlags.NumberLike
        )
    )
        return false;
    const initializer = checker.getSymbolAtLocation(body.parent.parent.name);
    const initializes = (block) =>
        ts.isBlock(block) &&
        block.statements.some(
            (s) =>
                ts.isExpressionStatement(s) &&
                ts.isCallExpression(s.expression) &&
                checker.getSymbolAtLocation(s.expression.expression) === initializer
        );
    let branch = scope.statements.at(-2);
    if (!branch || !ts.isIfStatement(branch)) return false;
    while (ts.isIfStatement(branch)) {
        if (!initializes(branch.thenStatement) || !branch.elseStatement) return false;
        branch = branch.elseStatement;
    }
    return initializes(branch) || (ts.isBlock(branch) && branch.statements.some(ts.isThrowStatement));
}

function consumerTypes(file, checker, key, frame, info) {
    const edits = [];
    const slots = new Set();
    const calls = [];
    const accesses = [];
    const properties = [];
    let texture = false;
    const uses = new Map();
    walk(file, (node) => {
        if (
            ts.isPropertySignature(node) &&
            node.name.getText() === key &&
            node.type &&
            ts.isFunctionTypeNode(node.type) &&
            [5, 6].includes(node.type.parameters.length) &&
            node.parent.members.some((m) => m.name?.text === 'bindOnscreenFramebuffer')
        ) {
            const output = node.type.type;
            if (output.kind !== K.UnknownKeyword && !ts.isTypeLiteralNode(output) && output.getText() !== 'Framebuffer') return;
            slots.add(node);
            edit(edits, output, 'Framebuffer');
        }
        if (ts.isCallExpression(node)) {
            const expr = ts.skipOuterExpressions(node.expression);
            if (ts.isPropertyAccessExpression(expr) && expr.name.text === key) calls.push([node, expr]);
            else if (ts.isPropertyAccessExpression(expr)) accesses.push([node, expr]);
        }
        if (ts.isPropertySignature(node)) properties.push(node);
        if (ts.isIdentifier(node)) {
            const symbol = checker.getSymbolAtLocation(node);
            if (!symbol) return;
            if (!uses.has(symbol)) uses.set(symbol, []);
            uses.get(symbol).push(node);
        }
    });
    if (!slots.size) return [];
    const storage = new Map();
    const dimensions = new Set();
    const created = new Set();
    for (const [call, expr] of calls) {
        const member = checker.getSymbolAtLocation(expr.name);
        if (!member?.declarations?.some((d) => slots.has(d))) continue;
        const [width, height] = call.arguments;
        if (
            width &&
            height &&
            ts.isIdentifier(width) &&
            ts.isIdentifier(height) &&
            width.text === height.text &&
            ts.isAsExpression(ts.skipParentheses(call.expression))
        ) {
            const dimension = checker.getSymbolAtLocation(width);
            if (dimension && (dimensions.has(dimension) || atlasDimension(dimension, uses.get(dimension), checker))) {
                if (!dimensions.has(dimension)) {
                    const decl = dimension.valueDeclaration;
                    edits.push([decl.name.end, decl.type.end, '!: number']);
                    for (const ref of uses.get(dimension))
                        if (ts.isNonNullExpression(ref.parent)) edits.push([ref.end, ref.parent.end, '']);
                    dimensions.add(dimension);
                }
                edit(edits, call.expression, expr.getText());
            }
        }
        const result = ts.isAsExpression(call.parent) ? call.parent : call;
        const assign = result.parent;
        if (ts.isVariableDeclaration(assign) && ts.isIdentifier(assign.name)) created.add(checker.getSymbolAtLocation(assign.name));
        if (!ts.isBinaryExpression(assign) || assign.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(assign.left)) continue;
        const symbol = checker.getSymbolAtLocation(assign.left);
        const decl = symbol?.valueDeclaration;
        if (!decl || !ts.isVariableDeclaration(decl) || !decl.type) continue;
        if (!storage.has(symbol)) storage.set(symbol, []);
        storage.get(symbol).push(assign);
        if (result !== call) edits.push([call.end, result.end, '']);
        const statement = assign.parent;
        const block = statement.parent;
        if (!ts.isExpressionStatement(statement) || !ts.isBlock(block)) continue;
        // TS deliberately skips assignment narrowing in unreachable branches.
        if (ts.isIfStatement(block.parent) && ts.isBlock(block.parent.parent)) {
            const outer = block.parent.parent.statements;
            if (
                outer
                    .slice(0, outer.indexOf(block.parent))
                    .some((s) => ts.isThrowStatement(s) || (ts.isBlock(s) && s.statements.some(ts.isThrowStatement)))
            )
                continue;
        }
        const next = block.statements[block.statements.indexOf(statement) + 1];
        if (!next || !ts.isExpressionStatement(next) || !ts.isCallExpression(next.expression)) continue;
        const invoked = next.expression.expression;
        if (
            ts.isPropertyAccessExpression(invoked) &&
            ts.isNonNullExpression(invoked.expression) &&
            checker.getSymbolAtLocation(invoked.expression.expression) === symbol
        )
            edits.push([invoked.expression.expression.end, invoked.expression.end, '']);
    }
    const removed = new Set();
    const textureProviders = new Set();
    for (const [call, expr] of accesses) {
        const receiver = ts.skipOuterExpressions(expr.expression);
        if (!ts.isIdentifier(receiver)) continue;
        const symbol = checker.getSymbolAtLocation(receiver);
        if (created.has(symbol)) {
            if (expr.name.text === info.setColor) {
                const [arg] = call.arguments;
                if (arg && ts.isCallExpression(arg) && ts.isPropertyAccessExpression(arg.expression))
                    textureProviders.add(arg.expression.name.text);
            }
            if (
                expr.name.text === info.id &&
                ts.isCallExpression(call.parent) &&
                call.parent.expression.getText().endsWith('.bindFramebuffer')
            )
                edits.push([call.end, call.end, '!']);
        }
        if (expr.name.text !== info.color || !storage.has(symbol)) continue;
        const type = checker.getTypeAtLocation(expr.name).getCallSignatures()[0]?.declaration?.type;
        if (!type || !ts.isTypeLiteralNode(type)) continue;
        if (ts.isBinaryExpression(call.parent) && call.parent.right === call && ts.isIdentifier(call.parent.left)) {
            const dest = checker.getSymbolAtLocation(call.parent.left)?.valueDeclaration;
            if (!dest?.type || !ts.isTypeReferenceNode(dest.type)) continue;
            edit(edits, dest.type, 'Texture2D');
            texture = true;
            edits.push([call.end, call.end, '!']);
        } else if (ts.isCallExpression(call.parent)) edits.push([call.end, call.end, '!']);
    }
    if (textureProviders.size) {
        for (const slot of slots) {
            const binder = slot.parent.members.find((m) => m.name?.text === 'bindOnscreenFramebuffer');
            const arg = binder?.type?.parameters?.[0];
            if (arg?.type) edit(edits, arg.type, 'Framebuffer | null');
        }
        for (const p of properties) {
            if (!textureProviders.has(p.name?.text) || p.type?.type?.kind !== K.UnknownKeyword) continue;
            edit(edits, p.type.type, 'Texture2D');
            texture = true;
        }
    }
    if (texture && !file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/Texture2D'))) {
        const path = posix.relative(posix.dirname(file.fileName), posix.join(posix.dirname(frame.fileName), '../textures/Texture2D'));
        edits.push([0, 0, "import type { Texture2D } from '" + path + "';\n"]);
    }
    for (const [symbol, writes] of storage) {
        const decl = symbol.valueDeclaration;
        const vars = uses.get(symbol);
        const nullable = (n) => n.kind === K.NullKeyword || n.getText() === 'undefined';
        if (decl.initializer && !nullable(decl.initializer)) continue;
        if (
            vars.some(
                (id) =>
                    ts.isAssignmentTarget(id) &&
                    !writes.includes(id.parent) &&
                    !(ts.isBinaryExpression(id.parent) && nullable(id.parent.right))
            )
        )
            continue;
        const type = decl.type;
        const parts = ts.isUnionTypeNode(type) ? type.types : [type];
        for (const part of parts) {
            if (part.kind === K.UnknownKeyword) {
                edit(edits, part, 'Framebuffer | undefined');
                for (const id of vars)
                    if (ts.isAsExpression(id.parent) && id.parent.type.getText() === 'Framebuffer') edits.push([id.end, id.parent.end, '']);
            } else if (ts.isTypeReferenceNode(part) && part.getText() !== 'Framebuffer') {
                edit(edits, part, 'Framebuffer');
                const shape = checker.getSymbolAtLocation(part.typeName);
                if (shape) removed.add(shape);
            }
        }
    }
    for (const shape of removed) {
        const decl = shape.declarations?.[0];
        if (
            !decl ||
            !ts.isInterfaceDeclaration(decl) ||
            decl.parent !== file ||
            ts.getCombinedModifierFlags(decl) & ts.ModifierFlags.Export
        )
            continue;
        if (uses.get(shape)?.every((id) => id === decl.name || edits.some(([start, end]) => start <= id.getStart() && id.end <= end)))
            removeInterface(edits, file, decl);
    }
    if (edits.length && !file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/Framebuffer'))) {
        let path = posix.relative(posix.dirname(file.fileName), frame.fileName).replace(/\.ts$/, '');
        if (!path.startsWith('.')) path = './' + path;
        edits.push([0, 0, "import type { Framebuffer } from '" + path + "';\n"]);
    }
    return edits;
}

export function renderTargets(program, files) {
    const core = files.find((f) => posix.basename(f.fileName) === 'RT7Core.ts');
    const frame = files.find((f) => posix.basename(f.fileName) === 'Framebuffer.ts');
    if (!core || !frame) return [];
    const checker = program.getTypeChecker();
    const producer = factory(core);
    if (!producer) return [];
    const color = files.find((f) => posix.basename(f.fileName) === 'ColorRenderbuffer.ts');
    const { edits: frameEdits, info } = frameTypes(frame, producer, color);
    const results = [
        { file: core, edits: coreTypes(core, producer, info) },
        { file: frame, edits: frameEdits }
    ];
    if (info.forwarded) results.push(info.forwarded);
    const key = producer.name.text;
    for (const file of files) {
        if (file === core || file === frame || !file.text.includes(key + ':') || !file.text.includes('bindOnscreenFramebuffer')) continue;
        if (/\/(?:GraphicsAutoSetup|ClientOptions|ModelRT7)\.ts$|\/graphics\/postprocess\/effects\//.test(file.fileName)) continue;
        const edits = consumerTypes(file, checker, key, frame, info);
        if (edits.length) results.push({ file, edits });
    }
    return results;
}
