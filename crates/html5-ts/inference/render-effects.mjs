import { posix } from 'node:path';
import { ts, K, walk } from './compiler.mjs';

const path = (file) => file.fileName.replaceAll('\\', '/');
const replace = (node, text) => [node.getStart(), node.end, text];
const assignment = (node) => ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;

// RT7Core.gl is nullable during startup. Obtain the live context within
// each render operation, never when constructing an effect or a quad.
function contexts(file, edits, accepts) {
    const uses = new Map();
    walk(file, (n) => {
        const receiver =
            ts.isPropertyAccessExpression(n) && n.name.text === 'gl'
                ? n.expression
                : ts.isQualifiedName(n) && n.right.text === 'gl'
                  ? n.left
                  : undefined;
        if (!receiver || !accepts(receiver)) return;
        const fn = ts.findAncestor(n, ts.isFunctionLike);
        if (!fn?.body || !ts.isBlock(fn.body)) return;
        // Keep the read inside conditional cleanup paths. A context need
        // not exist when a quad has no allocated buffers to release.
        const block = ts.findAncestor(n, ts.isBlock);
        const scope = ts.findAncestor(n, (node) => node === fn || uses.has(node));
        const key = scope === fn ? block : scope;
        if (!uses.has(key)) uses.set(key, []);
        uses.get(key).push(n);
    });
    for (const [block, nodes] of uses) {
        const first = nodes[0];
        let stmt = first;
        while (stmt.parent !== block) stmt = stmt.parent;
        const at = stmt.getStart();
        edits.push([at, at, 'const gl = ' + first.getText() + '!;\n']);
        for (const node of nodes) edits.push(replace(node, 'gl'));
    }
}

function quadTypes(file) {
    const edits = [];
    walk(file, (n) => {
        if (ts.isPropertySignature(n) && n.name.getText() === 'gl' && n.type?.getText() === 'WebGLRenderingContext')
            edits.push(replace(n.type, 'WebGLRenderingContext | null'));
        if (!ts.isMethodDeclaration(n) || !n.body || n.name.getText() !== 'set' || n.parameters.length !== 8) return;
        if (n.parameters.slice(4).every((p) => p.questionToken)) return;
        // QuadBuffers supplies the full-rectangle UV defaults. Use its
        // signature for the forwarding method, including omitted arguments.
        walk(n.body, (call) => {
            if (!ts.isCallExpression(call) || call.arguments.length !== 9) return;
            const target = ts.skipOuterExpressions(call.expression);
            if (!ts.isPropertyAccessExpression(target) || target.expression.getText() !== 'QuadBuffers') return;
            if (!n.parameters.every((p, i) => ts.skipOuterExpressions(call.arguments[i + 1]).getText() === p.name.getText())) return;
            for (const p of n.parameters.slice(4)) if (!p.questionToken) edits.push([p.name.end, p.name.end, '?']);
            edits.push(replace(call.expression, target.getText()));
            for (const arg of call.arguments.slice(5)) if (ts.isAsExpression(arg)) edits.push(replace(arg, arg.expression.getText()));
        });
    });
    if (edits.length) contexts(file, edits, () => true);
    return edits;
}

function isCore(node) {
    const members = new Set(node.members.map((m) => m.name?.getText()));
    return ['gl', 'bindTexture', 'bindOnscreenFramebuffer'].every((key) => members.has(key));
}

// Framebuffer attachments can be absent. Public queries expose that fact,
// while a pass sampling its allocated texture requires it to be present.
function attachments(file, targets, textureTypes, local, edits, useTexture, getters) {
    const frame = (node) => ts.isIdentifier(node) && targets.has(local(node));
    const sample = (n) =>
        ts.isCallExpression(n) &&
        !n.arguments.length &&
        ts.isPropertyAccessExpression(n.expression) &&
        getters.has(n.expression.name.text) &&
        frame(ts.skipOuterExpressions(n.expression.expression));
    const queries = new Set();
    walk(file, (n) => {
        if (!assignment(n) || !ts.isPropertyAccessExpression(n.left) || !ts.isArrowFunction(n.right) || n.right.parameters.length) return;
        const sig = local(n.left)?.type;
        if (!sig || !ts.isFunctionTypeNode(sig)) return;
        const body = n.right.body;
        const values = [];
        if (ts.isBlock(body))
            walk(body, (s) => {
                if (ts.isReturnStatement(s) && s.expression && s.expression.kind !== K.NullKeyword) values.push(s.expression);
            });
        else values.push(body);
        if (!values.length) return;
        if (values.every(frame) && ts.isUnionTypeNode(sig.type)) edits.push(replace(sig.type, 'Framebuffer | null'));
        if (
            sig.type.kind !== K.UnknownKeyword ||
            !values.every((v) => sample(v) || (ts.isIdentifier(v) && local(v)?.initializer && sample(local(v).initializer)))
        )
            return;
        edits.push(replace(sig.type, useTexture() + ' | null | undefined'));
        queries.add(n.left.name.text);
    });
    walk(file, (n) => {
        if (ts.isAsExpression(n) && sample(n.expression) && (ts.isTypeLiteralNode(n.type) || n.type.getText() === 'Texture2D'))
            edits.push(replace(n, n.expression.getText() + '!'));
        if (!ts.isCallExpression(n)) return;
        const callee = ts.skipOuterExpressions(n.expression);
        if (callee === n.expression || !ts.isIdentifier(callee)) return;
        const signature = local(callee)?.type;
        if (!signature || !ts.isFunctionTypeNode(signature)) return;
        const required = n.arguments.filter((a, i) => {
            if (!ts.isCallExpression(a) || !ts.isPropertyAccessExpression(a.expression)) return false;
            const prop = a.expression;
            const type = signature.parameters[i]?.type?.getText();
            if (type !== 'Texture2D' && ![...textureTypes].some((d) => d.name.text === type)) return false;
            return sample(a) || (prop.expression.kind === K.ThisKeyword && queries.has(prop.name.text));
        });
        if (!required.length) return;
        edits.push(replace(n.expression, callee.getText()));
        for (const value of required) edits.push([value.end, value.end, '!']);
    });
}

function effect(file, core, frame, texture, checker, coreApi, getters) {
    const edits = [];
    const imports = new Map();
    function use(name, source) {
        if (
            !file.statements.some(
                (s) => ts.isImportDeclaration(s) && s.importClause?.namedBindings?.elements?.some((e) => e.name.text === name)
            )
        )
            imports.set(name, posix.relative(posix.dirname(path(file)), path(source)).slice(0, -3));
        return name;
    }
    const coreType = file.statements.find((s) => ts.isInterfaceDeclaration(s) && isCore(s));
    if (!coreType) return [];
    const local = (node) => checker.getSymbolAtLocation(node)?.valueDeclaration;
    const coreVar = (node) => local(node)?.type?.getText() === coreType.name.text;
    const calls = new Map();
    const copies = new Map();
    const remove = new Set([coreType]);
    const targets = new Set();
    const textureTypes = new Set();
    const get = (map, key) => {
        if (!map.has(key)) map.set(key, []);
        return map.get(key);
    };
    walk(file, (n) => {
        if ((ts.isTypeLiteralNode(n) && isCore(n)) || (ts.isTypeReferenceNode(n) && n.getText() === coreType.name.text)) {
            edits.push(replace(n, 'typeof ' + use('RT7Core', core)));
        }
        if (assignment(n) && ts.isIdentifier(n.left)) {
            const right = ts.skipOuterExpressions(n.right);
            if (ts.isIdentifier(right)) get(copies, local(right)).push(local(n.left));
            if (ts.isCallExpression(right) && ts.isPropertyAccessExpression(right.expression) && coreVar(right.expression.expression)) {
                const method = coreApi.getProperty(right.expression.name.text);
                if (
                    method &&
                    checker
                        .getTypeOfSymbolAtLocation(method, n)
                        .getCallSignatures()
                        .some((s) => s.getReturnType().getSymbol()?.name === 'Framebuffer')
                ) {
                    targets.add(local(n.left));
                    if (ts.isAsExpression(n.right)) edits.push(replace(n.right, right.getText()));
                }
            }
        }
        if (!ts.isCallExpression(n)) return;
        const target = ts.skipOuterExpressions(n.expression);
        if (ts.isIdentifier(target)) get(calls, local(target)).push(n);
        if (!ts.isPropertyAccessExpression(target)) return;
        if (
            target.name.text === 'set' &&
            n.arguments.length === 4 &&
            n.expression !== target &&
            checker.getTypeAtLocation(target.expression).getNonNullableType().getSymbol()?.name === 'ScreenQuad'
        )
            edits.push(replace(n.expression, target.getText()));
        if (!coreVar(target.expression)) return;
        if (target.name.text === 'bindTexture') {
            const id = n.arguments[1];
            if (id && ts.isCallExpression(id) && ts.isPropertyAccessExpression(id.expression)) {
                const decl = checker.getTypeAtLocation(id.expression.expression).getSymbol()?.declarations?.[0];
                if (decl && decl.getSourceFile() === file && ts.isInterfaceDeclaration(decl) && decl.members.length === 1)
                    textureTypes.add(decl);
            }
        }
        if (target.name.text !== 'bindOnscreenFramebuffer') return;
        if (target !== n.expression) edits.push(replace(n.expression, target.getText()));
        const arg = ts.skipOuterExpressions(n.arguments[0]);
        if (arg !== n.arguments[0]) edits.push(replace(n.arguments[0], arg.getText()));
        if (ts.isIdentifier(arg)) targets.add(local(arg));
    });
    if (!targets.size) return [];
    // Trace the actual framebuffer argument back through each local pass.
    // The interface and the assigned implementation must agree, even when
    // the original call was hidden behind an asserted overload.
    for (const d of targets) {
        if (!d || !d.type || d.getSourceFile() !== file) continue;
        if (ts.isVariableDeclaration(d)) {
            const type = checker.getTypeFromTypeNode(d.type).getNonNullableType().getSymbol()?.declarations?.[0];
            if (type && type.getSourceFile() === file && ts.isInterfaceDeclaration(type)) remove.add(type);
            for (const copy of copies.get(d) ?? []) targets.add(copy);
        }
        const type = use('Framebuffer', frame) + ' | null';
        if (d.type.getText() !== type) edits.push(replace(d.type, type));
        if (!ts.isParameter(d)) continue;
        const fn = d.parent;
        const i = fn.parameters.indexOf(d);
        const slot = ts.isVariableDeclaration(fn.parent) ? fn.parent : assignment(fn.parent) ? local(fn.parent.left) : undefined;
        const signature = slot?.type && ts.isFunctionTypeNode(slot.type) ? slot.type : undefined;
        if (signature?.parameters[i]?.type) edits.push(replace(signature.parameters[i].type, type));
        if (slot)
            for (const call of calls.get(slot) ?? []) {
                const value = call.arguments[i] && ts.skipOuterExpressions(call.arguments[i]);
                if (value && ts.isIdentifier(value)) targets.add(local(value));
            }
        // Rectangle arguments forwarded without being read may be omitted.
        // A pass indexing them itself still needs its full input contract.
        const tail = fn.parameters.slice(i + 1);
        if (tail.length !== 2 || !tail.every((p) => p.type?.getText() === 'number[]' && !p.questionToken)) continue;
        let forwarded = true;
        walk(fn.body, (n) => {
            if (!ts.isIdentifier(n) || !tail.includes(local(n)) || ts.findAncestor(n, ts.isTypeNode)) return;
            if (!ts.isCallExpression(n.parent) || !n.parent.arguments.includes(n)) forwarded = false;
        });
        if (forwarded)
            for (const p of [...tail, ...(signature?.parameters.slice(i + 1) ?? [])])
                if (!p.questionToken) edits.push([p.name.end, p.name.end, '?']);
    }
    targets.delete(undefined);
    attachments(file, targets, textureTypes, local, edits, () => use('Texture2D', texture), getters);
    for (const decl of textureTypes) {
        remove.add(decl);
        walk(file, (n) => {
            if (ts.isTypeReferenceNode(n) && n.typeName.getText() === decl.name.text) edits.push(replace(n, use('Texture2D', texture)));
        });
    }
    for (const decl of remove) edits.push([decl.getFullStart(), decl.end, '']);
    contexts(file, edits, coreVar);
    if (imports.size)
        edits.push([0, 0, [...imports].map(([name, spec]) => 'import type { ' + name + " } from '" + spec + "';\n").join('')]);
    return edits;
}

export function renderEffects(program, files) {
    const checker = program.getTypeChecker();
    const byPath = new Map(files.map((f) => [path(f), f]));
    const groups = [];
    for (const file of files) {
        const name = path(file);
        if (!name.endsWith('/graphics/runetek7/RT7Core.ts')) continue;
        const root = name.slice(0, -'graphics/runetek7/RT7Core.ts'.length);
        const frame = byPath.get(root + 'hal/render/rendertargets/Framebuffer.ts');
        const texture = byPath.get(root + 'hal/render/textures/Texture2D.ts');
        const module = checker.getSymbolAtLocation(file);
        const symbol = module && checker.getExportsOfModule(module).find((s) => s.name === 'RT7Core');
        if (!frame || !texture || !symbol) continue;
        const core = checker.getTypeOfSymbolAtLocation(symbol, file);
        const getters = new Set();
        walk(frame, (n) => {
            if (!ts.isMethodDeclaration(n) || n.body?.statements.length !== 1) return;
            const ret = n.body.statements[0];
            if (!ts.isReturnStatement(ret) || !ret.expression || !ts.isCallExpression(ret.expression)) return;
            const call = ret.expression.expression;
            if (
                ts.isPropertyAccessExpression(call) &&
                call.questionDotToken &&
                ['this.color', 'this.depth'].includes(call.expression.getText())
            )
                getters.add(n.name.getText());
        });
        for (const [key, source] of byPath) {
            let edits;
            if (key.startsWith(root + 'graphics/postprocess/effects/') && source.text.includes('bindOnscreenFramebuffer'))
                edits = effect(source, file, frame, texture, checker, core, getters);
            if (key === root + 'graphics/runetek7/renderer/ScreenQuad.ts' || key === root + 'graphics/runetek7/renderer/QuadBuffers.ts')
                edits = quadTypes(source);
            if (edits?.length) groups.push({ file: source, edits });
        }
    }
    return groups;
}
