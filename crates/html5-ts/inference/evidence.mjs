import { ts, K, walk, applyEdits } from './compiler.mjs';

const F = ts.TypeFlags;
const isCall = (n) => ts.isCallExpression(n) || ts.isNewExpression(n);
const isReference = (n) => ts.isIdentifier(n) || ts.isPropertyAccessExpression(n) || ts.isElementAccessExpression(n);
const named = (n) => (ts.isIdentifier(n) ? n.text : ts.isPropertyAccessExpression(n) ? n.name.text : undefined);
const opaque = (t) => t?.kind === K.UnknownKeyword;
const native =
    /^(?:boolean|number|bigint|string|ArrayBuffer(?:Like)?|DataView|(?:Uint8Clamped|(?:Float|Uint|Int)\d+)Array|Audio(?:Node|Context|Buffer|Param)|GainNode|PannerNode|WebGL\w+|HTML\w+Element|Event|MessageEvent|Uint8Array|XMLHttpRequest|Date|RegExp|Error)(?:\[\])*$/;

// Each position has independent incoming values and outward requirements.
// Keep imports and method overloads attached to their own TypeScript symbol.
function solved(program, lookup) {
    const checker = program.getTypeChecker();
    const slots = new Map(),
        byType = new Map(),
        roots = [];
    function cell(n) {
        if (!n) return;
        if (!slots.has(n))
            slots.set(n, { n, values: new Set(), uses: new Set(), inputs: new Set(), outputs: new Set(), reads: 0, ignored: 0 });
        return slots.get(n);
    }
    function connect(to, from) {
        if (!to || !from || to === from) return;
        to.inputs.add(from);
        from.outputs.add(to);
    }
    const typeCache = new Map();
    function portable(type) {
        if (!type || type.flags & (F.Any | F.Unknown | F.Never | F.TypeParameter)) return;
        if (typeCache.has(type)) return typeCache.get(type);
        typeCache.set(type, undefined);
        let text;
        if (type.flags & F.NumberLike) text = 'number';
        else if (type.flags & F.BooleanLike) text = 'boolean';
        else if (type.flags & F.StringLike) text = 'string';
        else if (type.flags & F.Null) text = 'null';
        else if (type.flags & F.Undefined) text = 'undefined';
        else if (type.flags & F.Void) text = 'void';
        else if (type.flags & F.Union) {
            const items = type.types.map(portable);
            if (items.every(Boolean)) text = [...new Set(items)].join(' | ');
        } else if (checker.isArrayType(type)) {
            const item = portable(type.typeArguments[0]);
            if (item && !item.includes('|')) text = item + '[]';
        } else if (type.symbol && native.test(type.symbol.name)) text = type.symbol.name;
        typeCache.set(type, text);
        return text;
    }
    function note(set, text) {
        if (text) for (const item of text.split(' | ')) set.add(item);
    }
    function declaration(n) {
        const symbol = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n);
        const d = symbol?.valueDeclaration ?? symbol?.declarations?.[0];
        return d && !d.getSourceFile().isDeclarationFile ? d : undefined;
    }
    function callee(n) {
        const sig = checker.getResolvedSignature(n);
        const d = sig?.declaration;
        return d && !d.getSourceFile().isDeclarationFile ? d : undefined;
    }
    function ref(n) {
        if (!n) return;
        while (ts.isParenthesizedExpression(n) || ts.isNonNullExpression(n)) n = n.expression;
        if (ts.isElementAccessExpression(n)) return ref(n.expression)?.item;
        if (isReference(n)) return cell(declaration(n));
        if (isCall(n)) return cell(callee(n));
    }
    function input(to, n) {
        if (!to || !n) return;
        const source = ref(n);
        if (source) connect(to, source);
        const actual = checker.getTypeAtLocation(n);
        const type = portable(actual);
        note(to.values, type);
        if (!type && actual.flags & F.Object) to.object = true;
        if (ts.isObjectLiteralExpression(n)) {
            const target = checker.getContextualType(n);
            for (const field of n.properties) {
                if (!ts.isPropertyAssignment(field) || !field.name.text) continue;
                const d = target?.getProperty(field.name.text)?.valueDeclaration;
                if (d && slots.has(d)) input(cell(d), field.initializer);
            }
        }
        if (ts.isConditionalExpression(n)) {
            input(to, n.whenTrue);
            input(to, n.whenFalse);
        }
    }
    function register(d, type) {
        const target = cell(d);
        if (!type) return target;
        if (opaque(type)) {
            byType.set(type, target);
        } else if (ts.isArrayTypeNode(type)) {
            target.item = register(type, type.elementType);
        } else if (ts.isTypeReferenceNode(type) && ['Record', 'Array'].includes(type.typeName.text)) {
            const item = type.typeArguments?.at(-1);
            if (item) target.item = register(type, item);
        } else if (ts.isUnionTypeNode(type)) {
            for (const t of type.types) if (opaque(t)) byType.set(t, target);
        }
        if (native.test(type.getText()) || type.kind === K.VoidKeyword) target.declared = type.getText();
        return target;
    }
    for (const sf of program.getSourceFiles()) {
        if (!lookup(sf)) continue;
        roots.push(sf);
        walk(sf, (n) => {
            if (ts.isFunctionLike(n)) {
                const result = register(n, n.type);
                for (const p of n.parameters) {
                    register(p, p.type);
                }
                if (n.body) {
                    const sig = checker.getSignatureFromDeclaration(n);
                    if (sig) note(result.values, portable(sig.getReturnType()));
                }
            } else if (ts.isVariableDeclaration(n) || ts.isPropertySignature(n)) {
                register(n, n.type);
            } else if (
                (ts.isNewExpression(n) || ts.isCallExpression(n)) &&
                n.typeArguments?.length === 1 &&
                named(n.expression) === 'Array'
            ) {
                cell(n).item = register(n.typeArguments[0], n.typeArguments[0]);
            }
        });
    }
    function demand(source, type) {
        if (source && type) note(source.uses, type);
    }
    function pass(n) {
        if (ts.isVariableDeclaration(n) && n.initializer) input(cell(n), n.initializer);
        if (ts.isReturnStatement(n) && n.expression) input(cell(ts.findAncestor(n, ts.isFunctionLike)), n.expression);
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
            input(ref(n.left), n.right);
            if (ts.isFunctionExpression(n.right) || ts.isArrowFunction(n.right) || ts.isIdentifier(n.right)) {
                const fn = checker.getTypeAtLocation(n.right).getCallSignatures()[0]?.declaration;
                const dest = declaration(n.left);
                const method = dest?.type && ts.isFunctionTypeNode(dest.type) ? dest.type : dest;
                if (fn && method?.parameters && slots.has(fn)) {
                    connect(cell(method), cell(fn));
                    const args = fn.parameters.filter((p) => p.name.text !== 'this');
                    method.parameters.forEach((p, i) => connect(cell(args[i]), cell(p)));
                }
            }
        }
        if (isCall(n)) {
            const fn = callee(n);
            const sig = checker.getResolvedSignature(n);
            const ret = cell(fn);
            if (ret) {
                ret.reads++;
                if (ts.isExpressionStatement(n.parent) || ts.isVoidExpression(n.parent)) ret.ignored++;
            }
            for (let i = 0; i < (n.arguments?.length ?? 0); i++) {
                const p = sig?.parameters[i]?.valueDeclaration;
                const arg = n.arguments[i];
                if (p && slots.has(p)) input(cell(p), arg);
                if (p?.type && native.test(p.type.getText())) demand(ref(arg), p.type.getText());
            }
            if (ts.isPropertyAccessExpression(n.expression) && ['push', 'unshift'].includes(n.expression.name.text)) {
                const item = ref(n.expression.expression)?.item;
                for (const arg of n.arguments ?? []) input(item, arg);
            }
        }
        if (!isReference(n) && !isCall(n)) return;
        const p = n.parent;
        if (p.name === n || ts.isTypeNode(p)) return;
        const v = ref(n);
        if (!v) return;
        if (ts.isAsExpression(p)) {
            const asserted = portable(checker.getTypeAtLocation(p));
            demand(v, asserted);
        } else if (ts.isBinaryExpression(p)) {
            const op = p.operatorToken.getText();
            if (['-', '*', '/', '&', '|', '^', '<<', '>>', '>>>', '%', '-=', '*=', '/='].includes(op)) demand(v, 'number');
            if (['<', '>', '<=', '>=', '===', '!==', '==', '!=', '+', '+='].includes(op))
                demand(v, portable(checker.getTypeAtLocation(p.left === n ? p.right : p.left)));
        } else if (ts.isElementAccessExpression(p) && p.argumentExpression === n) {
            const base = checker.getTypeAtLocation(p.expression);
            if (checker.getIndexTypeOfType(base, ts.IndexKind.Number) && !checker.getIndexTypeOfType(base, ts.IndexKind.String))
                demand(v, 'number');
        } else if (ts.isPropertyAccessExpression(p) && p.expression === n) {
            v.member = true;
        }
    }
    for (const sf of roots) walk(sf, pass);
    return { slots, byType };
}

function facts(slots) {
    for (const s of slots.values()) {
        if (s.declared) s.values.add(s.declared);
    }
    for (let pass = 0; pass < 6; pass++) {
        let progress = false;
        for (const field of slots.values()) {
            if (field.declared) continue;
            for (const producer of field.inputs) {
                if (producer.object) field.object = true;
                if (!producer.values.size || producer.values.size > 4) continue;
                const n = field.values.size;
                for (const value of producer.values) if (value !== 'void') field.values.add(value);
                if (n !== field.values.size) progress = true;
            }
            for (const target of field.outputs) {
                if (target.member) field.member = true;
                const n = field.uses.size;
                if (target.declared && target.declared !== 'void') field.uses.add(target.declared);
                if (target.uses.size <= 2) {
                    for (const value of target.uses) if (value !== 'void') field.uses.add(value);
                }
                if (field.uses.size !== n) progress = true;
            }
        }
        if (!progress) break;
    }
}

function specialize(recovered, inspection) {
    const { program, lookup } = inspection;
    const { slots, byType } = solved(program, lookup);
    facts(slots);
    const files = new Map();
    for (const [node, field] of byType) {
        const source = node.getSourceFile();
        const file = lookup(source);
        if (!file) continue;
        let origin;
        const alternatives = new Set(field.values);
        const usable = (set) => [...set].filter((t) => !['null', 'undefined', 'void'].includes(t));
        if (usable(alternatives).length) origin = 'direct';
        else if (usable(field.uses).length === 1) {
            alternatives.add(usable(field.uses)[0]);
            origin = 'usage';
        } else if (ts.isFunctionTypeNode(node.parent) && field.reads && field.reads === field.ignored && !field.outputs.size) {
            alternatives.add('void');
            origin = 'discard';
        }
        if (field.object && ![...alternatives].some((x) => x.includes('[]') || /^[A-Z]/.test(x))) continue;
        if (field.member && ![...alternatives].some((x) => x.includes('[]') || /^[A-Z]/.test(x) || x === 'string')) continue;
        if (alternatives.size > 1) alternatives.delete('void');
        if (!origin || alternatives.size > 4 || !alternatives.size) continue;
        let type = [...alternatives].join(' | ');
        if (type === 'void' && (!ts.isFunctionLike(node.parent) || node.parent.type !== node)) continue;
        if (type.includes('|') && ts.isArrayTypeNode(node.parent)) type = '(' + type + ')';
        if (!files.has(file)) files.set(file, []);
        files.get(file).push([node.getStart(), node.end, type]);
    }
    const proposed = new Map();
    for (const [file, edits] of files) {
        const entry = recovered.get(file);
        const source = entry.source;
        proposed.set(file, { source, edits });
        entry.source = applyEdits(source, edits);
    }
    return proposed;
}

// A signature is also a contract with every structural consumer. When a
// candidate is incompatible, remove the affected type edits at both ends of
// the expression and recheck. Never insert a cast to force acceptance.
function conflicts(proposals, inspection, pass) {
    const { program, diagnostics, lookup } = inspection;
    const checker = program.getTypeChecker(),
        spans = new Map();
    const seen = new Set();
    function mark(node) {
        if (!node || seen.has(node)) return;
        seen.add(node);
        const name = lookup(node.getSourceFile());
        if (!proposals.has(name)) return;
        if (!spans.has(name)) spans.set(name, []);
        const end = ts.isFunctionLike(node) && node.body ? node.body.getStart() : node.end;
        spans.get(name).push([node.getStart(), end]);
    }
    function trace(type, depth) {
        if (!type || depth > 2) return;
        const d = type.symbol?.declarations?.[0];
        if (!d || seen.has(d) || d.getSourceFile().isDeclarationFile) return;
        mark(d);
        if (depth > 0) return;
        for (const sig of type.getCallSignatures()) {
            for (const p of sig.getParameters()) mark(p.valueDeclaration);
            trace(sig.getReturnType(), depth + 1);
        }
    }
    function relate(n) {
        if (isCall(n)) mark(checker.getResolvedSignature(n)?.declaration);
        if (!ts.isIdentifier(n) && !isCall(n) && !ts.isPropertyAccessExpression(n)) return;
        const symbol = checker.getSymbolAtLocation(n);
        for (const d of symbol?.declarations ?? []) {
            if (ts.isVariableDeclaration(d) && d.initializer && ts.isFunctionLike(d.initializer)) mark(d.initializer);
            else if (!ts.isVariableDeclaration(d) || d.type) mark(d);
        }
        const type = checker.getTypeAtLocation(n);
        if (pass > 0 || type.getCallSignatures().length) trace(type, 0);
    }
    for (const diagnostic of diagnostics) {
        for (const d of [diagnostic, ...(diagnostic.relatedInformation ?? [])]) {
            const sf = d.file;
            if (!sf) continue;
            const token = ts.getTokenAtPosition(sf, d.start);
            const statement = ts.findAncestor(token, (n) => ts.isStatement(n) || ts.isPropertySignature(n));
            if (!statement) continue;
            if (pass > 1) mark(sf);
            const scope = ts.findAncestor(token, (n) => ts.isFunctionLike(n));
            if (scope) mark(scope);
            mark(statement);
            if (statement.end - statement.pos < 16000) walk(statement, relate);
            else relate(token);
            if (pass > 2) {
                for (const a of sf.statements) {
                    if (!ts.isImportDeclaration(a) || !a.moduleSpecifier) continue;
                    const other = checker.getSymbolAtLocation(a.moduleSpecifier)?.declarations?.[0];
                    if (other && ts.isSourceFile(other)) mark(other);
                }
            }
        }
    }
    let removed = 0;
    for (const [file, ranges] of spans) {
        const proposal = proposals.get(file);
        ranges.sort((a, b) => a[0] - b[0]);
        let offset = 0,
            i = 0;
        proposal.edits = proposal.edits.filter(([start, end, text]) => {
            const pos = start + offset;
            offset += text.length - (end - start);
            while (i < ranges.length && ranges[i][1] <= pos) i++;
            if (i < ranges.length && ranges[i][0] <= pos) {
                removed++;
                return false;
            }
            return true;
        });
    }
    return removed;
}

export function improve(recovered, baseline, inspect) {
    const proposals = specialize(recovered, baseline);
    if (!proposals.size) return baseline;
    let current = baseline;
    for (let pass = 0; pass < 6; pass++) {
        current = inspect(recovered, current.builder);
        if (!current.diagnostics.length) return current;
        const removed = conflicts(proposals, current, pass);
        if (!removed && pass > 2) break;
        for (const [file, { source, edits }] of proposals) {
            recovered.get(file).source = applyEdits(source, edits);
        }
    }
    // Retain the checked contract if no set of refinements converged.
    for (const [file, { source }] of proposals) recovered.get(file).source = source;
    return baseline;
}
