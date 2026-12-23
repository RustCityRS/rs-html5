// Resolve uses which need TypeScript's program-wide information. Operate on
// the typed AST before formatting, preserving runtime evaluation order.
import { ts, K, applyEdits, walk } from './compiler.mjs';
import { assigned } from './assigned.mjs';
import { operators } from './operators.mjs';
import { unbound } from './globals.mjs';
import { augmentFactories, overload, storageType, pathType, writeType } from './relations.mjs';

const F = ts.TypeFlags;
const nullable = new Set([2531, 2532, 2533, 18047, 18048, 18049, 2721, 2722]);
const assignment = new Set([2322, 2739, 2740, 2741, 2559]);
const parent = (n, test) => ts.findAncestor(n, test);
const callable = (n) => ts.isCallExpression(n) || ts.isNewExpression(n);
const isWrite = (n) => ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === K.EqualsToken;
function expressionAt(d) {
    let start = ts.getTokenAtPosition(d.file, d.start);
    while (
        start.parent &&
        start.parent.end <= d.start + d.length &&
        start.parent.getStart() === d.start &&
        !ts.isSourceFile(start.parent) &&
        !ts.isExpressionStatement(start.parent)
    )
        start = start.parent;
    return start;
}

function contextual(node, checker) {
    const p = node.parent;
    if (isWrite(node)) return checker.getTypeAtLocation(p.right);
    if (ts.isBinaryExpression(p) && p.right === node && p.operatorToken.kind === K.EqualsToken) return checker.getTypeAtLocation(p.left);
    return ts.isExpression(node) && checker.getContextualType(node);
}

function typeName(type, node, checker) {
    if (!type || type.flags & (F.Any | F.Never | F.TypeParameter)) return;
    type = checker.getBaseTypeOfLiteralType(type);
    const text = checker.typeToString(type, node, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseStructuralFallback);
    if (text.length > 1450 || /\b(?:any|never|__type)\b|import\(|\.\.\. \d+ more/.test(text)) return;
    // Internal interfaces from another module are not in scope here.
    for (const m of text.matchAll(/(?<![.\w$])([A-Za-z_$][\w$]*)\b(?!\s*[?:])/g)) {
        const key = m[1];
        if (!/^[A-Z_$]/.test(key)) continue;
        if (!checker.resolveName(key, node, ts.SymbolFlags.Type | ts.SymbolFlags.Alias | ts.SymbolFlags.Value, false)) return;
    }
    return text;
}

function observed(node, checker, depth = 0) {
    const p = node.parent;
    const known = contextual(node, checker);
    const type = typeName(known, node, checker);
    if (type && !['unknown', 'null', 'undefined', '{}'].includes(type)) return type;
    if (depth > 7) return 'unknown';
    if (ts.isParenthesizedExpression(p) || ts.isNonNullExpression(p)) return observed(p, checker, depth + 1);
    if (p.expression === node) {
        if (ts.isPropertyAccessExpression(p)) {
            const name = p.name.text;
            if (['length', 'byteLength', 'byteOffset', 'size'].includes(name) && !callable(p.parent)) return '{ ' + name + ': number }';
            return '{ ' + name + ': ' + observed(p, checker, depth + 1) + ' }';
        }
        if (ts.isElementAccessExpression(p)) {
            const key = checker.getTypeAtLocation(p.argumentExpression);
            const item = observed(p, checker, depth + 1);
            return key.flags & F.StringLike ? 'Record<string, ' + item + '>' : 'Array<' + item + '>';
        }
        if (callable(p)) {
            const args = (p.arguments ?? []).map((v, i) => {
                const t = typeName(checker.getTypeAtLocation(v), v, checker);
                return 'arg' + i + ': ' + (!t || t.length > 180 || t === 'null' || t === 'undefined' ? 'unknown' : t);
            });
            const result = observed(p, checker, depth + 1);
            return (ts.isNewExpression(p) ? 'new ' : '') + '(' + args.join(', ') + ') => ' + result;
        }
        if (ts.isExpressionStatement(p)) return 'void';
    }
    if (ts.isElementAccessExpression(p) && p.argumentExpression === node) return 'number';
    if (ts.isForInStatement(p) && p.expression === node) return 'Record<string, unknown>';
    if (ts.isBinaryExpression(p) && p.operatorToken.kind === K.PercentEqualsToken) return 'number';
    if (ts.isBinaryExpression(p)) {
        const other = p.left === node ? p.right : p.left;
        const op = p.operatorToken.getText();
        if (['+', '+=', '===', '!==', '==', '!=', '<', '>', '<=', '>='].includes(op)) {
            const t = typeName(checker.getTypeAtLocation(other), node, checker);
            if (['number', 'string', 'boolean'].includes(t)) return t;
        }
        if (['-', '*', '/', '%', '&', '|', '^', '<<', '>>', '>>>', '-=', '*=', '/=', '%=', '|=', '&='].includes(op)) return 'number';
    }
    if (ts.isPrefixUnaryExpression(p) || ts.isPostfixUnaryExpression(p)) {
        if (p.operator !== K.ExclamationToken) return 'number';
    }
    return 'unknown';
}

function union(items) {
    const set = new Set([...items].filter(Boolean));
    if (!set.size || set.has('unknown')) return 'unknown';
    return [...set].map((t) => (set.size > 1 && t.includes('=>') ? '(' + t + ')' : t)).join(' | ');
}

// Prefer a shared annotation at a variable's definition over assertions at
// each read. Typed functions, local aliases and array constructors often
// provide more evidence once calls to other modules have been resolved.
function storedTypes(sf, checker, needed) {
    const inputs = new Map();
    function remember(name, value) {
        const symbol = checker.getSymbolAtLocation(name);
        if (!symbol || !needed.has(symbol)) return;
        if (!inputs.has(symbol)) inputs.set(symbol, new Set());
        if (value) {
            const t = typeName(checker.getTypeAtLocation(value), name, checker);
            if (t && t !== 'unknown' && !t.includes('typeof ')) inputs.get(symbol).add(t);
        }
    }
    walk(sf, (n) => {
        if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name)) remember(n.name, n.initializer);
        if (ts.isIdentifier(n) && isWrite(n)) remember(n, n.parent.right);
        if (ts.isIdentifier(n) && ts.isForInStatement(n.parent) && n.parent.initializer === n) {
            remember(n);
            inputs.get(checker.getSymbolAtLocation(n))?.add('string');
        }
    });
    return inputs;
}

class Changes {
    edits = [];
    views = new Map();
    touched = new Set();
    constructor(sf, checker) {
        this.sf = sf;
        this.checker = checker;
    }
    add(a, b, text) {
        if (a === b && this.edits.some(([i, j, t]) => i === a && j === b && text === t)) return;
        if (this.edits.some(([i, j]) => i < b && j > a)) return;
        this.edits.push([a, b, text]);
    }
    replace(n, text) {
        this.add(n.getStart(), n.end, text);
    }
    insert(pos, text) {
        this.add(pos, pos, text);
    }
    view(n, type) {
        if (
            !type ||
            type === 'unknown' ||
            type === 'void' ||
            type === 'null' ||
            type === 'undefined' ||
            type === '{}' ||
            type.length > 1700
        )
            return;
        if (!ts.isExpression(n) || n.kind === K.SuperKeyword) return;
        if (ts.isAsExpression(ungroupParentheses(n)) && ungroupParentheses(n).type.getText() === type) return;
        this.views.set(n, type);
    }
    finish() {
        for (const [n, t] of this.views) {
            const a = n.getStart(),
                b = n.end;
            if (this.edits.some(([i, j]) => i < b && j > a && i !== j)) continue;
            const simple = ts.isLeftHandSideExpression(n) || ts.isParenthesizedExpression(n);
            this.edits.push([a, a, simple ? '(' : '(('], [b, b, (simple ? '' : ')') + ' as ' + t + ')']);
        }
        return applyEdits(this.sf.text, this.edits);
    }
}
function ungroupParentheses(n) {
    while (ts.isParenthesizedExpression(n)) n = n.expression;
    return n;
}

function adjustMember(node, checker, changes) {
    const sym = checker.getSymbolAtLocation(node.name ?? node);
    const field = sym?.valueDeclaration ?? sym?.declarations?.[0];
    if (!field || field.getSourceFile() !== changes.sf || !ts.isPropertySignature(field) || !field.type) return false;
    if (!isWrite(node)) return false;
    const fn = node.parent.right;
    if (!ts.isFunctionExpression(fn) && !ts.isArrowFunction(fn) && !ts.isIdentifier(fn)) return false;
    const value = checker.getTypeAtLocation(fn);
    if (!value.getCallSignatures().length) return false;
    const t = typeName(value, field, checker);
    if (!t || !t.includes('=>') || t === field.type.getText()) return false;
    changes.replace(field.type, t);
    return true;
}

function annotateDeclarations(diagnostics, checker, changes, pass) {
    const { sf } = changes;
    const seen = new Set();
    let inputs;
    for (const d of diagnostics) {
        if (![7034, 7022, 2403, 2405, 2454, 7006].includes(d.code)) continue;
        const n = ts.getTokenAtPosition(sf, d.start);
        const sym = checker.getSymbolAtLocation(n);
        if (!sym || seen.has(sym)) continue;
        seen.add(sym);
        const decls = sym.declarations?.filter((n) => ts.isVariableDeclaration(n) || ts.isParameter(n)) ?? [];
        if (!decls.length) continue;
        if (d.code === 2454) {
            if (pass >= 2 && assigned(d, n, changes)) continue;
            const decl = decls.find((x) => x.type && !x.initializer);
            if (!decl) {
                for (const item of decls) {
                    if (!ts.isVariableDeclaration(item) || !item.initializer || item.type || ts.isForInStatement(item.parent.parent))
                        continue;
                    const type = typeName(checker.getTypeAtLocation(item.initializer), item, checker);
                    if (type && type !== 'unknown') changes.insert(item.name.end, ': ' + union([type, 'undefined']));
                }
            }
            if (decl && !/^undefined\b|\| undefined$/.test(decl.type.getText()))
                changes.replace(decl.type, union([decl.type.getText(), 'undefined']));
            continue;
        }
        inputs ??= storedTypes(
            sf,
            checker,
            new Set(
                diagnostics
                    .filter((x) => [7034, 7022, 2403, 2405, 7006].includes(x.code))
                    .map((x) => checker.getSymbolAtLocation(ts.getTokenAtPosition(sf, x.start)))
            )
        );
        const types = inputs.get(sym) ?? new Set();
        if (decls.some((v) => ts.isForInStatement(v.parent.parent))) types.add('string');
        const usable = [...types].filter((t) => !['undefined', 'null'].includes(t));
        const type = usable.length ? union(types) : 'unknown';
        for (const decl of decls) {
            if (!ts.isIdentifier(decl.name) || ts.isForInStatement(decl.parent.parent) || ts.isForOfStatement(decl.parent.parent)) continue;
            if (decl.type) changes.replace(decl.type, type);
            else changes.insert(decl.name.end, ': ' + type);
        }
    }
}

function isAssignedTwice(value) {
    const assigned = (node) =>
        ts.isBinaryExpression(node.parent) && node.parent.operatorToken.kind === K.EqualsToken && node.parent.right === node;
    return assigned(value) && assigned(value.parent);
}

function assignTarget(n) {
    const decl = parent(
        n,
        (v) =>
            ts.isVariableDeclaration(v) ||
            ts.isPropertyAssignment(v) ||
            ts.isBinaryExpression(v) ||
            ts.isReturnStatement(v) ||
            ts.isStatement(v)
    );
    if (!decl) return;
    if (ts.isBinaryExpression(decl) && [K.EqualsToken, K.QuestionQuestionEqualsToken].includes(decl.operatorToken.kind))
        return { left: decl.left, right: decl.right };
    if (ts.isVariableDeclaration(decl) || ts.isPropertyAssignment(decl)) return { left: decl.name, right: decl.initializer };
    if (ts.isReturnStatement(decl)) return { right: decl.expression };
}

function structure(n, checker, changes) {
    const object = checker.getTypeAtLocation(n);
    let view = observed(n, checker);
    if (view === 'unknown' && ts.isBinaryExpression(n.parent)) {
        const op = n.parent.operatorToken.getText();
        if (['+', '+=', '<', '>', '<=', '>=', '-=', '*=', '/='].includes(op)) view = 'number';
    }
    if (view === 'unknown') return;
    if (object.flags & (F.Unknown | F.Null | F.Undefined | F.Never)) {
        changes.view(n, view);
        return;
    }
    if (ts.isIdentifier(n) && !(object.flags & (F.StringLike | F.NumberLike | F.BooleanLike))) {
        changes.view(n, 'typeof ' + n.text + ' & (' + view + ')');
        return;
    }
    const type = typeName(object, n, checker);
    if (type && type !== '{}' && type.length < 400 && (view.startsWith('{') || view.startsWith('Array') || view.startsWith('Record'))) {
        changes.view(n, (ts.isIdentifier(n) ? 'typeof ' + n.text : '(' + type + ')') + ' & ' + view);
    } else changes.view(n, view);
}

function solveFile(diagnostics, checker, pass, ch) {
    annotateDeclarations(diagnostics, checker, ch, pass);
    const augment = augmentFactories(diagnostics, ch, typeName);
    for (const d of diagnostics) {
        const n = expressionAt(d);
        const key = ts.isLiteralTypeNode(n) ? n.literal : n;
        const index = ts.isStringLiteral(key) && parent(key, ts.isIndexedAccessTypeNode);
        if (d.code === 2339 && index) {
            // A previously unique member may now belong to just one of a
            // binding's alternative types. Keep only the matching variants.
            const owner = index.objectType;
            const declared = checker.getTypeFromTypeNode(owner);
            if (declared.isUnion() && declared.types.some((t) => checker.getPropertyOfType(t, key.text))) {
                ch.replace(owner, 'Extract<' + owner.getText() + ', { ' + key.text + ': unknown }>');
            } else {
                const assertion = parent(index, ts.isAsExpression);
                const value = assertion && ungroupParentheses(assertion.expression);
                if (value && ts.isPropertyAccessExpression(value) && value.name.text === key.text) {
                    const path = pathType(value, checker);
                    if (path && path !== index.getText()) ch.replace(index, path);
                }
            }
            continue;
        }
        const query = parent(n, ts.isTypeQueryNode);
        if (query) {
            // A type query is evaluated against the declared type, before
            // branch narrowing. Resolve nullable paths one member at a time.
            if (ts.isQualifiedName(query.exprName)) {
                const [root, ...path] = query.exprName.getText().split('.');
                const ref = path.reduce((prefix, field) => 'NonNullable<' + prefix + ">['" + field + "']", 'typeof ' + root);
                ch.replace(query, ref);
            }
            continue;
        }
        if (d.code === 7029) {
            // Falling through to a bare return at the end of a switch is
            // equivalent to returning at the end of the preceding case.
            const clause = parent(n, ts.isCaseClause);
            const clauses = clause?.parent.clauses;
            const last = clauses?.at(-1);
            if (
                last &&
                clause === clauses.at(-2) &&
                ts.isDefaultClause(last) &&
                last.statements.length === 1 &&
                ts.isReturnStatement(last.statements[0]) &&
                !last.statements[0].expression
            ) {
                ch.insert(clause.end, '\nreturn;');
            }
            continue;
        }
        if ([7015, 2538].includes(d.code) && operators(d, n, ch)) continue;
        if ([1345, 2447, 2362, 2363, 2365, 2367, 2678, 2774].includes(d.code)) {
            operators(d, n, ch);
        } else if ([2304, 2552, 18004].includes(d.code)) {
            unbound(d, n, ch, observed);
        } else if (d.code === 2352 && ts.isAsExpression(n)) {
            const base = n.expression;
            const source = pathType(base, checker) ?? typeName(checker.getTypeAtLocation(base), base, checker);
            if (
                source &&
                !n.type.getText().includes(source) &&
                !source.includes(' & ') &&
                !['undefined', 'null', 'void'].includes(source)
            ) {
                ch.replace(n.type, '(' + source + ') & (' + n.type.getText() + ')');
            }
        } else if (nullable.has(d.code)) {
            let expr = n;
            if (d.code === 2721 || d.code === 2722) {
                const call = parent(n, callable);
                if (call) expr = ts.isCallExpression(n) && n.parent.expression === n ? n : call.expression;
            }
            if (ts.isExpression(expr)) {
                if (ts.isNonNullExpression(expr)) continue;
                if (ts.isLeftHandSideExpression(expr)) ch.insert(expr.end, '!');
                else {
                    ch.insert(expr.getStart(), '(');
                    ch.insert(expr.end, ')!');
                }
            }
        } else if (d.code === 2430) {
            const iface = parent(n, ts.isInterfaceDeclaration);
            const base = iface?.heritageClauses?.[0]?.types?.[0];
            if (base) {
                const keys = iface.members
                    .filter((m) => m.name && checker.getPropertyOfType(checker.getTypeAtLocation(base), m.name.text))
                    .map((m) => "'" + m.name.text + "'");
                if (keys.length) ch.replace(base, 'Omit<' + base.getText() + ', ' + [...new Set(keys)].join(' | ') + '>');
            }
        } else if ([2339, 2551].includes(d.code)) {
            const access = ts.isPropertyAccessExpression(n) ? n : n.parent;
            if (ts.isPropertyAccessExpression(access)) {
                const id = access.expression;
                if (!augment.has(checker.getSymbolAtLocation(id)?.valueDeclaration)) structure(id, checker, ch);
            }
        } else if ([7053, 7015].includes(d.code)) {
            const item = parent(n, ts.isElementAccessExpression);
            if (item) structure(item.expression, checker, ch);
        } else if ([18046, 2571, 2349, 7009, 2407].includes(d.code)) {
            if (d.code === 2349) {
                const fn = parent(n.parent, callable);
                if (
                    fn &&
                    ts.isPropertyAccessExpression(fn.expression) &&
                    fn.expression.name.text === 'length' &&
                    !fn.arguments.length &&
                    checker.getTypeAtLocation(fn.expression.expression).flags & F.StringLike
                ) {
                    ch.replace(fn, fn.expression.getText());
                    continue;
                }
                if (fn) overload(fn, ch, typeName, observed);
            } else {
                const expr = d.code === 7009 && ts.isNewExpression(n) ? n.expression : n;
                structure(expr, checker, ch);
            }
        } else if (d.code === 2351) {
            const call = parent(n, ts.isNewExpression);
            if (call) overload(call, ch, typeName, observed);
        } else if (d.code === 2790) {
            const member = parent(n, ts.isPropertyAccessExpression);
            const t = member && pathType(member.expression, checker);
            if (t) ch.view(member.expression, 'Partial<' + t + '>');
        } else if (d.code === 2538) {
            const expr = parent(n, ts.isElementAccessExpression)?.argumentExpression;
            if (expr) {
                const value = checker.getTypeAtLocation(expr);
                if (value.flags & F.Union && value.types.some((t) => t.flags & (F.NumberLike | F.StringLike))) ch.insert(expr.end, '!');
                else ch.view(expr, 'number');
            }
        } else if (d.code === 2683) {
            const fn = parent(n, (v) => ts.isFunctionExpression(v) || ts.isFunctionDeclaration(v));
            if (fn && !ch.touched.has(fn)) {
                ch.touched.add(fn);
                const uses = new Set();
                walk(fn.body, (t) => {
                    if (t.kind === K.ThisKeyword) uses.add(observed(t, checker));
                });
                uses.delete('unknown');
                ch.insert(
                    fn.parameters.pos,
                    'this: ' + ([...uses].map((t) => '(' + t + ')').join(' & ') || 'object') + (fn.parameters.length ? ', ' : '')
                );
            }
        } else if (d.code === 2554 || (pass >= 1 && [2345, 2769, 2353, 2561].includes(d.code))) {
            const call = parent(n.parent, callable);
            if (d.code === 2353 || d.code === 2561) {
                const literal = parent(n, ts.isObjectLiteralExpression);
                const t = literal && typeName(checker.getContextualType(literal), literal, checker);
                if (literal && literal.parent && ts.isBinaryExpression(literal.parent)) {
                    writeType(literal.parent.left, literal, ch, typeName, union);
                    continue;
                }
                if (literal && callable(literal.parent)) {
                    overload(literal.parent, ch, typeName, observed);
                    continue;
                }
                if (literal && t) {
                    const actual = typeName(checker.getTypeAtLocation(literal), literal, checker);
                    if (actual) ch.view(literal, '(' + t + ') & (' + actual + ')');
                    continue;
                }
            }
            if (call && ts.isNewExpression(call) && call.typeArguments?.length && call.arguments?.length === 1) {
                ch.view(call.arguments[0], 'number');
            } else if (call) overload(call, ch, typeName, observed);
        } else if (assignment.has(d.code) || d.code === 2345 || d.code === 2769 || d.code === 2353) {
            let left, right;
            if (assignment.has(d.code)) {
                if (pass >= 1) {
                    const boundary = parent(
                        n.parent,
                        (x) =>
                            callable(x) ||
                            ts.isBinaryExpression(x) ||
                            ts.isStatement(x) ||
                            ts.isVariableDeclaration(x) ||
                            ts.isFunctionLike(x)
                    );
                    if (boundary && callable(boundary) && boundary.arguments?.some((a) => a.pos <= n.pos && a.end >= n.end)) {
                        overload(boundary, ch, typeName, observed);
                        continue;
                    }
                }
                const pair = assignTarget(n);
                if (!pair) continue;
                ({ left, right } = pair);
                if (!left && right && ts.isReturnStatement(right.parent)) {
                    const func = parent(right.parent, ts.isFunctionLike);
                    const type = typeName(checker.getTypeAtLocation(right), right, checker);
                    if (func?.type && type) ch.replace(func.type, union([func.type.getText(), type]));
                    continue;
                }
                if (left && adjustMember(left, checker, ch)) continue;
                if (right && ts.isConditionalExpression(right) && [K.TrueKeyword, K.FalseKeyword].includes(right.condition.kind)) {
                    ch.replace(right, (right.condition.kind === K.TrueKeyword ? right.whenTrue : right.whenFalse).getText());
                    continue;
                }
                if (left && ts.isPropertyAssignment(left.parent)) {
                    const owner = parent(left.parent, ts.isObjectLiteralExpression);
                    if (owner && isAssignedTwice(owner)) {
                        const targets = [owner.parent.left, owner.parent.parent.left];
                        const parts = targets.map((x) => typeName(checker.getNonNullableType(checker.getTypeAtLocation(x)), x, checker));
                        if (parts.every((t) => t && t !== 'unknown' && t !== '{}')) {
                            ch.view(owner, parts.map((t) => '(' + t + ')').join(' & '));
                            continue;
                        }
                    }
                    if (owner && ts.isBinaryExpression(owner.parent)) {
                        if (pass > 0) writeType(owner.parent.left, owner, ch, typeName, union);
                        continue;
                    }
                    if (owner && callable(owner.parent)) {
                        if (pass > 0) overload(owner.parent, ch, typeName, observed);
                        continue;
                    }
                }
                if (pass <= 1 && storageType(d, left, right, ch, typeName, union)) continue;
                if (pass >= 2 && left && ts.isBinaryExpression(left.parent)) {
                    if (ts.isObjectLiteralExpression(right) && ch.views.has(right)) continue;
                    writeType(left, right, ch, typeName, union);
                    continue;
                }
            } else if (d.code === 2353) {
                right = parent(n, ts.isObjectLiteralExpression);
            } else {
                const call = parent(n.parent, callable);
                right = call?.arguments?.find((a) => a.getStart() <= d.start && a.end >= d.start + d.length) ?? n;
            }
            if (!right || !ts.isExpression(right)) continue;
            const expected = contextual(right, checker) || (left && checker.getTypeAtLocation(left));
            if (!expected || expected.flags & (F.Any | F.Never | F.Unknown)) continue;
            const actual = checker.getTypeAtLocation(right);
            if (
                checker.isTypeAssignableTo(checker.getNonNullableType(actual), expected) &&
                !checker.isTypeAssignableTo(actual, expected) &&
                !(actual.flags & (F.Null | F.Undefined | F.Void))
            ) {
                ch.insert(right.end, '!');
                continue;
            }
            if (ts.isFunctionExpression(right) || ts.isArrowFunction(right)) continue;
            const dest = typeName(expected, right, checker);
            if (!dest || dest === 'unknown') continue;
            if (actual.flags & F.Unknown || checker.isTypeAssignableTo(expected, actual)) {
                ch.view(right, dest);
            }
        }
    }
}

export function refine(recovered, { program, diagnostics, lookup }, pass = 0) {
    const groups = new Map();
    for (const d of diagnostics) {
        if (!d.file) continue;
        const file = lookup(d.file);
        if (!file) continue;
        if (!groups.has(file)) groups.set(file, []);
        groups.get(file).push(d);
    }
    const checker = program.getTypeChecker();
    const edits = new Map();
    function forFile(sf) {
        const file = lookup(sf);
        if (!file) return;
        if (!edits.has(file)) {
            const changes = new Changes(sf, checker);
            changes.forFile = forFile;
            edits.set(file, changes);
        }
        return edits.get(file);
    }
    for (const issues of groups.values()) solveFile(issues, checker, pass, forFile(issues[0].file));
    let updated = 0;
    for (const [file, ch] of edits) {
        const entry = recovered.get(file);
        const source = ch.finish();
        if (source !== entry.source) {
            entry.source = source;
            updated++;
        }
    }
    return updated;
}
