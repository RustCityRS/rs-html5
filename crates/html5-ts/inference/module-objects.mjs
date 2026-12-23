import { applyEdits, K, ts, walk } from './compiler.mjs';
import { passiveOwner } from './passive-owner.mjs';

function unwrap(node) {
    while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) node = node.expression;
    return node;
}

function variable(statement) {
    if (!ts.isVariableStatement(statement)) return;
    const [item, other] = statement.declarationList.declarations;
    if (!other && ts.isIdentifier(item.name)) return item;
}

function comments(node) {
    const file = node.getSourceFile();
    const ranges = ts.getLeadingCommentRanges(file.text, node.pos);
    return ranges?.length ? file.text.slice(ranges[0].pos, node.getStart()) : '';
}

function start(node) {
    return node.getStart() - comments(node).length;
}

function arrowMember(key, value) {
    // A method has its own receiver and arguments. Retain an arrow whenever
    // either could refer to the enclosing scope, even through another arrow.
    let lexical = false;
    walk(value, (n) => {
        if (
            n.kind === K.ThisKeyword ||
            n.kind === K.SuperKeyword ||
            ts.isMetaProperty(n) ||
            (ts.isIdentifier(n) && ['arguments', 'eval'].includes(n.text))
        )
            lexical = true;
    });
    if (lexical || value.typeParameters || !ts.isBlock(value.body)) return key + ': ' + value.getText();
    const signature = value
        .getText()
        .slice(0, value.equalsGreaterThanToken.getStart() - value.getStart())
        .trim();
    const prefix = value.modifiers ? 'async ' : '';
    const args = signature.slice(prefix.length);
    if (!args.startsWith('(')) return key + ': ' + value.getText();
    return prefix + key + args + ' ' + value.body.getText();
}

// Only fold a private implementation into its one public slot. If also
// used as a callback it must remain a single shared function object.
function implementations(block, checker) {
    const candidates = new Map();
    for (const step of block.statements) {
        const decl = variable(step);
        if (decl?.initializer && ts.isArrowFunction(decl.initializer) && !decl.type && step.declarationList.flags & ts.NodeFlags.Const)
            candidates.set(decl.name.text, { step, decl, count: 0 });
    }
    if (!candidates.size) return candidates;
    walk(block, (n) => {
        if (!ts.isIdentifier(n)) return;
        const entry = candidates.get(n.text);
        if (!entry || n === entry.decl.name) return;
        const symbol = ts.isShorthandPropertyAssignment(n.parent)
            ? checker.getShorthandAssignmentValueSymbol(n.parent)
            : checker.getSymbolAtLocation(n);
        if (symbol === checker.getSymbolAtLocation(entry.decl.name)) entry.count++;
    });
    return candidates;
}

function usesNow(node, name) {
    if (ts.isFunctionLike(node)) return node.name && ts.isComputedPropertyName(node.name) && usesNow(node.name, name);
    if (ts.isTypeNode(node)) return false;
    if (ts.isIdentifier(node)) return node.text === name || node.text === 'eval';
    return ts.forEachChild(node, (child) => usesNow(child, name));
}

function literalMembers(literal) {
    const items = [];
    for (const p of literal.properties) {
        if (!p.name || !ts.isIdentifier(p.name) || p.name.text === '__proto__') return;
        if (ts.isMethodDeclaration(p)) items.push({ key: p.name.text, text: p.getText(), node: p, prefix: comments(p) });
        else if (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) {
            items.push({ key: p.name.text, value: p.initializer ?? p.name, prefix: comments(p) });
        } else return;
    }
    return items;
}

function additions(step, name) {
    const binding = variable(step);
    const expr = ts.isExpressionStatement(step) ? step.expression : binding?.initializer;
    if (!expr) return;
    const raw = unwrap(expr);
    if (ts.isBinaryExpression(raw) && raw.operatorToken.kind === K.EqualsToken) {
        const left = unwrap(raw.left);
        if (
            !ts.isPropertyAccessExpression(left) ||
            !ts.isIdentifier(left.expression) ||
            left.expression.text !== name ||
            left.name.text === '__proto__'
        )
            return;
        if (binding) {
            if (!(step.declarationList.flags & ts.NodeFlags.Const) && raw.right.getText() !== 'undefined') return;
            return [
                {
                    key: left.name.text,
                    value: raw.right.getText() === 'undefined' ? raw.right : binding.name,
                    binding,
                    raw,
                    prefix: comments(step)
                }
            ];
        }
        return [{ key: left.name.text, value: raw.right, prefix: comments(step) }];
    }
    if (binding || !ts.isCallExpression(raw) || raw.expression.getText() !== 'Object.assign' || raw.arguments.length !== 2) return;
    const [target, arg] = raw.arguments;
    if (!ts.isIdentifier(target) || target.text !== name) return;
    const literal = unwrap(arg);
    if (ts.isObjectLiteralExpression(literal)) return literalMembers(literal);
}

function primitive(value) {
    return (
        ts.isNumericLiteral(value) ||
        ts.isStringLiteral(value) ||
        [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(value.kind) ||
        (ts.isIdentifier(value) && value.text === 'undefined') ||
        (ts.isPrefixUnaryExpression(value) && ts.isNumericLiteral(value.operand))
    );
}

// Derived numeric constants cannot read the variable being declared. Give
// each shared operand one lexical binding, and retain the original arithmetic.
function numericExpression(node, name, defined, checker) {
    const edits = [],
        refs = [];
    const base = node.getStart();
    function numeric(n) {
        if (ts.isNumericLiteral(n)) return true;
        if (ts.isParenthesizedExpression(n)) return numeric(n.expression);
        if (ts.isPrefixUnaryExpression(n) && [K.PlusToken, K.MinusToken, K.TildeToken].includes(n.operator)) return numeric(n.operand);
        if (ts.isBinaryExpression(n) && ['+', '-', '/', '*', '%', '>>', '>>>', '<<', '&', '|', '^'].includes(n.operatorToken.getText()))
            return numeric(n.left) && numeric(n.right);
        if (!ts.isPropertyAccessExpression(n) || n.expression.getText() !== name) return false;
        const key = n.name.text;
        const source = defined.get(key);
        if (
            !source ||
            !source.numeric ||
            !ts.isIdentifierText(key, ts.ScriptTarget.Latest) ||
            ts.stringToToken(key) ||
            checker.resolveName(key, n, ts.SymbolFlags.Value, false)
        )
            return false;
        refs.push(source);
        edits.push([n.getStart() - base, n.end - base, key]);
        return true;
    }
    if (numeric(node)) return { expr: applyEdits(node.getText(), edits), refs };
}

function render(entry) {
    const { key, value, text, prefix } = entry;
    if (entry.shared) return prefix + key;
    if (entry.numeric?.refs.length) return prefix + key + ': ' + entry.numeric.expr;
    if (text) return prefix + text;
    if (ts.isArrowFunction(value)) return prefix + arrowMember(key, value);
    return prefix + (ts.isIdentifier(value) && value.text === key ? key : key + ': ' + value.getText());
}

function primitiveOrLiteral(item) {
    return item.value && (primitive(item.value) || ts.isArrayLiteralExpression(item.value) || ts.isObjectLiteralExpression(item.value));
}

// Accumulate only the construction of a fresh object. A read of the whole
// table (e.g. registration, enumeration or passing it to another constructor)
// ends construction. Reading a known own property can anchor the declaration
// ahead of that read, since creating the remaining methods is inert.
function assemble(block, index, checker, functions) {
    const steps = block.statements;
    const creation = steps[index];
    const decl = variable(creation);
    const name = decl.name.text;
    const api = decl.initializer.type;
    const initial = literalMembers(decl.initializer.expression);
    if (!initial) return;
    const builtin = checker.resolveName('Object', creation, ts.SymbolFlags.Value, false);
    if (builtin?.declarations?.some((d) => !d.getSourceFile().isDeclarationFile)) return;
    const items = [];
    const used = new Map();
    const edits = [];
    let earliest = index,
        latest = steps.length,
        last = index;
    const moved = new Set();
    const fixed = new Map();
    const lifted = [];
    const type = checker.getTypeFromTypeNode(api);
    function assignable(item, reverse = false) {
        const property = type.getProperty(item.key);
        if (!property) return false;
        const target = checker.getTypeOfSymbolAtLocation(property, decl);
        const source = checker.getTypeAtLocation(item.node ?? item.value);
        return reverse ? checker.isTypeAssignableTo(target, source) : checker.isTypeAssignableTo(source, target);
    }
    let effect = false;
    let barrier = false;
    let members = 0;
    const observers = new Set();
    for (const statement of steps) {
        const decl = variable(statement);
        const fn = decl?.initializer ?? statement;
        if (!ts.isFunctionLike(fn)) continue;
        let captures = false;
        walk(fn, (n) => {
            if (ts.isIdentifier(n) && n.text === name) captures = true;
        });
        if (captures) observers.add(decl?.name.text ?? fn.name?.text);
    }
    for (let i = index; i < steps.length; i++) {
        const step = steps[i];
        const entries = i === index ? initial : additions(step, name);
        if (!entries) {
            // A saved callback can publish the unfinished object without
            // mentioning it again at the call site.
            if ([...observers].some((id) => id && usesNow(step, id) && variable(step)?.name.text !== id)) break;
            if (usesNow(step, name)) {
                const assignment =
                    ts.isExpressionStatement(step) &&
                    ts.isBinaryExpression(step.expression) &&
                    ts.isIdentifier(step.expression.left) &&
                    step.expression.operatorToken.kind === K.EqualsToken
                        ? step.expression
                        : undefined;
                const access = variable(step)?.initializer ?? assignment?.right;
                const capture =
                    access && ts.isPropertyAccessExpression(access) && access.expression.getText() === name && used.has(access.name.text);
                if (!capture && !(access && !assignment && passiveOwner(access, name, checker))) break;
                latest = Math.min(latest, i - 1);
            }
            const assignment = ts.isExpressionStatement(step) && ts.isBinaryExpression(step.expression) && step.expression;
            if (
                assignment &&
                ts.isIdentifier(assignment.left) &&
                assignment.operatorToken.kind === K.EqualsToken &&
                ts.isArrowFunction(assignment.right)
            ) {
                const symbol = checker.getSymbolAtLocation(assignment.left);
                if (symbol) fixed.set(symbol, i);
            }
            const slot = variable(step);
            if (effect && (!slot || (slot.initializer && !primitive(slot.initializer) && !ts.isArrowFunction(slot.initializer))))
                latest = Math.min(latest, i - 1);
            barrier = true;
            continue;
        }
        const changes = [];
        const lift = new Set();
        let valid = true;
        let min = earliest;
        let eager = false;
        for (const entry of entries) {
            const { key, value } = entry;
            if (value && !entry.binding) entry.numeric = numericExpression(value, name, used, checker);
            if (used.has(key) || (value && !entry.numeric && usesNow(value, name))) {
                valid = false;
                break;
            }
            used.set(key, entry);
            if (entry.numeric) continue;
            if (entry.binding) {
                changes.push([entry.binding.initializer.getStart(), entry.binding.initializer.end, entry.raw.right.getText()]);
                if (entry.value === entry.binding.name) min = i;
                continue;
            }
            if (!value || ts.isArrowFunction(value) || primitive(value)) continue;
            if (ts.isIdentifier(value)) {
                const alias = functions.get(value.text);
                if (
                    alias?.count === 1 &&
                    alias.step.end <= step.getStart() &&
                    checker.getSymbolAtLocation(value) === checker.getSymbolAtLocation(alias.decl.name)
                ) {
                    changes.push([start(alias.step), alias.step.end, '']);
                    entry.value = alias.decl.initializer;
                    entry.prefix = comments(alias.step) + entry.prefix;
                    continue;
                }
                const sym = checker.getSymbolAtLocation(value);
                if (fixed.has(sym)) {
                    min = Math.max(min, fixed.get(sym));
                    continue;
                }
                const source = sym?.valueDeclaration;
                if (source && ts.isVariableDeclaration(source) && source.parent.flags & ts.NodeFlags.Const) {
                    const at = steps.indexOf(source.parent.parent);
                    if (at >= i) {
                        valid = false;
                        break;
                    }
                    if (
                        at > latest &&
                        source.initializer &&
                        ts.isArrowFunction(source.initializer) &&
                        !moved.has(source) &&
                        !lift.has(source)
                    ) {
                        const declaration = steps[at];
                        if (!variable(declaration) || steps.slice(latest + 1, at).some((s) => usesNow(s, value.text))) {
                            valid = false;
                            break;
                        }
                        changes.push([start(declaration), declaration.end, '']);
                        lift.add(source);
                    } else if (!moved.has(source) && !lift.has(source)) min = Math.max(min, at);
                    continue;
                }
            }
            if (barrier) min = i;
            eager = true;
        }
        if (!valid || min > latest) break;
        for (const declaration of lift) {
            lifted.push(comments(declaration.parent.parent) + declaration.parent.parent.getText());
            moved.add(declaration);
        }
        effect ||= eager;
        if (eager) barrier = false;
        earliest = min;
        last = i;
        for (const entry of entries) for (const source of entry.numeric?.refs ?? []) source.shared = true;
        items.push(...entries);
        edits.push(...changes);
        if (i > index) {
            members += entries.length;
            if (!entries[0]?.binding) edits.push([start(step), step.end, '']);
        }
    }
    if (!members) return;
    const anchor = Math.min(last, latest);
    const keys = new Set(items.map((e) => e.key));
    const complete = type.getProperties().every((p) => p.flags & ts.SymbolFlags.Optional || keys.has(p.name));
    const compatible = items.every((item) => assignable(item));
    if (initial.length && !(complete && compatible)) {
        // Some inferred interfaces expose a different signature than the
        // implementation. Preserve late writes if the original assertion
        // would no longer be valid for the combined object.
        if (!complete && items.slice(initial.length).some((item) => !assignable(item, true) && !primitiveOrLiteral(item))) return;
        if (complete && items.some((item) => !assignable(item) && !assignable(item, true))) return;
    }
    for (const entry of items) if (entry.shared) lifted.push(entry.prefix + 'const ' + entry.key + ' = ' + entry.numeric.expr + ';');
    const literal =
        '{\n' +
        items
            .map((item, i) => {
                const method = item.node || (item.value && ts.isArrowFunction(item.value));
                return (i && method ? '\n' : '') + render(item);
            })
            .join(',\n') +
        '\n}';
    const typed = complete && compatible ? ': ' + api.getText() + ' = ' + literal : ' = ' + literal + ' as ' + api.getText();
    const result =
        lifted.map((text) => text + '\n\n').join('') +
        comments(creation) +
        creation.getText().slice(0, decl.name.end - creation.getStart()) +
        typed +
        ';';
    edits.push([start(creation), creation.end, ''], [steps[anchor].end, steps[anchor].end, '\n\n' + result + '\n']);
    return edits;
}

export function moduleObjects(file, checker) {
    const groups = [];
    walk(file, (n) => {
        if (!ts.isVariableStatement(n) || !(n.declarationList.flags & ts.NodeFlags.Const)) return;
        const item = variable(n);
        if (!item?.initializer || !ts.isAsExpression(item.initializer) || !ts.isObjectLiteralExpression(item.initializer.expression))
            return;
        if (ts.isSourceFile(n.parent) || ts.isBlock(n.parent)) groups.push(n);
    });
    const bindings = new Map();
    const edits = [];
    for (const statement of groups) {
        const block = statement.parent;
        if (!bindings.has(block)) bindings.set(block, implementations(block, checker));
        const changes = assemble(block, block.statements.indexOf(statement), checker, bindings.get(block));
        if (!changes || changes.some(([a, b]) => edits.some(([c, d]) => a < d && c < b))) continue;
        edits.push(...changes);
    }
    return edits;
}
