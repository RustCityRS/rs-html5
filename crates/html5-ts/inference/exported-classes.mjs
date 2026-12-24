import { K, ts, walk } from './compiler.mjs';

const exported = (n) => !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Export);
const callable = (n) => ts.isArrowFunction(n) || ts.isFunctionExpression(n);

// A public constructor alias may be observed through an import cycle. Only
// advance its initialization across deferred functions and local prototype
// installation. Keep the class, its static initialization and all statements
// in place.
function numericConstant(n, checker) {
    if (ts.isNumericLiteral(n)) return true;
    if (!ts.isCallExpression(n) || n.arguments.length !== 2 || !n.arguments.every(ts.isNumericLiteral)) return false;
    const fn = n.expression;
    if (!ts.isPropertyAccessExpression(fn) || !ts.isIdentifier(fn.expression) || fn.expression.text !== 'Math' || fn.name.text !== 'pow')
        return false;
    return checker.getSymbolAtLocation(fn.expression)?.declarations?.every((d) => d.getSourceFile().isDeclarationFile);
}

function deferred(s, checker) {
    if (ts.isFunctionDeclaration(s) || ts.isTypeAliasDeclaration(s) || ts.isInterfaceDeclaration(s)) return true;
    if (ts.isVariableStatement(s))
        return s.declarationList.declarations.every(
            (d) => ts.isIdentifier(d.name) && (!d.initializer || callable(d.initializer) || numericConstant(d.initializer, checker))
        );
    if (ts.isExpressionStatement(s)) {
        const e = s.expression;
        if (!ts.isBinaryExpression(e) || e.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(e.left) || !callable(e.right))
            return false;
        const d = checker.getSymbolAtLocation(e.left)?.valueDeclaration;
        return d && ts.isVariableDeclaration(d) && d.getSourceFile() === s.getSourceFile();
    }
    if (!ts.isClassDeclaration(s) || s.modifiers || s.heritageClauses) return false;
    for (const m of s.members) {
        if ((m.name && ts.isComputedPropertyName(m.name)) || ts.getDecorators(m)?.length) return false;
        if (ts.isPropertyDeclaration(m) && m.initializer && ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static) return false;
        if (ts.isClassStaticBlockDeclaration(m)) {
            let safe = true;
            walk(m.body, (n) => {
                if (
                    ts.isNewExpression(n) ||
                    ts.isAwaitExpression(n) ||
                    ts.isThrowStatement(n) ||
                    (ts.isBinaryExpression(n) && ts.isAssignmentOperator(n.operatorToken.kind))
                )
                    safe = false;
                if (
                    ts.isCallExpression(n) &&
                    ![
                        'Object.setPrototypeOf',
                        'Object.getOwnPropertyNames',
                        'Object.getOwnPropertyDescriptors',
                        'Object.entries',
                        'Object.defineProperty',
                        'Reflect.deleteProperty'
                    ].includes(n.expression.getText())
                )
                    safe = false;
            });
            if (!safe) return false;
        }
    }
    return true;
}

function signature(checker, impl, annotation) {
    if (ts.isConstructorTypeNode(annotation)) return annotation;
    if (!ts.isTypeLiteralNode(annotation)) return;
    const [ctor, more] = annotation.members.filter(ts.isConstructSignatureDeclaration);
    if (!ctor || more) return;
    const actual = checker.getTypeAtLocation(impl);
    for (const m of annotation.members) {
        if (m === ctor) continue;
        if (!ts.isPropertySignature(m) || !ts.isIdentifier(m.name) || !m.type) return;
        const value = checker.getTypeOfPropertyOfType(actual, m.name.text);
        if (!value || !checker.isTypeAssignableTo(value, checker.getTypeAtLocation(m))) return;
    }
    return ctor;
}

// Preserve mapping comments once, even when the type, class and export
// each had a copy. Leave unrelated comments where they were written.
function mapping(file, statement) {
    const ranges = ts.getLeadingCommentRanges(file.text, statement.pos) ?? [];
    const last = ranges.at(-1);
    if (last) {
        const text = file.text.slice(last.pos, last.end);
        if (/^\/\/\s*\d+\s+obf:/.test(text)) return { text, start: last.pos };
    }
}

function forwarding(checker, fn) {
    if (!callable(fn) || !ts.isBlock(fn.body) || fn.modifiers || fn.asteriskToken || fn.typeParameters || fn.body.statements.length !== 1)
        return;
    const ret = fn.body.statements[0];
    const call = ts.isReturnStatement(ret) && ret.expression;
    if (
        !call ||
        !ts.isNewExpression(call) ||
        !ts.isIdentifier(call.expression) ||
        call.typeArguments ||
        call.arguments?.length !== fn.parameters.length
    )
        return;
    if (!call.arguments.every((arg, i) => ts.isIdentifier(arg) && checker.getSymbolAtLocation(arg)?.valueDeclaration === fn.parameters[i]))
        return;
    return call.expression;
}

// The promoted constructor gets its public class name. Leave an internal
// name intact when a consumer inspects it, including via a renamed import.
function reflectedNames(checker, files) {
    const seen = new Set();
    for (const file of files) {
        if (!file.text.includes('name') && !file.text.includes('toString')) continue;
        walk(file, (node) => {
            const key = ts.isPropertyAccessExpression(node)
                ? node.name.text
                : ts.isElementAccessExpression(node) && ts.isStringLiteral(node.argumentExpression)
                  ? node.argumentExpression.text
                  : undefined;
            if (key !== 'name' && key !== 'toString') return;
            const receiver = ts.skipOuterExpressions(node.expression);
            let symbol = checker.getSymbolAtLocation(receiver);
            if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            if (symbol) seen.add(symbol);
            if (ts.isPropertyAccessExpression(receiver) && receiver.name.text === 'constructor') {
                seen.add(checker.getTypeAtLocation(receiver.expression).getNonNullableType().getSymbol());
            }
            if (receiver.kind === K.ThisKeyword || ts.isMetaProperty(receiver)) {
                const owner = ts.findAncestor(receiver, ts.isClassDeclaration);
                if (
                    owner?.name &&
                    (ts.isMetaProperty(receiver) ||
                        ts.findAncestor(
                            receiver,
                            (n) =>
                                ts.isClassStaticBlockDeclaration(n) ||
                                (ts.isClassElement(n) && !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Static))
                        ))
                )
                    seen.add(checker.getSymbolAtLocation(owner.name));
            }
        });
    }
    return seen;
}

// A callable export can also have methods installed by assignment. Lift
// only a contiguous installation with one arrow per declared property.
// Static fields preserve enumeration and the order of the original writes.
function installedMethods(file, statement, alias, cls, checker, edits) {
    const type = alias.initializer.type;
    if (!ts.isIntersectionTypeNode(type) || type.types.length !== 2) return;
    const [call, record] = type.types;
    if (!ts.isParenthesizedTypeNode(call) || !ts.isFunctionTypeNode(call.type) || !ts.isTypeLiteralNode(record)) return;
    const index = file.statements.indexOf(statement);
    const fields = new Map();
    for (const m of record.members) {
        if (
            !ts.isPropertySignature(m) ||
            !ts.isIdentifier(m.name) ||
            !m.type ||
            !ts.isFunctionTypeNode(m.type) ||
            m.questionToken ||
            m.modifiers
        )
            return;
        const key = m.name.text;
        if (
            ['prototype', 'name', 'length', 'caller', 'arguments', 'constructor', '__proto__'].includes(key) ||
            fields.has(key) ||
            checker.getTypeAtLocation(cls.name).getProperty(key)
        )
            return;
        fields.set(key, m);
    }
    const names = new Set();
    const members = [];
    for (let i = 1; i <= fields.size; i++) {
        const stmt = file.statements[index + i];
        if (!stmt || !ts.isExpressionStatement(stmt)) return;
        const e = stmt.expression;
        if (
            !ts.isBinaryExpression(e) ||
            e.operatorToken.kind !== K.EqualsToken ||
            !ts.isPropertyAccessExpression(e.left) ||
            !ts.isIdentifier(e.left.expression) ||
            checker.getSymbolAtLocation(e.left.expression)?.valueDeclaration !== alias ||
            !ts.isArrowFunction(e.right)
        )
            return;
        const key = e.left.name.text;
        const member = fields.get(key);
        if (!member || names.has(key)) return;
        let unsafe = false;
        walk(e.right, (n) => {
            if (
                n.kind === K.ThisKeyword ||
                n.kind === K.SuperKeyword ||
                ts.isMetaProperty(n) ||
                (ts.isIdentifier(n) && (n.text === 'arguments' || n.text === cls.name.text))
            )
                unsafe = true;
        });
        if (unsafe) return;
        const note = mapping(file, stmt);
        const comments = new Set([mapping(file, member)?.text, note?.text].filter(Boolean));
        members.push(...comments, 'static ' + key + ': ' + member.type.getText() + ' = ' + e.right.getText() + ';');
        edits.push([note?.start ?? stmt.getStart(), stmt.end, '']);
        names.add(key);
    }
    if (!names.size) return;
    edits.push([cls.members.end, cls.members.end, '\n' + members.join('\n') + '\n']);
    return names;
}

const installed = (init) => ts.isAsExpression(init) && callable(ts.skipParentheses(init.expression));

function fold(checker, file, statement, alias, reflected) {
    const init = installed(alias.initializer) ? ts.skipParentheses(alias.initializer.expression) : alias.initializer;
    const factory = callable(init);
    const implementation = factory ? forwarding(checker, init) : ts.skipParentheses(init.expression);
    if (!implementation || !ts.isIdentifier(implementation)) return;
    const symbol = checker.getSymbolAtLocation(implementation);
    const cls = symbol?.valueDeclaration;
    if (
        !cls ||
        !ts.isClassDeclaration(cls) ||
        !cls.name ||
        cls.parent !== file ||
        cls.modifiers ||
        cls.typeParameters ||
        symbol.declarations.length !== 1 ||
        cls.end > statement.pos
    )
        return;
    const exposed = checker.getSymbolAtLocation(alias.name);
    if (reflected.has(symbol) || reflected.has(exposed)) return;
    const type = exposed?.declarations?.find(ts.isTypeAliasDeclaration);
    if (
        !type ||
        type.parent !== file ||
        !exported(type) ||
        type.typeParameters ||
        exposed.declarations.length !== 2 ||
        !ts.isTypeReferenceNode(type.type) ||
        checker.getSymbolAtLocation(type.type.typeName) !== symbol
    )
        return;
    const api = factory ? init : signature(checker, implementation, init.type);
    if (
        !api ||
        api.typeParameters ||
        (!factory && !api.type) ||
        (api.type && (!ts.isTypeReferenceNode(api.type) || checker.getTypeAtLocation(api.type) !== checker.getDeclaredTypeOfSymbol(symbol)))
    )
        return;
    const [ctor, more] = cls.members.filter(ts.isConstructorDeclaration);
    if (!ctor?.body || more || ctor.modifiers || ctor.parameters.length !== api.parameters.length) return;
    if (file.statements.some((s) => s.pos >= cls.end && s.end <= statement.pos && !deferred(s, checker))) return;
    const edits = [];
    let methods;
    if (init !== alias.initializer) {
        methods = installedMethods(file, statement, alias, cls, checker, edits);
        if (!methods) return;
    }
    const replaced = new Set();
    for (const [i, p] of ctor.parameters.entries()) {
        const q = api.parameters[i];
        if (
            !p.type ||
            !q.type ||
            !ts.isIdentifier(p.name) ||
            !ts.isIdentifier(q.name) ||
            p.modifiers ||
            p.dotDotDotToken ||
            q.dotDotDotToken ||
            p.initializer ||
            q.initializer ||
            (!p.questionToken && q.questionToken)
        )
            return;
        if (!methods && p.questionToken && !q.questionToken) edits.push([p.questionToken.getStart(), p.questionToken.end, '']);
        const self = checker.getTypeFromTypeNode(p.type),
            visible = checker.getTypeFromTypeNode(q.type);
        if (!checker.isTypeAssignableTo(self, visible)) {
            if (!checker.isTypeAssignableTo(visible, self) || visible.flags & ts.TypeFlags.Any) return;
            edits.push([p.type.getStart(), p.type.end, q.type.getText()]);
            replaced.add(p.type);
        }
    }
    const name = alias.name.text;
    let unsafe = false;
    if (factory)
        walk(ctor.body, (n) => {
            if (ts.isIdentifier(n) && n.text === 'arguments') unsafe = true;
        });
    walk(file, (id) => {
        if (
            unsafe ||
            !ts.isIdentifier(id) ||
            id === cls.name ||
            (id.pos >= statement.pos && id.end <= statement.end) ||
            (id.pos >= type.pos && id.end <= type.end)
        )
            return;
        if (id.text !== name && id.text !== implementation.text) return;
        const p = id.parent;
        const short = ts.isShorthandPropertyAssignment(p);
        const resolved = short ? checker.getShorthandAssignmentValueSymbol(p) : checker.getSymbolAtLocation(id);
        if (resolved !== symbol && resolved !== exposed) return;
        if (resolved === exposed) {
            if (id.end <= statement.pos && !ts.findAncestor(id, (n) => ts.isTypeNode(n) || ts.isFunctionLike(n))) unsafe = true;
            return;
        }
        if (ts.findAncestor(id, (n) => replaced.has(n))) return;
        const dest = checker.resolveName(name, id, ts.SymbolFlags.Value | ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
        if (!dest || checker.getExportSymbolOfSymbol(dest) !== exposed || ts.isAssignmentTarget(id)) unsafe = true;
        else edits.push([id.getStart(), id.end, short ? id.text + ': ' + name : name]);
    });
    if (unsafe) return;
    const comments = new Set();
    for (const node of [type, statement]) {
        const note = mapping(file, node);
        if (note) comments.add(note.text);
        edits.push([note?.start ?? node.getStart(), node.end, '']);
    }
    comments.delete(mapping(file, cls)?.text);
    const prefix = [...comments].map((s) => s + '\n').join('');
    edits.push([cls.getStart(), cls.name.end, prefix + 'export class ' + name]);
    return { file, edits, methods, parameters: methods ? ctor.parameters : api.parameters };
}

// A constructor assertion returning unknown also hid writes to a collection
// behind asserted receiver types. Include a second observed input only if
// the entire method stores the parameter in untyped array slots.
function storesOnly(checker, method, param) {
    let stored = false,
        unsafe = false;
    walk(method.body, (id) => {
        if (!ts.isIdentifier(id) || checker.getSymbolAtLocation(id)?.valueDeclaration !== param) return;
        const p = id.parent;
        let target;
        if (
            ts.isCallExpression(p) &&
            p.arguments.length === 1 &&
            p.arguments[0] === id &&
            ts.isPropertyAccessExpression(p.expression) &&
            p.expression.name.text === 'push'
        )
            target = p.expression.expression;
        if (ts.isBinaryExpression(p) && p.right === id && p.operatorToken.kind === K.EqualsToken && ts.isElementAccessExpression(p.left))
            target = p.left.expression;
        const type = target && checker.getTypeAtLocation(target);
        if (!type || !checker.isArrayType(type) || type.getNumberIndexType() !== checker.getUnknownType()) unsafe = true;
        else stored = true;
    });
    return stored && !unsafe;
}

function collectionInputs(program, checker, factories, sites, stores, reads) {
    const extras = new Map();
    for (const [field, call] of reads) {
        const decl = stores.get(field);
        if (!sites.has(decl)) continue;
        const instance = checker.getTypeAtLocation(ts.skipOuterExpressions(decl.initializer).body.statements[0].expression);
        const method = instance.getProperty(call.expression.name.text)?.valueDeclaration;
        if (
            !method ||
            !ts.isMethodDeclaration(method) ||
            !method.body ||
            method.getSourceFile() !== decl.getSourceFile() ||
            method.parameters.length !== 1
        )
            continue;
        const param = method.parameters[0];
        if (!param.type || !ts.isTypeReferenceNode(param.type) || param.dotDotDotToken) continue;
        const input = checker.getTypeAtLocation(ts.skipOuterExpressions(call.arguments[0]));
        if (checker.isTypeAssignableTo(input, checker.getTypeAtLocation(param))) continue;
        const symbol = input.getSymbol();
        if (
            !symbol?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile())) ||
            checker.getDeclaredTypeOfSymbol(symbol) !== input ||
            checker.resolveName(symbol.name, param, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol
        )
            continue;
        if (!storesOnly(checker, method, param)) continue;
        if (!extras.has(param)) extras.set(param, { decl, names: new Set() });
        extras.get(param).names.add(symbol.name);
    }
    for (const [p, { decl, names }] of extras)
        factories.get(decl).edits.push([p.type.end, p.type.end, ' | ' + [...names].sort().join(' | ')]);
}

// Some consumers invoke a positional forwarding function with new, others
// call it directly. Convert the complete set together. A value escape could
// hand a callback to code that still expects a callable function.
function callers(program, checker, files, candidates) {
    const sites = new Map([...candidates.keys()].map((d) => [d, []]));
    const stores = new Map(),
        reads = [];
    const names = new Set([...sites.keys()].map((d) => d.name.text));
    for (const file of files) {
        for (const stmt of file.statements) {
            if (!ts.isImportDeclaration(stmt)) continue;
            const bindings = stmt.importClause?.namedBindings;
            if (bindings && ts.isNamespaceImport(bindings)) {
                const source = checker.getSymbolAtLocation(stmt.moduleSpecifier)?.valueDeclaration;
                for (const d of sites.keys()) if (source === d.getSourceFile()) sites.delete(d);
            }
            for (const spec of bindings?.elements ?? [])
                if (spec.propertyName && names.has(spec.propertyName.text)) names.add(spec.name.text);
        }
        walk(file, (id) => {
            if (ts.isCallExpression(id) && id.arguments.length === 1 && ts.isPropertyAccessExpression(id.expression)) {
                const receiver = ts.skipParentheses(id.expression.expression);
                if (
                    ts.isAsExpression(receiver) &&
                    ts.isPropertyAccessExpression(receiver.expression) &&
                    ts.isPrivateIdentifier(receiver.expression.name)
                ) {
                    const field = checker.getSymbolAtLocation(receiver.expression.name)?.valueDeclaration;
                    if (field) reads.push([field, id]);
                }
            }
            if (!ts.isIdentifier(id) || !names.has(id.text)) return;
            const parent = id.parent;
            if (ts.isImportSpecifier(parent) || ts.isTypeAliasDeclaration(parent) || ts.isTypeReferenceNode(parent)) return;
            let symbol = ts.isShorthandPropertyAssignment(parent)
                ? checker.getShorthandAssignmentValueSymbol(parent)
                : checker.getSymbolAtLocation(id);
            if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            const decl = symbol?.valueDeclaration;
            const edits = sites.get(decl);
            if (!edits || decl.name === id) return;
            if (ts.isTypeQueryNode(parent) && ts.findAncestor(id, ts.isAsExpression)) return;
            if (ts.isQualifiedName(parent) && parent.left === id && candidates.get(decl).methods?.has(parent.right.text)) return;
            let expr = id;
            while (ts.isParenthesizedExpression(expr.parent) || (ts.isAsExpression(expr.parent) && expr.parent.expression === expr))
                expr = expr.parent;
            const call = expr.parent;
            if (ts.isPropertyAccessExpression(call) && call.expression === expr && candidates.get(decl).methods?.has(call.name.text))
                return;
            const params = candidates.get(decl).parameters;
            const args = ts.isNewExpression(call) || ts.isCallExpression(call) ? call.arguments : undefined;
            if (
                !args ||
                call.expression !== expr ||
                call.questionDotToken ||
                call.typeArguments ||
                args.some(ts.isSpreadElement) ||
                args.length > params.length ||
                !args.every((arg, i) => checker.isTypeAssignableTo(checker.getTypeAtLocation(arg), checker.getTypeAtLocation(params[i])))
            ) {
                sites.delete(decl);
                return;
            }
            const p = call.parent;
            if (
                ts.isBinaryExpression(p) &&
                p.right === call &&
                p.operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(p.left) &&
                ts.isPrivateIdentifier(p.left.name)
            ) {
                const field = checker.getSymbolAtLocation(p.left.name)?.valueDeclaration;
                if (field) stores.set(field, stores.has(field) && stores.get(field) !== decl ? undefined : decl);
            }
            edits.push({ file, edits: [[expr.getStart(), expr.end, (ts.isCallExpression(call) ? 'new ' : '') + id.text]] });
        });
    }
    collectionInputs(program, checker, candidates, sites, stores, reads);
    return sites;
}

function classes(program, files, eligible) {
    const checker = program.getTypeChecker();
    const groups = [];
    const factories = new Map();
    let reflected;
    for (const file of files) {
        if (!file.text.includes('export type ')) continue;
        for (const s of file.statements) {
            if (!ts.isVariableStatement(s) || !exported(s) || !(s.declarationList.flags & ts.NodeFlags.Const)) continue;
            const [alias, more] = s.declarationList.declarations;
            if (more || alias.type || !ts.isIdentifier(alias.name) || !alias.initializer || !eligible(alias.initializer)) continue;
            if (!file.statements.some(ts.isTypeAliasDeclaration)) continue;
            reflected ??= reflectedNames(checker, files);
            const group = fold(checker, file, s, alias, reflected);
            if (!group) continue;
            if (callable(alias.initializer) || group.methods) factories.set(alias, group);
            else groups.push(group);
        }
    }
    if (factories.size)
        for (const [decl, sites] of callers(program, checker, files, factories)) {
            if (sites.length) groups.push(factories.get(decl), ...sites);
        }
    return groups;
}

export function exportedClasses(program, files) {
    return classes(program, files, (n) => ts.isAsExpression(n) && !installed(n));
}

export function forwardingClasses(program, files) {
    return classes(program, files, (n) => callable(n) || installed(n));
}

// A message can supply constructor data directly or by indexing an
// array of payloads. Only trace inputs with a single, local origin. Both
// the forwarding function and the real constructor must agree on the
// native buffer parameter. Preserve checks on a nullable message value.
function messageInputs(file, checker, program, uses) {
    const sources = new Map(),
        reads = new Map();
    const declaration = (n) => checker.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n)?.valueDeclaration;
    const store = (decl, value) => {
        if (decl) sources.set(decl, sources.has(decl) ? undefined : value);
    };
    walk(file, (n) => {
        if (ts.isVariableDeclaration(n) && n.initializer) store(n, n.initializer);
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && ts.isIdentifier(n.left))
            store(declaration(n.left), n.right);
        if (!ts.isIdentifier(n) || (n === n.parent.name && !ts.isPropertyAccessExpression(n.parent))) return;
        const decl = declaration(n);
        if (!decl || decl.getSourceFile() !== file || (!ts.isPropertySignature(decl) && !ts.isVariableDeclaration(decl))) return;
        if (!reads.has(decl)) reads.set(decl, []);
        reads.get(decl).push(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n ? n.parent : n);
    });
    const changes = new Map();
    for (const arg of uses) {
        const array = ts.isElementAccessExpression(arg);
        const value = array ? arg.expression : arg;
        if (!ts.isIdentifier(value) && !ts.isPropertyAccessExpression(value)) continue;
        const decl = declaration(value);
        if (!decl) continue;
        const slots = new Set(),
            allowed = new Set([value]);
        let field = decl;
        while (field && ts.isVariableDeclaration(field) && !slots.has(field)) {
            slots.add(field);
            const from = sources.get(field);
            if (!from || !ts.isPropertyAccessExpression(from)) break;
            allowed.add(from);
            field = declaration(from);
        }
        if (
            !field ||
            !ts.isPropertySignature(field) ||
            !field.type ||
            field.getSourceFile() !== file ||
            !ts.findAncestor(field, ts.isParameter)
        )
            continue;
        slots.add(field);
        let nullable = false,
            optional = false,
            valid = true;
        for (const d of slots) {
            if (
                d.type &&
                (array ? !ts.isArrayTypeNode(d.type) || d.type.elementType.kind !== K.UnknownKeyword : d.type.kind !== K.UnknownKeyword)
            )
                valid = false;
            for (const use of reads.get(d) ?? []) {
                if (allowed.has(use) || ts.isTypeQueryNode(use.parent)) continue;
                const p = use.parent;
                if (
                    array &&
                    ts.isPropertyAccessExpression(p) &&
                    p.expression === use &&
                    p.name.text === 'length' &&
                    !ts.isAssignmentTarget(p)
                )
                    continue;
                if (array && ts.isElementAccessExpression(p) && p.expression === use && uses.has(p)) continue;
                if (ts.isBinaryExpression(p) && p.left === use) {
                    if (p.operatorToken.kind === K.EqualsToken && sources.get(d) === p.right) continue;
                    if (p.operatorToken.kind === K.ExclamationEqualsEqualsToken || p.operatorToken.kind === K.EqualsEqualsEqualsToken) {
                        if (p.right.kind === K.NullKeyword) {
                            nullable = true;
                            continue;
                        }
                        if (ts.isIdentifier(p.right) && p.right.text === 'undefined') {
                            optional = true;
                            continue;
                        }
                    }
                }
                valid = false;
            }
        }
        if (!valid) continue;
        const symbol = checker.resolveName('ArrayBuffer', field, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
        if (!symbol?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))) continue;
        for (const d of slots) {
            if (!d.type) continue;
            const extra = array ? '[]' : (nullable ? ' | null' : '') + (optional ? ' | undefined' : '');
            changes.set(d.type, 'ArrayBuffer' + extra);
        }
    }
    return [...changes].map(([n, text]) => [n.getStart(), n.end, text]);
}

export function constructorPayloads(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    function native(p) {
        if (!p?.type) return false;
        const s = checker.getTypeFromTypeNode(p.type).getNonNullableType().getSymbol();
        return s?.name === 'ArrayBuffer' && s.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()));
    }
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes(' as ')) continue;
        const uses = new Set();
        walk(file, (n) => {
            if ((!ts.isCallExpression(n) && !ts.isNewExpression(n)) || !n.arguments || n.arguments.some(ts.isSpreadElement)) return;
            const callee = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(callee) || !ts.isIdentifier(callee.expression)) return;
            let s = checker.getSymbolAtLocation(callee.expression);
            if (s?.flags & ts.SymbolFlags.Alias) s = checker.getAliasedSymbol(s);
            const d = s?.valueDeclaration;
            if (!d || !ts.isVariableDeclaration(d) || !d.initializer) return;
            const fn = ts.skipOuterExpressions(d.initializer);
            const name = forwarding(checker, fn);
            const cls = name && checker.getSymbolAtLocation(name)?.valueDeclaration;
            if (!cls || !ts.isClassDeclaration(cls)) return;
            const [ctor, more] = cls.members.filter(ts.isConstructorDeclaration);
            if (!ctor?.body || more) return;
            for (const [i, arg] of n.arguments.entries()) {
                if (!native(fn.parameters[i]) || !native(ctor.parameters[i])) continue;
                if (
                    (ts.isIdentifier(arg) || ts.isElementAccessExpression(arg) || ts.isPropertyAccessExpression(arg)) &&
                    !checker.isTypeAssignableTo(checker.getTypeAtLocation(arg), checker.getTypeAtLocation(ctor.parameters[i]))
                )
                    uses.add(arg);
            }
        });
        if (!uses.size) continue;
        const edits = messageInputs(file, checker, program, uses);
        if (edits.length) groups.push({ file, edits });
    }
    return groups;
}
