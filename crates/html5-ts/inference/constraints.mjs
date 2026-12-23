// Each variable, argument, field, array element and return value has a slot.
// Keep evidence from values separate from requirements imposed by operators.
// This preserves, for example, string concatenation versus numeric addition.
import { ts, K, isFunction, locals, identifier } from './compiler.mjs';

const numeric = new Set([
    '-',
    '*',
    '/',
    '%',
    '<<',
    '>>',
    '>>>',
    '|',
    '&',
    '^',
    '**',
    '-=',
    '*=',
    '/=',
    '%=',
    '<<=',
    '>>=',
    '>>>=',
    '|=',
    '&=',
    '^=',
    '**='
]);
const comparisons = new Set(['<', '>', '<=', '>=', '===', '!==', '==', '!=']);
const arrays = /^(?:Float(?:32|64)|(?:Int|Uint)(?:8|16|32)|Uint8Clamped)Array$/;
const stringMethods = new Set([
    'charCodeAt',
    'charAt',
    'substr',
    'substring',
    'toLowerCase',
    'toUpperCase',
    'split',
    'trim',
    'replace',
    'match',
    'lastIndexOf',
    'startsWith',
    'endsWith'
]);
const arrayMethods = new Set(['push', 'pop', 'shift', 'unshift', 'join', 'splice', 'sort', 'reverse', 'forEach']);
const constants = new Map([
    ['undefined', 'undefined'],
    ['NaN', 'number'],
    ['Infinity', 'number']
]);

// A callback used solely for its effects does not require its provider
// to return a value. TypeScript's contextual void deliberately allows
// implementations which return one. A consumed result is a different
// contract, even if a second invocation of the same callback discards it.
function discarded(node) {
    if (!ts.isCallExpression(node)) return false;
    while (ts.isParenthesizedExpression(node.parent)) node = node.parent;
    const p = node.parent;
    return (
        ts.isExpressionStatement(p) ||
        ts.isVoidExpression(p) ||
        (ts.isBinaryExpression(p) && p.operatorToken.kind === K.CommaToken && p.left === node) ||
        (ts.isForStatement(p) && (p.incrementor === node || p.initializer === node))
    );
}

function opaque(slot) {
    return (
        !slot.types.size &&
        !slot.uses.size &&
        !slot.functions.size &&
        !slot.record &&
        !slot.element &&
        !slot.fields.size &&
        !slot.indexed &&
        !slot.written
    );
}

export class Slot {
    types = new Set();
    uses = new Set();
    fields = new Map();
    inputs = new Set();
    writes = new Set();
    functions = new Set();
    calls = [];
    refs = [];
    field(key) {
        if (!this.fields.has(key)) {
            const field = new Slot();
            field.key = key;
            this.fields.set(key, field);
        }
        return this.fields.get(key);
    }
    item() {
        this.element ??= new Slot();
        this.element.indexed = true;
        return this.element;
    }
    add(type) {
        this.types.add(type);
        return this;
    }
    require(type) {
        this.uses.add(type);
        return this;
    }
    assign(other) {
        if (other && other !== this) {
            this.inputs.add(other);
        }
        return this;
    }
    primitive() {
        if (this.types.size === 1) {
            return this.types.values().next().value;
        }
        if (this.types.size === 0 && this.uses.size === 1) {
            return this.uses.values().next().value;
        }
    }
}

export class Constraints {
    bindings = new Map();
    expressions = new Map();
    functions = new Map();
    globals = new Map();
    additions = [];
    comparisons = [];
    calls = [];
    transfers = [];
    cells = new Set();
    constructor(unit) {
        this.root = unit;
        this.analyze(unit, { locals: locals(unit) });
        this.splitScratch();
    }

    // Minifiers reuse a binding after assigning the same fresh array to a
    // group of module variables. Separate the initial shared value from the
    // scratch variable. Keep scratch writes (and any re-entrant reads) shared.
    splitScratch() {
        for (const [decl, slot] of this.bindings) {
            if (
                !ts.isVariableDeclaration(decl) ||
                !decl.initializer ||
                !ts.isNewExpression(decl.initializer) ||
                decl.initializer.expression.getText() !== 'Array' ||
                !slot.written ||
                slot.refs.length < 3 ||
                slot.split ||
                !ts.isVariableStatement(decl.parent.parent) ||
                decl.parent.declarations.length !== 1
            ) {
                continue;
            }
            const block = decl.parent.parent.parent;
            if (!ts.isBlock(block)) {
                continue;
            }
            const start = block.statements.indexOf(decl.parent.parent);
            const aliases = [];
            const writes = new Map();
            let valid = true;
            for (const ref of slot.refs) {
                const expr = ref.parent;
                if (
                    ts.isVariableDeclaration(expr) &&
                    expr.initializer === ref &&
                    expr.parent.parent === block.statements[start + 1 + aliases.length] &&
                    expr.parent.declarations.length === 1 &&
                    !writes.size
                ) {
                    aliases.push(expr);
                    continue;
                }
                if (
                    !ts.isBinaryExpression(expr) ||
                    expr.operatorToken.kind !== K.EqualsToken ||
                    !ts.isExpressionStatement(expr.parent) ||
                    !ts.isBlock(expr.parent.parent)
                ) {
                    valid = false;
                    break;
                }
                const inner = expr.parent.parent;
                if (expr.left === ref) {
                    writes.set(inner, expr);
                } else if (expr.right !== ref || !writes.has(inner) || writes.get(inner).end >= expr.getStart()) {
                    valid = false;
                    break;
                }
            }
            if (!valid || !writes.size || !aliases.length) {
                continue;
            }
            slot.split = aliases;
            const array = this.expressions.get(decl.initializer);
            slot.inputs.delete(array);
            for (const alias of aliases) {
                const binding = this.bindings.get(alias);
                binding.inputs.delete(slot);
                binding.assign(array);
            }
        }
    }

    binding(decl) {
        if (!this.bindings.has(decl)) {
            this.bindings.set(decl, new Slot());
        }
        return this.bindings.get(decl);
    }

    name(node, scope) {
        const key = node.text;
        for (let s = scope; s; s = s.parent) {
            if (s.locals.has(key)) {
                const binding = this.binding(s.locals.get(key));
                binding.refs.push(node);
                return binding;
            }
        }
        if (!this.globals.has(key)) {
            const global = new Slot();
            if (constants.has(key)) {
                global.add(constants.get(key));
                if (key === 'undefined') global.sentinel = key;
            }
            this.globals.set(key, global);
        }
        const global = this.globals.get(key);
        global.refs.push(node);
        return global;
    }

    expression(node, scope) {
        if (!node) {
            return new Slot().add('undefined');
        }
        if (!this.expressions.has(node)) {
            const result = this.evaluate(node, scope);
            this.expressions.set(node, result);
            this.cells.add(result);
        }
        return this.expressions.get(node);
    }

    analyze(node, scope) {
        if (isFunction(node)) {
            this.expression(node, scope);
            return;
        }
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
            const binding = this.binding(scope.locals.get(node.name.text) ?? node);
            this.bindings.set(node, binding);
            if (node.initializer) {
                const value = this.expression(node.initializer, scope);
                binding.assign(value);
                if (ts.isObjectLiteralExpression(node.initializer)) {
                    binding.record = true;
                    for (const [key, field] of value.fields) {
                        binding.field(key).assign(field);
                        binding.writes.add(key);
                    }
                }
            }
            return;
        }
        if (ts.isReturnStatement(node) && scope.returned) {
            scope.returned.assign(this.expression(node.expression, scope));
            return;
        }
        if (ts.isExpression(node)) {
            this.expression(node, scope);
            return;
        }
        ts.forEachChild(node, (child) => this.analyze(child, scope));
    }

    evaluate(node, scope) {
        const value = (n) => this.expression(n, scope);
        const out = new Slot();
        if (ts.isIdentifier(node) && identifier(node)) {
            return this.name(node, scope);
        }
        if (node.kind === K.ThisKeyword) {
            return scope.owner ?? out;
        }
        if (ts.isNumericLiteral(node)) {
            return out.add('number');
        }
        if (ts.isStringLiteralLike(node) || ts.isTypeOfExpression(node)) {
            if (node.expression) {
                value(node.expression);
            }
            return out.add('string');
        }
        if (node.kind === K.TrueKeyword || node.kind === K.FalseKeyword) {
            return out.add('boolean');
        }
        if (node.kind === K.NullKeyword) {
            out.sentinel = 'null';
            return out.add('null');
        }
        if (isFunction(node)) {
            const fn = { node, params: [], returned: new Slot(), owner: scope.owner };
            out.functions.add(fn);
            this.functions.set(node, fn);
            const frame = { parent: scope, locals: locals(node), returned: fn.returned, owner: fn.owner };
            for (const p of node.parameters) {
                const param = this.binding(p);
                param.parameter = true;
                if (p.initializer) {
                    param.assign(this.expression(p.initializer, frame));
                }
                fn.params.push(param);
            }
            if (node.body) {
                this.analyze(node.body, frame);
            }
            if (!fn.returned.inputs.size) {
                fn.returned.add('void');
            }
            if (ts.isFunctionDeclaration(node)) {
                this.binding(node).assign(out);
            }
            return out;
        }
        if (ts.isPropertyAccessExpression(node)) {
            const base = value(node.expression);
            const key = node.name.text;
            if (!base.record && stringMethods.has(key) && key !== 'replace') {
                base.require('string');
            }
            if (arrayMethods.has(key)) {
                base.item();
            }
            const member = base.field(key);
            member.refs.push(node);
            if (
                /^(id|flags|pos|worldId|duration|size|startCycle|endCycle|width|height|count|intStackPointer|objectStackPointer|longStackPointer)$/.test(
                    key
                )
            ) {
                member.require('number');
            }
            if (/^(intStack|intLocals|arrayLengths)$/.test(key)) {
                member.item().add('number');
            }
            if (key === 'length' || key === 'byteLength' || key === 'byteOffset' || key === 'BYTES_PER_ELEMENT') {
                member.add('number');
            }
            if (key === 'byteLength' && !base.element) {
                base.require('ArrayBuffer');
            }
            if (ts.isIdentifier(node.expression) && node.expression.text === 'Math' && /^[A-Z]/.test(key)) {
                member.add('number');
            }
            return member;
        }
        if (ts.isElementAccessExpression(node)) {
            const base = value(node.expression);
            const index = value(node.argumentExpression);
            if (ts.isStringLiteral(node.argumentExpression)) {
                return base.field(node.argumentExpression.text);
            }
            if (index.primitive() === 'string') {
                base.dictionary = true;
            } else {
                index.require('number');
            }
            return base.item();
        }
        if (ts.isObjectLiteralExpression(node)) {
            out.record = true;
            for (const field of node.properties) {
                if (ts.isPropertyAssignment(field)) {
                    out.field(field.name.text).assign(value(field.initializer));
                    out.writes.add(field.name.text);
                }
            }
            return out;
        }
        if (ts.isArrayLiteralExpression(node)) {
            const item = out.item();
            for (const entry of node.elements) {
                item.assign(value(entry));
            }
            out.array = true;
            return out;
        }
        if (ts.isNewExpression(node) || ts.isCallExpression(node)) {
            const callee = value(node.expression);
            const args = (node.arguments ?? []).map(value);
            const call = { args, result: out, callee, node };
            callee.calls.push(call);
            this.calls.push(call);
            const key = node.expression.getText();
            if (ts.isNewExpression(node) || key === 'Array') {
                if (key === 'Array') {
                    out.array = true;
                    out.item();
                    if (args.length === 1) {
                        args[0].require('number');
                    } else {
                        for (const arg of args) {
                            out.item().assign(arg);
                        }
                    }
                } else if (arrays.test(key)) {
                    out.add(key);
                    out.item().add('number');
                    for (const arg of args.slice(1)) {
                        arg.require('number');
                    }
                    if (args.length > 1) {
                        args[0]?.require('ArrayBuffer');
                    } else if (args[0]?.parameter && !args[0].uses.size) {
                        args[0].require('ArrayBuffer | ArrayLike<number> | number');
                    } else if (
                        args[0]?.key &&
                        !args[0].uses.size &&
                        ts.isBinaryExpression(node.parent) &&
                        ts.isPropertyAccessExpression(node.parent.left) &&
                        node.parent.left.expression.kind === K.ThisKeyword &&
                        node.parent.left.name.text === args[0].key &&
                        ts.isPropertyAccessExpression(node.arguments[0]) &&
                        value(node.arguments[0].expression).parameter
                    ) {
                        // Copying an options field into its corresponding
                        // typed-array field accepts both buffers and views.
                        args[0].require('ArrayBuffer | ArrayLike<number>');
                    }
                } else if (key === 'ArrayBuffer') {
                    args[0]?.require('number');
                    out.add(key);
                } else if (callee.instance) {
                    out.assign(callee.instance);
                } else if (/^[A-Z][A-Za-z]+$/.test(key)) {
                    out.add(key);
                }
            } else if (key.startsWith('Math.')) {
                for (const arg of args) {
                    arg.require('number');
                }
                out.add('number');
            } else if (key === 'isNaN' || key === 'isFinite') {
                args[0]?.require('number');
                out.add('boolean');
            } else if (['parseFloat', 'parseInt', 'Number'].includes(key)) {
                out.add('number');
            } else if (['String', 'String.fromCharCode'].includes(key)) {
                out.add('string');
            } else if (ts.isPropertyAccessExpression(node.expression)) {
                const base = value(node.expression.expression);
                const method = node.expression.name.text;
                if (['slice', 'subarray', 'set', 'fill', 'split', 'forEach'].includes(method)) {
                    this.transfers.push({ base, method, call });
                }
                if (/^g(?:[1-6](?:s|enc)?(?:_alt[1-3])?|Smart\w*|Float|Bit)$/.test(method)) {
                    out.add('number');
                }
                if (/^p[1-4](?:enc|_alt[1-3])?$/.test(method)) {
                    args[0]?.require('number');
                    out.add('void');
                }
                if (method === 'gjstr') {
                    out.add('string');
                }
                if (['charCodeAt', 'indexOf', 'lastIndexOf', 'push', 'unshift'].includes(method)) {
                    out.add('number');
                }
                if (['substring', 'substr', 'charAt', 'toLowerCase', 'toUpperCase', 'toString', 'join', 'trim'].includes(method)) {
                    out.add('string');
                }
                if (['push', 'unshift'].includes(method)) {
                    for (const arg of args) {
                        base.item().assign(arg);
                    }
                }
                if (['pop', 'shift'].includes(method)) {
                    out.assign(base.item()).add('undefined');
                }
                if (['charCodeAt', 'charAt', 'substring', 'substr'].includes(method)) {
                    for (const arg of args) {
                        arg.require('number');
                    }
                }
            }
            return out;
        }
        if (ts.isBinaryExpression(node)) {
            const left = value(node.left);
            const right = value(node.right);
            const op = node.operatorToken.getText();
            if (op === '=') {
                if (
                    left.parameter &&
                    node.right.getText() === 'undefined' &&
                    ts.isExpressionStatement(node.parent) &&
                    ts.isBlock(node.parent.parent) &&
                    node.parent.parent.statements.slice(-2).includes(node.parent) &&
                    node.parent.parent.statements.at(-1) !== node.parent &&
                    ts.isReturnStatement(node.parent.parent.statements.at(-1))
                ) {
                    left.cleanup = node.parent;
                } else {
                    left.assign(right);
                }
                left.written = true;
                if (ts.isPropertyAccessExpression(node.left)) {
                    value(node.left.expression).writes.add(node.left.name.text);
                }
                return right;
            }
            if (numeric.has(op)) {
                left.require('number');
                right.require('number');
                return out.add('number');
            }
            if (op === '+' || op === '+=') {
                this.additions.push({ left, right, out });
                if (op === '+=') {
                    left.assign(out);
                }
                return out;
            }
            if (comparisons.has(op)) {
                this.comparisons.push({ left, right });
                return out.add('boolean');
            }
            if (op === '&&' || op === '||' || op === '??') {
                return out.assign(left).assign(right);
            }
            if (op === ',') {
                return right;
            }
        }
        if (ts.isPrefixUnaryExpression(node) || ts.isPostfixUnaryExpression(node)) {
            const operand = value(node.operand);
            if (node.operator === K.ExclamationToken) {
                return out.add('boolean');
            }
            if (node.operator !== K.PlusToken) {
                operand.require('number');
            }
            return out.add('number');
        }
        if (ts.isParenthesizedExpression(node)) {
            return value(node.expression);
        }
        if (ts.isConditionalExpression(node)) {
            value(node.condition);
            return out.assign(value(node.whenTrue)).assign(value(node.whenFalse));
        }
        ts.forEachChild(node, (child) => this.analyze(child, scope));
        return out;
    }

    solve() {
        for (const fn of this.functions.values()) {
            this.cells.add(fn.returned);
        }
        for (const slot of this.bindings.values()) {
            this.cells.add(slot);
            if (slot.instance) {
                this.cells.add(slot.instance);
            }
        }
        // Follow local aliases, including calls made through a detached method.
        let limit = 12;
        for (let pass = 0; pass < limit; pass++) {
            const work = new Set(this.cells);
            for (const cell of work) {
                if (cell.element) {
                    work.add(cell.element);
                }
                for (const field of cell.fields.values()) {
                    work.add(field);
                }
                for (const from of cell.inputs) {
                    // Literal sentinels carry no field or use constraints. An
                    // alias initialized to a sentinel may have later writes.
                    if (from.sentinel) {
                        cell.types.add(from.sentinel);
                        continue;
                    }
                    for (const t of from.types) {
                        if (t !== 'never') cell.types.add(t);
                    }
                    for (const fn of from.functions) {
                        cell.functions.add(fn);
                    }
                    if (from.record && !from.parameter && !cell.parameter && !cell.array) {
                        for (const [key, field] of from.fields) {
                            if (from.writes.has(key)) {
                                cell.field(key).assign(field);
                            }
                        }
                    }
                    if (from.array) {
                        cell.array = true;
                        cell.element ??= from.element;
                    }
                    if (cell.element && !from.element && !from.record && !from.types.size && (from.parameter || cell.inputs.size === 1)) {
                        from.element = cell.element;
                    }
                    if (
                        !cell.element &&
                        from.element &&
                        !from.record &&
                        !from.types.size &&
                        (from.parameter || cell.inputs.size === 1 || cell.fields.has('length'))
                    ) {
                        cell.element = from.element;
                    }
                    if (cell.element && from.element) {
                        if (from.array && from.element.inputs.size === 0) {
                            from.element.assign(cell.element);
                        } else {
                            cell.element.assign(from.element);
                        }
                    }
                    for (const key of cell.fields.keys()) {
                        const source = from.fields.get(key) ?? from.receiver?.fields.get(key);
                        if (source) {
                            cell.fields.get(key).assign(source);
                            work.add(cell.fields.get(key));
                        }
                    }
                    // Two reciprocal indexed edges represent aliases of the
                    // same backing array. Operations on its elements apply
                    // to values inserted through either alias.
                    const sharedItem = cell.indexed && from.indexed && from.inputs.has(cell);
                    if ((cell.inputs.size === 1 || from.parameter || sharedItem) && cell.fields.size && !from.record && !from.types.size) {
                        for (const [k, v] of cell.fields) {
                            if (!from.fields.has(k)) {
                                from.fields.set(k, v);
                            }
                        }
                    }
                    if (
                        cell.inputs.size === 1 ||
                        cell.types.size === 1 ||
                        from.parameter ||
                        (!cell.types.size && (from.uses.size || cell.uses.size))
                    ) {
                        for (const required of cell.uses) {
                            from.require(required);
                        }
                        // A shared array element can receive values from unrelated
                        // decoders. Another write never proves this input's type.
                        if (
                            (!cell.indexed || cell.inputs.size === 1) &&
                            cell.types.size === 1 &&
                            (!from.types.size || from.types.has('never'))
                        ) {
                            const type = cell.primitive();
                            if (['string', 'number', 'boolean'].includes(type) || (from.key && arrays.test(type))) {
                                from.require(type);
                            }
                        }
                        for (const required of from.uses) {
                            cell.require(required);
                        }
                    }
                }
                if (cell.element && arrays.test(cell.primitive())) {
                    cell.element.add('number');
                    // Indexed copies into known numeric views are unlike
                    // ordinary array stores: the view constrains the input.
                    for (const input of cell.element.inputs) {
                        if (input.indexed && !input.types.size) input.require('number');
                    }
                }
            }
            for (const { callee, args, result, node } of this.calls) {
                for (const fn of callee.functions) {
                    if (!ts.isNewExpression(node)) {
                        result.assign(fn.returned);
                    }
                    fn.calls ??= [];
                    if (pass === 0 || !fn.calls.some((call) => call.node === node)) {
                        fn.calls.push({ node, args });
                    }
                    for (const [i, param] of fn.params.entries()) {
                        if (args[i]) {
                            param.assign(args[i]);
                            const arg = args[i];
                            if (
                                fn.owner &&
                                callee.functions.size === 1 &&
                                this.functions.has(fn.node) &&
                                arg.parameter &&
                                !arg.written &&
                                arg.refs.length === 1 &&
                                arg.refs[0] === node.arguments[i]
                            ) {
                                this.forward(param, arg);
                            }
                            if (param.uses.size === 1 && !args[i].types.size && param.primitive()) {
                                args[i].require(param.primitive());
                            }
                        } else {
                            param.omitted = true;
                        }
                    }
                }
            }
            for (const { left, right } of this.comparisons) {
                for (const [a, b] of [
                    [left, right],
                    [right, left]
                ]) {
                    const type = a.primitive();
                    if (['number', 'string', 'boolean'].includes(type)) {
                        b.require(type);
                    }
                }
            }
            for (const { left, right, out } of this.additions) {
                if (left.primitive() === 'string' || right.primitive() === 'string') {
                    out.add('string');
                } else if (out.uses.has('number') || left.primitive() === 'number' || right.primitive() === 'number') {
                    left.require('number');
                    right.require('number');
                    out.require('number');
                }
            }
            // Resolve receivers before interpreting a method as a built-in.
            // Only graphs with a proven collection need the extra rounds to
            // carry element facts through aliases, returns and call arguments.
            if (pass === 11 && this.collections()) limit += 4;
        }
        this.callbackContracts();
    }

    collections() {
        let changed = false;
        for (const { base, method, call } of this.transfers) {
            const { args, result, callee } = call;
            if (callee.functions.size || callee.inputs.size || base.writes.has(method)) continue;
            const [type] = base.types;
            const view = base.types.size === 1 && arrays.test(type);
            const array = !base.types.size && base.array && !base.record;
            const string = base.types.size === 1 && type === 'string';
            if (
                (method === 'subarray' && view) ||
                (method === 'slice' && (view || string || (base.types.size === 1 && type === 'ArrayBuffer')))
            ) {
                result.add(type);
                if (view) result.item().add('number');
            } else if (method === 'split' && string && args.length <= 2 && (!args[0] || args[0].primitive() === 'string')) {
                result.array = true;
                result.item().add('string');
            } else if (method === 'slice' && array) {
                result.array = true;
                result.item().assign(base.item());
            } else if (method === 'fill' && (array || view)) {
                result.assign(base);
                if (array && args[0]) base.item().assign(args[0]);
            } else if (method === 'set' && view) {
                if (args[0] && opaque(args[0])) args[0].require('ArrayLike<number>');
                args[1]?.require('number');
                result.add('void');
            } else if (method === 'forEach' && (view || array) && args[0]?.functions.size === 1) {
                const [fn] = args[0].functions;
                if (!this.functions.has(fn.node)) continue;
                fn.params[0]?.assign(base.item());
                fn.params[1]?.add('number');
                fn.params[2]?.assign(base);
                result.add('void');
            } else continue;
            changed = true;
        }
        return changed;
    }

    // Carry the callable contract of an opaque input back through a
    // single-source alias or a helper returning its argument verbatim.
    // Do this after local calls have resolved. Never add a call edge to
    // a known implementation, an indexed collection or a reassigned name.
    callbackContracts() {
        const roots = new Set();
        for (const call of this.calls) {
            let slot = call.callee;
            if (!opaque(slot) || !ts.isCallExpression(call.node)) continue;
            const seen = new Set([slot]);
            while (!slot.key && slot.inputs.size === 1) {
                const [origin] = slot.inputs;
                if (!opaque(origin) || seen.has(origin)) break;
                seen.add(origin);
                if (!origin.calls.includes(call)) origin.calls.push(call);
                slot = origin;
            }
            roots.add(slot);
        }
        for (const slot of roots) {
            if (
                !opaque(slot) ||
                !slot.calls.length ||
                !slot.calls.every((c) => discarded(c.node) && opaque(c.result) && !c.result.inputs.size)
            )
                continue;
            for (const { result } of slot.calls) result.require('void');
        }
    }

    // Only direct, unmodified forwarding preserves a missing argument.
    // When that value is assigned straight to a field, the instance can
    // retain undefined too. A guard or default is a different data flow.
    forward(param, arg) {
        param.forwarded ??= new Set();
        param.forwarded.add(arg);
        if (!arg.omitted) return;
        param.omitted = true;
        const ref = param.refs[0];
        const write = ref?.parent;
        if (
            param.refs.length === 1 &&
            ts.isBinaryExpression(write) &&
            write.operatorToken.kind === K.EqualsToken &&
            write.right === ref &&
            ts.isPropertyAccessExpression(write.left) &&
            write.left.expression.kind === K.ThisKeyword
        ) {
            this.expressions.get(write.left)?.add('undefined');
        }
    }
}
