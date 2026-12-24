import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assigned = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const own = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
const decl = (c, n) => c.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n)?.valueDeclaration;
const returned = (fn) =>
    ts.isBlock(fn.body)
        ? fn.body.statements.length === 1 && ts.isReturnStatement(fn.body.statements[0])
            ? fn.body.statements[0].expression
            : undefined
        : fn.body;
function resultType(type) {
    if (!type || !ts.isTypeLiteralNode(type) || type.members.length !== 1) return;
    const [m] = type.members;
    if (m.name?.text === 'apply' && m.type && ts.isFunctionTypeNode(m.type) && m.type.type.kind === K.UnknownKeyword) return m.type.type;
}

// Prove both return paths: constructor callback on a miss, or an occupied
// slot from the same stack that receives the released argument.
function pool(checker, cls, get) {
    const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (!ctor || cls.typeParameters || !get.body || get.type?.kind !== K.UnknownKeyword) return;
    const [branch, extra] = get.body.statements;
    if (
        extra ||
        !branch ||
        !ts.isIfStatement(branch) ||
        !ts.isBlock(branch.thenStatement) ||
        !branch.elseStatement ||
        !ts.isBlock(branch.elseStatement)
    )
        return;
    const test = branch.expression;
    if (!ts.isBinaryExpression(test) || test.operatorToken.kind !== K.GreaterThanToken || !own(test.left) || test.right.getText() !== '0')
        return;
    const cursor = decl(checker, test.left);
    const [index, entry, clear] = branch.thenStatement.statements;
    const variable = (s) =>
        s && ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
    const pop = variable(index)?.initializer,
        read = variable(entry)?.initializer;
    if (
        !pop ||
        !ts.isPrefixUnaryExpression(pop) ||
        pop.operator !== K.MinusMinusToken ||
        decl(checker, pop.operand) !== cursor ||
        !read ||
        !ts.isElementAccessExpression(read) ||
        !own(read.expression) ||
        decl(checker, read.argumentExpression) !== variable(index)
    )
        return;
    const data = decl(checker, read.expression),
        last = branch.thenStatement.statements.at(-1);
    if (
        !data?.type ||
        !ts.isArrayTypeNode(data.type) ||
        data.type.elementType.kind !== K.UnknownKeyword ||
        !clear ||
        !ts.isExpressionStatement(clear) ||
        !assigned(clear.expression) ||
        clear.expression.left.getText() !== read.getText() ||
        clear.expression.right.getText() !== 'undefined' ||
        !ts.isReturnStatement(last) ||
        !last.expression ||
        decl(checker, last.expression) !== variable(entry)
    )
        return;
    const miss = branch.elseStatement.statements;
    const create = variable(miss[0])?.initializer;
    if (
        miss.length !== 2 ||
        !ts.isReturnStatement(miss[1]) ||
        !miss[1].expression ||
        decl(checker, miss[1].expression) !== variable(miss[0]) ||
        !create ||
        !ts.isCallExpression(create) ||
        !ts.isPropertyAccessExpression(create.expression) ||
        create.expression.name.text !== 'apply' ||
        !own(create.expression.expression)
    )
        return;
    const field = decl(checker, create.expression.expression);
    const callback = resultType(field?.type);
    if (!callback) return;
    let input,
        release,
        conflict = false;
    walk(cls, (n) => {
        if (!assigned(n)) return;
        if (own(n.left) && decl(checker, n.left) === field) input = decl(checker, n.right);
        if (!ts.isElementAccessExpression(n.left) || decl(checker, n.left.expression) !== data || n === clear.expression) return;
        const i = n.left.argumentExpression,
            param = decl(checker, n.right);
        if (
            !ts.isPostfixUnaryExpression(i) ||
            i.operator !== K.PlusPlusToken ||
            decl(checker, i.operand) !== cursor ||
            !param ||
            !ts.isParameter(param) ||
            param.type?.kind !== K.UnknownKeyword ||
            release
        )
            conflict = true;
        else release = param;
    });
    const result = resultType(input?.type);
    if (conflict || !result || !release || input.parent !== ctor) return;
    const edits = [
        [cls.name.end, cls.name.end, '<T = unknown>'],
        [data.type.getStart(), data.type.end, '(T | undefined)[]'],
        [last.expression.end, last.expression.end, '!']
    ];
    for (const t of [callback, result, release.type, get.type]) edits.push([t.getStart(), t.end, 'T']);
    return { edits, index: ctor.parameters.indexOf(input) };
}

function factory(checker, file, d, pools) {
    const fn = d.initializer;
    if (!ts.isIdentifier(d.name) || !fn || !ts.isArrowFunction(fn) || fn.type) return;
    const call = returned(fn);
    if (!call || !ts.isCallExpression(call)) return;
    const access = raw(call.expression);
    if (!ts.isPropertyAccessExpression(access) || !ts.isIdentifier(access.expression)) return;
    const get = decl(checker, access),
        slot = decl(checker, access.expression);
    if (
        !get ||
        !ts.isMethodDeclaration(get) ||
        !ts.isClassDeclaration(get.parent) ||
        !get.parent.name ||
        !slot ||
        !ts.isVariableDeclaration(slot) ||
        !slot.type ||
        !ts.isTypeReferenceNode(slot.type) ||
        slot.type.typeArguments
    )
        return;
    if (!pools.has(get)) pools.set(get, pool(checker, get.parent, get));
    const shape = pools.get(get);
    if (!shape) return;
    const writes = file.statements.filter(
        (s) => ts.isExpressionStatement(s) && assigned(s.expression) && decl(checker, s.expression.left) === slot
    );
    if (writes.length !== 1) return;
    const init = writes[0].expression.right;
    if (!ts.isNewExpression(init) || !ts.isAsExpression(ts.skipParentheses(init.expression))) return;
    const cast = ts.skipParentheses(init.expression);
    if (!ts.isIntersectionTypeNode(cast.type)) return;
    const overload = cast.type.types.map((t) => (ts.isParenthesizedTypeNode(t) ? t.type : t)).find(ts.isConstructorTypeNode);
    if (
        !overload ||
        !ts.isConstructorTypeNode(overload) ||
        !ts.isTypeReferenceNode(overload.type) ||
        overload.type.typeArguments ||
        checker.getTypeFromTypeNode(overload.type).symbol !== checker.getTypeFromTypeNode(slot.type).symbol
    )
        return;
    const cb = init.arguments?.[shape.index];
    if (!cb || !(ts.isArrowFunction(cb) || ts.isFunctionExpression(cb))) return;
    const made = returned(cb);
    if (!made || !ts.isNewExpression(made)) return;
    const cls = checker.getTypeAtLocation(made).symbol?.valueDeclaration;
    if (!cls || !ts.isClassDeclaration(cls) || cls.getSourceFile() !== file) return;
    const alias = file.statements.find(
        (s) =>
            ts.isTypeAliasDeclaration(s) &&
            ts.isTypeReferenceNode(s.type) &&
            checker.getTypeFromTypeNode(s.type).symbol?.valueDeclaration === cls
    );
    if (!alias || alias.modifiers || alias.typeParameters) return;
    const name = d.name.text;
    const existing = checker.resolveName(name, d, ts.SymbolFlags.Type, false);
    if (existing?.declarations?.some((n) => n.getSourceFile() === file && n !== alias)) return;
    const edits = [
        [slot.type.end, slot.type.end, '<' + name + '>'],
        [overload.type.end, overload.type.end, '<' + name + '>'],
        [alias.getStart(), alias.getStart(), 'export ']
    ];
    walk(file, (n) => {
        if (ts.isIdentifier(n) && n.text === alias.name.text && checker.getSymbolAtLocation(n) === checker.getSymbolAtLocation(alias.name))
            edits.push([n.getStart(), n.end, name]);
    });
    return { file, edits, producer: d, item: checker.getTypeAtLocation(cls) };
}

function consumers(checker, files, changes) {
    const offers = new Map(changes.map((c) => [c.producer, c]));
    if (!offers.size) return;
    const writes = new Map(),
        uses = [],
        values = new Map(),
        groups = new Map(),
        edits = new Map();
    const group = (file) => {
        if (!groups.has(file)) groups.set(file, { file, edits: [], dependencies: [] });
        return groups.get(file);
    };
    const replace = (t, text) => {
        if (edits.has(t)) return;
        const edit = [t.getStart(), t.end, text];
        const overlaps = ([a, b]) => a < edit[1] && b > edit[0];
        if (group(t.getSourceFile()).edits.some(overlaps) || changes.some((g) => g.file === t.getSourceFile() && g.edits.some(overlaps)))
            return;
        edits.set(t, edit);
        group(t.getSourceFile()).edits.push(edit);
    };
    const lookup = (n) => {
        n = raw(n);
        if (!ts.isCallExpression(n)) return values.get(decl(checker, n));
        const target = raw(n.expression);
        if (!ts.isIdentifier(target)) return;
        const symbol = checker.getSymbolAtLocation(target);
        const offer = offers.get((symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)?.valueDeclaration);
        return offer && { item: offer.item, name: target.text };
    };
    for (const file of files)
        walk(file, (n) => {
            if (ts.isVariableDeclaration(n) && n.parent.flags & ts.NodeFlags.Const && n.initializer && ts.isCallExpression(n.initializer)) {
                const v = lookup(n.initializer);
                if (v) values.set(n, v);
            }
            if (assigned(n) && own(n.left)) {
                const d = decl(checker, n.left);
                if (!d?.type || !ts.isPropertyDeclaration(d)) return;
                if (!writes.has(d)) writes.set(d, []);
                writes.get(d).push(n.right);
            }
            if (ts.isAsExpression(n)) uses.push(n);
        });
    const vector = (t) => {
        const name = t?.getNonNullableType()?.symbol?.name;
        if (name && /^(?:Float|Uint|Int)\d+Array$/.test(name)) return name;
    };
    const outer = (n) => {
        while (ts.isParenthesizedExpression(n.parent)) n = n.parent;
        return n;
    };
    const literal = (t) => (ts.isUnionTypeNode(t) ? t.types.find(ts.isTypeLiteralNode) : ts.isTypeLiteralNode(t) ? t : undefined);
    const member = (v, m) => m.name && ts.isIdentifier(m.name) && checker.getTypeOfPropertyOfType(v.item, m.name.text);
    // The concrete implementation distinguishes vector properties and
    // vector-returning methods from ordinary arrays inferred via indexing.
    const projection = (v, m) => {
        if (!m.type || !m.name || !ts.isIdentifier(m.name)) return;
        const actual = member(v, m);
        const method = ts.isFunctionTypeNode(m.type);
        const target = method ? m.type.type : m.type;
        if (!checker.isArrayType(checker.getTypeFromTypeNode(target))) return;
        const view = vector(method ? actual?.getCallSignatures()[0]?.getReturnType() : actual);
        if (view) return { target, view };
    };
    const counterparts = new Map();
    const key = (t) => t.getText().replace(/\s+/g, '');
    function project(v, t) {
        for (const m of t.members) {
            const p = projection(v, m);
            if (!p) continue;

            replace(p.target, p.view);
        }
    }
    // A field can inherit the factory's result only if every write is a
    // product from that factory or a nullish initializer. Propagate this
    // fact through transparent getters as well.
    for (const [d, rhs] of writes) {
        if (d.initializer) rhs.push(d.initializer);
        if (rhs.some((r) => r.getSourceFile() !== d.getSourceFile())) continue;
        const calls = rhs.filter((r) => ts.isCallExpression(raw(r)));
        const v = calls.length && lookup(calls[0]);
        if (!v || calls.some((r) => lookup(r)?.item !== v.item)) continue;
        const nil = rhs.some((r) => r.kind === K.NullKeyword);
        const empty = rhs.some((r) => r.getText() === 'undefined');
        if (rhs.some((r) => r.kind !== K.NullKeyword && r.getText() !== 'undefined' && !calls.includes(r))) continue;
        const text = v.name + (nil ? ' | null' : '') + (empty ? ' | undefined' : '');
        if (d.type.kind === K.UnknownKeyword) {
            replace(d.type, text);
            for (const m of d.parent.members)
                if (ts.isMethodDeclaration(m) && m.body && m.type?.kind === K.UnknownKeyword) {
                    const r = returned(m);
                    if (r && own(r) && decl(checker, r) === d) replace(m.type, text);
                }
            continue;
        }
        const t = literal(d.type);
        if (!t) continue;
        if (t.members.some((m) => projection(v, m))) {
            project(v, t);
            for (const r of calls)
                if (ts.isAsExpression(r) && literal(r.type)) {
                    const shape = literal(r.type);
                    project(v, shape);
                    for (const m of shape.members) {
                        const source = t.members.find((p) => p.name?.text === m.name?.text);
                        if (!source?.type || !ts.isFunctionTypeNode(source.type) || !m.type || !ts.isFunctionTypeNode(m.type)) continue;
                        for (const [i, p] of m.type.parameters.entries()) {
                            const original = source.type.parameters[i]?.type;
                            if (p.type && ts.isTypeLiteralNode(p.type) && original && ts.isTypeReferenceNode(original))
                                replace(p.type, original.getText());
                        }
                    }
                }
        } else if (t.members.every((m) => m.name && member(v, m))) {
            replace(d.type, text);
            for (const r of calls) if (ts.isAsExpression(r)) replace(r, r.expression.getText());
            for (const m of t.members) {
                if (!m.type || !ts.isFunctionTypeNode(m.type)) continue;
                const method = member(v, m)?.getCallSignatures()[0]?.declaration;
                if (!method || !ts.isMethodDeclaration(method)) continue;
                for (const [i, p] of m.type.parameters.entries()) {
                    const target = method.parameters[i]?.type;
                    const view = p.type && vector(checker.getTypeFromTypeNode(p.type));
                    if (target && ts.isArrayTypeNode(target) && target.elementType.kind === K.NumberKeyword && view)
                        replace(target, 'number[] | ' + view);
                }
            }
        }
    }
    // Follow the same objects through aliases. A vector passed to a factory
    // is not the result of constructing the object that owns the vector.
    for (const n of uses) {
        if (edits.has(n)) continue;
        const v = lookup(n.expression);
        const parent = outer(n).parent;
        if (v) {
            const shape = literal(n.type);
            if (shape) {
                project(v, shape);
                if (ts.isCallExpression(parent)) {
                    const sig = checker.getResolvedSignature(parent)?.declaration;
                    const i = parent.arguments.indexOf(outer(n));
                    const param = sig?.parameters[i];
                    if (
                        param?.type &&
                        ts.isTypeLiteralNode(param.type) &&
                        key(shape) === key(param.type) &&
                        !sig.getSourceFile().isDeclarationFile
                    ) {
                        project(v, param.type);
                        counterparts.set(param, v);
                    }
                }
                if (shape.members.length === 1 && ts.isPropertyAccessExpression(parent)) {
                    const [m] = shape.members;
                    if (
                        m.type &&
                        ts.isFunctionTypeNode(m.type) &&
                        m.type.parameters.some(
                            (p) =>
                                p.type &&
                                ts.isUnionTypeNode(p.type) &&
                                p.type.types.some((t) => ts.isTypeLiteralNode(t) && !t.members.length)
                        ) &&
                        member(v, m)?.getCallSignatures().length
                    ) {
                        const arrow = m.type.getChildren().find((token) => token.kind === K.EqualsGreaterThanToken);
                        if (!arrow) continue;
                        replace(
                            m,
                            m.name.getText() +
                                m.type.getSourceFile().text.slice(m.type.getStart(), arrow.getStart()) +
                                ': ' +
                                m.type.type.getText()
                        );
                    }
                }
            } else if (
                assigned(parent) &&
                ts.isIdentifier(parent.left) &&
                checker.getTypeFromTypeNode(n.type).getNumberIndexType() &&
                !v.item.getNumberIndexType()
            ) {
                const d = decl(checker, parent.left);
                if (d && ts.isVariableDeclaration(d) && !d.type && d.initializer) {
                    const type = vector(checker.getTypeAtLocation(d.initializer));
                    if (type) {
                        replace(d.name, d.name.getText() + ': ' + v.name + ' | ' + type);
                        replace(n, n.expression.getText());
                    }
                }
            }
        }
        // A forwarded method may have inferred its parameter solely from
        // the empty state of a field. Use the product's actual contract.
        if (!ts.isCallExpression(parent) || !ts.isFunctionTypeNode(n.type)) continue;
        const fn = decl(checker, raw(n.expression));
        if (!fn || !ts.isMethodDeclaration(fn)) continue;
        for (const [i, arg] of parent.arguments.entries()) {
            const value = values.get(decl(checker, arg));
            const type = fn.parameters[i]?.type;
            if (!value || !type || !ts.isTypeLiteralNode(type)) continue;
            for (const m of type.members) {
                if (!m.type || !ts.isFunctionTypeNode(m.type)) continue;
                const target = member(value, m)?.getCallSignatures()[0]?.declaration;
                if (!target) continue;
                for (const [j, p] of m.type.parameters.entries()) {
                    if (p.type?.kind !== K.UndefinedKeyword) continue;
                    const input = target.parameters[j]?.type;
                    if (!input || !ts.isTypeReferenceNode(input)) continue;
                    const owner = checker.getTypeFromTypeNode(input).symbol?.declarations?.[0];
                    if (!owner || !ts.isInterfaceDeclaration(owner) || !owner.modifiers?.some((m) => m.kind === K.ExportKeyword)) continue;
                    const file = m.getSourceFile(),
                        name = owner.name.text;
                    let path = relative(dirname(file.fileName), owner.getSourceFile().fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
                    if (!path.startsWith('.')) path = './' + path;
                    if (file.locals?.has(name) && checker.resolveName(name, m, ts.SymbolFlags.Type, false)?.declarations?.[0] !== owner)
                        continue;
                    if (!file.locals?.has(name)) group(file).dependencies.push({ path, name });
                    // Include declarations of this same forwarded method on
                    // child records, not every method on the enclosing class.
                    walk(fn.parent, (node) => {
                        const parameter = node.parent?.parent;
                        if (!parameter || !ts.isParameter(parameter)) return;
                        const owner = parameter.parent;
                        if (owner.parameters[i] !== parameter || (owner !== fn && owner.parent?.name?.text !== fn.name.text)) return;
                        if (
                            ts.isPropertySignature(node) &&
                            node.name?.text === m.name?.text &&
                            node.type &&
                            ts.isFunctionTypeNode(node.type)
                        ) {
                            const t = node.type.parameters[j]?.type;
                            if (t?.kind === K.UndefinedKeyword) replace(t, name);
                        }
                    });
                }
            }
        }
    }
    // Keep the corresponding call and parameter types in agreement.
    // Resolve the actual signature for each call. Repeated shapes elsewhere
    // in the same module can describe unrelated, ordinary arrays.
    for (const [param, v] of counterparts) {
        const fn = param.parent,
            i = fn.parameters.indexOf(param),
            owner = fn.parent;
        const counterpart = (t) => {
            if (t && ts.isTypeLiteralNode(t) && key(t) === key(param.type)) project(v, t);
        };
        if (ts.isPropertyDeclaration(owner))
            walk(owner.parent, (n) => {
                if (assigned(n) && own(n.left) && decl(checker, n.left) === owner && ts.isArrowFunction(n.right))
                    counterpart(n.right.parameters[i]?.type);
            });
        const nested = ts.findAncestor(fn, ts.isParameter);
        const root = nested && nested.type && ts.isTypeLiteralNode(nested.type) ? nested : param;
        const index = root.parent.parameters.indexOf(root);
        for (const use of uses) {
            const parent = outer(use).parent;
            if (
                !ts.isCallExpression(parent) ||
                parent.arguments[index] !== outer(use) ||
                checker.getResolvedSignature(parent)?.declaration !== root.parent
            )
                continue;
            if (root === param) counterpart(use.type);
            else if (key(root.type) === key(use.type))
                walk(use.type, (t) => {
                    if (ts.isTypeLiteralNode(t) && ts.isParameter(t.parent) && t.parent.parent.parent?.name?.text === fn.parent?.name?.text)
                        counterpart(t);
                });
        }
    }
    changes.push(...groups.values());
}

export function pooledResults(program, files) {
    const checker = program.getTypeChecker(),
        pools = new Map(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        for (const s of file.statements)
            if (ts.isVariableStatement(s) && ts.getCombinedModifierFlags(s) & ts.ModifierFlags.Export)
                for (const d of s.declarationList.declarations) {
                    const group = factory(checker, file, d, pools);
                    if (group && !changes.some((c) => c.item === group.item)) changes.push(group);
                }
    }
    consumers(checker, files, changes);
    for (const [method, shape] of pools) if (shape) changes.push({ file: method.getSourceFile(), edits: shape.edits, proven: true });
    return changes;
}
