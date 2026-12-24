import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

const F = ts.TypeFlags;
const sentinel = F.Null | F.Undefined;

// A table entry can be a union of the table's own records. Keep the public
// union as one identity instead of guessing an owner for each record.
export function publicUnions(checker, files) {
    const unions = new Map();
    for (const file of files) {
        for (const decl of file.statements) {
            if (!ts.isTypeAliasDeclaration(decl) || decl.typeParameters || !(ts.getCombinedModifierFlags(decl) & ts.ModifierFlags.Export))
                continue;
            const symbol = checker.getSymbolAtLocation(decl.name);
            const type = checker.getDeclaredTypeOfSymbol(symbol);
            if (
                type.isUnion() &&
                type.types.every((t) => t.flags & F.Object && t.symbol?.declarations?.every((d) => d.getSourceFile() === file))
            ) {
                unions.set(type, { kind: 'instance', type, file, name: decl.name.text });
            }
        }
    }
    return unions;
}

// Use the declaration behind an asserted call signature. The assertion
// describes the argument as it used to be emitted, not the receiving API.
function parameters(checker, call) {
    const target = ts.skipOuterExpressions(call.expression);
    const type = checker.getNonNullableType(checker.getTypeAtLocation(target));
    const signatures = ts.isCallExpression(call) ? type.getCallSignatures() : type.getConstructSignatures();
    if (signatures.length !== 1 || signatures[0].typeParameters) return;
    return signatures[0].parameters;
}

function opaque(type) {
    return type.kind === K.UnknownKeyword || (ts.isTypeLiteralNode(type) && !type.members.length);
}

function implementation(decl) {
    const parent = decl.parent;
    return parent.body || (ts.isFunctionTypeNode(parent) && ts.isPropertyDeclaration(parent.parent));
}

function open(decl) {
    if (
        !decl?.type ||
        !(ts.isVariableDeclaration(decl) || ts.isParameter(decl) || ts.isPropertyDeclaration(decl) || ts.isPropertySignature(decl))
    )
        return false;
    if (ts.isParameter(decl) && (decl.dotDotDotToken || !implementation(decl))) return false;
    // A shared interface describes all implementors. A write through an
    // interface is not evidence about the fields on its other instances.
    if (ts.isPropertySignature(decl) && !ts.isTypeLiteralNode(decl.parent)) return false;
    const parts = ts.isUnionTypeNode(decl.type) ? decl.type.types : [decl.type];
    return (
        parts.some(opaque) &&
        parts.every((t) => opaque(t) || t.kind === K.UndefinedKeyword || (ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword))
    );
}

// Follow actual writes across calls, stored parameters and record fields.
// Key by declaration: unrelated records routinely reuse the same keys.
// A missing producer or conflicting input blocks the entire downstream path.
export function valueFlow(program, files, replacement, recordsOnly = false, storedRecords = false) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const unions = publicUnions(checker, files);
    const local = new Set(files);
    const slots = new Map();
    const primitive = (type) =>
        type.flags & F.NumberLike ? 'number' : type.flags & F.StringLike ? 'string' : type.flags & F.BooleanLike ? 'boolean' : undefined;
    function slot(decl) {
        if (!decl || !local.has(decl.getSourceFile())) return;
        if (!open(decl)) {
            if (
                !storedRecords ||
                !ts.isPropertySignature(decl) ||
                !ts.isTypeLiteralNode(decl.parent) ||
                !decl.type ||
                !ts.isTypeLiteralNode(decl.type) ||
                !decl.type.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type))
            )
                return;
        }
        if (!slots.has(decl))
            slots.set(decl, {
                decl,
                sources: new Set(),
                targets: new Set(),
                inputs: new Set(),
                missing: (ts.isUnionTypeNode(decl.type) ? decl.type.types : [decl.type]).reduce(
                    (flags, t) => flags | (checker.getTypeFromTypeNode(t).flags & sentinel),
                    0
                ),
                opaque: false
            });
        return slots.get(decl);
    }
    function input(to, type, decl) {
        if (type.flags & F.Never) return;
        const actual = checker.getNonNullableType(type);
        const parts = type.isUnion() ? type.types : [type];
        for (const part of parts) to.missing |= part.flags & sentinel;
        if (actual.flags & F.Never) return;
        const candidate = byType.get(actual) ?? unions.get(actual) ?? primitive(actual);
        if (candidate) to.sources.add(candidate);
        else {
            const from = slot(decl);
            if (from) {
                from.targets.add(to);
                to.inputs.add(from);
            } else to.opaque = true;
        }
    }
    function bind(decl, expr) {
        const to = slot(decl);
        if (!to) return;
        const value = ts.skipOuterExpressions(expr);
        if (ts.isConditionalExpression(value)) {
            bind(decl, value.whenTrue);
            bind(decl, value.whenFalse);
            return;
        }
        input(to, checker.getTypeAtLocation(value), checker.getSymbolAtLocation(value)?.valueDeclaration);
    }
    function argument(param, expr) {
        const decl = param.valueDeclaration;
        if (
            !decl ||
            !ts.isParameter(decl) ||
            !implementation(decl) ||
            !decl.type ||
            decl.dotDotDotToken ||
            !local.has(decl.getSourceFile())
        )
            return;
        bind(decl, expr);
        if (
            storedRecords &&
            ts.isArrowFunction(expr) &&
            ts.isFunctionTypeNode(decl.type) &&
            checker.getContextualType(expr)?.flags & F.Unknown
        ) {
            // An asserted call signature can erase the callback's input.
            // Recover the positional type from the method implementation.
            for (const [i, p] of expr.parameters.entries()) {
                const formal = decl.type.parameters[i];
                if (!formal?.type || !p.type || p.type.kind !== K.UnknownKeyword || p.dotDotDotToken || formal.dotDotDotToken) continue;
                const to = slot(p);
                if (to) input(to, checker.getTypeAtLocation(formal), formal);
            }
        }
        if (!ts.isTypeLiteralNode(decl.type)) return;
        record(decl.type, expr);
    }
    function record(shape, expr) {
        const value = ts.skipOuterExpressions(expr);
        const type = checker.getNonNullableType(checker.getTypeAtLocation(value));
        for (const field of shape.members) {
            if (!ts.isPropertySignature(field) || !ts.isIdentifier(field.name)) continue;
            const to = slot(field);
            if (!to) continue;
            const name = field.name.text;
            const source = type.getProperty(name)?.valueDeclaration;
            if (source && ts.isPropertyAssignment(source)) bind(field, source.initializer);
            else if (source && ts.isShorthandPropertyAssignment(source))
                input(to, checker.getTypeAtLocation(source.name), checker.getShorthandAssignmentValueSymbol(source)?.valueDeclaration);
            else if (source) input(to, checker.getTypeOfPropertyOfType(type, name), source);
            else if (field.questionToken) to.missing |= F.Undefined;
            else to.opaque = true;
        }
    }
    for (const file of files)
        walk(file, (n) => {
            if ((ts.isVariableDeclaration(n) || ts.isPropertyDeclaration(n) || ts.isParameter(n)) && n.initializer) bind(n, n.initializer);
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const lhs = ts.skipOuterExpressions(n.left);
                const decl = checker.getSymbolAtLocation(lhs)?.valueDeclaration;
                bind(decl, n.right);
                // The assigned record and the parameter supplying it have
                // distinct property symbols even when both have the same keys.
                if (storedRecords && decl?.type && ts.isVariableDeclaration(decl) && ts.isTypeLiteralNode(decl.type))
                    record(decl.type, n.right);
                // A class may install a closure in its constructor. Calls
                // resolve to the field's public function type while reads of
                // the parameters resolve to the function expression.
                if (decl?.type && ts.isPropertyDeclaration(decl) && ts.isFunctionTypeNode(decl.type) && ts.isArrowFunction(n.right)) {
                    for (const [i, param] of n.right.parameters.entries()) {
                        const from = slot(decl.type.parameters[i]);
                        const to = slot(param);
                        if (from && to) {
                            from.targets.add(to);
                            to.inputs.add(from);
                        }
                    }
                }
            }
            if (!(ts.isCallExpression(n) || ts.isNewExpression(n)) || !n.arguments?.length) return;
            const params = parameters(checker, n);
            if (!params) return;
            for (const [i, param] of params.entries()) {
                const arg = n.arguments[i];
                if (arg && !ts.isSpreadElement(arg)) argument(param, arg);
                else if (arg || !param.valueDeclaration?.initializer) {
                    const to = slot(param.valueDeclaration);
                    if (to) to.opaque = true;
                }
            }
        });
    function propagate(queue) {
        for (const from of queue) {
            queue.delete(from);
            for (const to of from.targets) {
                const count = to.sources.size;
                const before = to.missing;
                for (const source of from.sources) to.sources.add(source);
                to.missing |= from.missing;
                if (count !== to.sources.size || before !== to.missing || (from.opaque && !to.opaque)) queue.add(to);
                to.opaque ||= from.opaque;
            }
        }
    }
    propagate(new Set(slots.values()));
    const blocked = new Set();
    for (const from of slots.values())
        if (!from.sources.size) {
            from.opaque = true;
            blocked.add(from);
        }
    propagate(blocked);
    // Check the inputs feeding records first. A later incompatible local
    // cast must not retract all of a module's public parameter contracts.
    const selected = new Set(
        [...slots.values()].filter(({ decl }) => {
            if (!storedRecords) return !recordsOnly || ts.isPropertySignature(decl);
            if (ts.isParameter(decl)) return ts.isArrowFunction(decl.parent) && ts.isCallExpression(decl.parent.parent);
            if (!ts.isPropertySignature(decl) || !ts.isTypeLiteralNode(decl.parent)) return false;
            const param = decl.parent.parent;
            return ts.isParameter(param) && ts.isConstructorDeclaration(param.parent);
        })
    );
    if (recordsOnly || storedRecords) for (const current of selected) for (const input of current.inputs) selected.add(input);
    const changes = [];
    for (const { decl, sources, missing, opaque } of selected) {
        if (opaque || sources.size !== 1) continue;
        const node = decl.type;
        const [candidate] = sources;
        if (
            storedRecords &&
            ts.isTypeLiteralNode(node) &&
            node.members.length &&
            (typeof candidate === 'string' ||
                !candidate.members ||
                !node.members.every((m) => candidate.members.has(m.name.text)) ||
                !compatibleOrigins(node, candidate))
        )
            continue;
        const group =
            typeof candidate === 'string'
                ? { file: decl.getSourceFile(), edits: [[node.getStart(), node.end, candidate]] }
                : replacement({ node, candidate }, checker);
        if (!group) continue;
        if (missing & F.Null) group.edits[0][2] += ' | null';
        if (missing & F.Undefined && !decl.questionToken) group.edits[0][2] += ' | undefined';
        group.field = true;
        changes.push(group);
    }
    return changes;
}
