import { identifier, K, ts, walk } from './compiler.mjs';
import { constructorGuard } from './constructor-guards.mjs';

// The var-to-let pass has to share one binding across repeated declarations.
// Once the branches have been reconstructed, independent loops and blocks
// can own their counters again, provided no read crosses a region boundary.
function region(ref) {
    const write = ref.parent;
    if (!ts.isBinaryExpression(write) || write.operatorToken.kind !== K.EqualsToken || write.left !== ref) return;
    const parent = write.parent;
    if (ts.isForStatement(parent) && parent.initializer === write) return parent;
    if (ts.isExpressionStatement(parent) && ts.isBlock(parent.parent)) return parent.parent;
}

function written(ref) {
    let value = ref;
    while (ts.isParenthesizedExpression(value.parent) || ts.isAsExpression(value.parent) || ts.isNonNullExpression(value.parent)) {
        value = value.parent;
    }
    return ts.isAssignmentTarget(value);
}

function localEdits(checker, decl, refs) {
    const statement = decl.parent.parent;
    const owner = ts.findAncestor(statement, ts.isFunctionLike);
    const siblings = statement.parent.statements;
    const next = siblings[siblings.indexOf(statement) + 1];
    // Removing a declaration must not promote an ordinary string literal
    // to a directive at the beginning of a function.
    if (next && ts.isExpressionStatement(next) && ts.isStringLiteral(next.expression)) return;
    const regions = [];
    let current;
    for (const ref of refs) {
        // A captured for-loop variable must retain one shared binding.
        if (ts.findAncestor(ref, (node) => ts.isFunctionLike(node) || ts.isClassLike(node)) !== owner) return;
        if (current && ref.end <= current.scope.end) {
            if (ref.end <= current.write.end) return; // self-reference in initializer
            if (written(ref)) current.mutable = true;
            continue;
        }
        const scope = region(ref);
        if (!scope || (current && scope.pos < current.scope.end)) return;
        current = { scope, write: ref.parent, mutable: false };
        regions.push(current);
    }

    const edits = [[statement.getStart(), statement.end, '']];
    for (const { write, mutable } of regions) {
        // Preserve widened unions and contextual types. Simple counters can
        // rely on the same primitive type inferred from their initializer.
        let annotation = '';
        if (decl.type) {
            const declared = checker.getTypeFromTypeNode(decl.type);
            const initial = checker.getTypeAtLocation(write.right);
            const actual = ts.isLiteralExpression(write.right) ? checker.getBaseTypeOfLiteralType(initial) : initial;
            if (declared !== actual || !(actual.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean))) {
                annotation = ': ' + decl.type.getText();
            }
        }
        edits.push([write.left.getStart(), write.left.end, (mutable ? 'let ' : 'const ') + decl.name.text + annotation]);
    }
    return edits;
}

// Accessors can also be installed by another module. Unknown computed
// accessor keys conservatively block field removal for the script.
export function accessor(node, getters) {
    if (ts.isGetAccessorDeclaration(node) || ts.isSetAccessorDeclaration(node)) {
        getters.add(node.name.text);
        return;
    }
    if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression)) return;
    const name = node.expression.name.text;
    const [target, key, descriptor] = node.arguments;
    if (name === '__defineGetter__' || name === '__defineSetter__') {
        getters.add(target && ts.isStringLiteralLike(target) ? target.text : undefined);
        return;
    }
    if (name !== 'defineProperties' && name !== 'defineProperty') return;
    // The receiver escape check handles direct writes to this. Other
    // constructors can use the same property spelling independently.
    if (target?.kind === K.ThisKeyword && ts.findAncestor(node, ts.isFunctionLike)?.kind === K.Constructor) return;
    if (name === 'defineProperties') {
        if (key && ts.isObjectLiteralExpression(key)) {
            for (const field of key.properties) getters.add(field.name?.text);
        } else getters.add(undefined);
        return;
    }
    if (descriptor && ts.isObjectLiteralExpression(descriptor)) {
        // The class emitter copies prototype descriptors in static blocks.
        // Any getters or setters on that prototype are recorded at their
        // declaration. An arbitrary descriptor spread is still a barrier.
        const block = ts.findAncestor(node, ts.isClassStaticBlockDeclaration);
        const copy = block && /Object\.getOwnPropertyDescriptors\(this\.prototype\)/.test(block.getText());
        if (
            !descriptor.properties.some((entry) => {
                if (ts.isSpreadAssignment(entry)) return !copy;
                return !entry.name?.text || entry.name.text === 'get' || entry.name.text === 'set';
            })
        )
            return;
    }
    getters.add(key && ts.isStringLiteralLike(key) ? key.text : undefined);
}

function placeholder(node, checker, accessors) {
    node = ts.skipParentheses(node);
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.CommaToken)
        return placeholder(node.left, checker, accessors) && placeholder(node.right, checker, accessors);
    if (
        !ts.isPropertyAccessExpression(node) ||
        node.expression.kind !== K.ThisKeyword ||
        node.name.text === '__proto__' ||
        accessors.has(node.name.text)
    )
        return false;
    const property = checker.getSymbolAtLocation(node.name);
    return property?.declarations?.every((d) => ts.isPropertySignature(d) || ts.isPropertyDeclaration(d));
}

// Only a fresh, unescaped class receiver is known here. A derived constructor
// can receive a Proxy from super(), and a callable initializer can run on an
// arbitrary object. Keep reads on those receivers, getters and methods.
function fields(checker, ctor, getters, edits) {
    if (!ctor.body || getters.has(undefined) || ctor.parent.heritageClauses?.some((clause) => clause.token === K.ExtendsKeyword)) return;
    if (ctor.parent.members.some((member) => ts.isPropertyDeclaration(member) && member.initializer)) return;
    let escaped = false;
    function visit(node) {
        if (ts.isArrowFunction(node)) escaped = true;
        if (escaped || ts.isFunctionLike(node)) return;
        if (ts.isExpressionStatement(node) && ts.isBlock(node.parent) && placeholder(node.expression, checker, getters)) {
            edits.push([node.getStart(), node.end, '']);
            return;
        }
        if (node.kind === K.ThisKeyword) {
            const access = node.parent;
            if (!ts.isPropertyAccessExpression(access) || getters.has(access.name.text) || access.name.text === '__proto__') {
                escaped = true;
                return;
            }
            const parent = access.parent;
            if (ts.isCallExpression(parent) && parent.expression === access) escaped = true;
        }
        ts.forEachChild(node, visit);
    }
    visit(ctor.body);
    constructorGuard(ctor, checker, getters, edits);
}

export function deadStatements(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    const getters = new Set();
    const constructors = [];
    for (const file of files) {
        const candidates = new Map();
        const names = new Set();
        let dynamic = false;
        walk(file, (node) => {
            accessor(node, getters);
            if (ts.isConstructorDeclaration(node)) constructors.push(node);
            if (ts.isWithStatement(node) || (identifier(node) && node.text === 'eval')) dynamic = true;
            if (!ts.isVariableStatement(node) || !ts.isBlock(node.parent) || !(node.declarationList.flags & ts.NodeFlags.Let)) return;
            const [decl, extra] = node.declarationList.declarations;
            if (extra || decl.initializer || !ts.isIdentifier(decl.name) || !ts.findAncestor(node, ts.isFunctionLike)) return;
            const symbol = checker.getSymbolAtLocation(decl.name);
            if (symbol?.declarations?.length !== 1) return;
            candidates.set(symbol, { decl, refs: [] });
            names.add(decl.name.text);
        });
        if (dynamic || !candidates.size) continue;
        walk(file, (node) => {
            if (!identifier(node) || !names.has(node.text)) return;
            const symbol =
                ts.isShorthandPropertyAssignment(node.parent) && node.parent.name === node
                    ? checker.getShorthandAssignmentValueSymbol(node.parent)
                    : checker.getSymbolAtLocation(node);
            candidates.get(symbol)?.refs.push(node);
        });
        for (const { decl, refs } of candidates.values()) {
            const edits = localEdits(checker, decl, refs);
            if (edits) changes.push({ file, edits, name: 'local ' + decl.name.text });
        }
    }
    for (const ctor of constructors) {
        const edits = [];
        fields(checker, ctor, getters, edits);
        if (edits.length) changes.push({ file: ctor.getSourceFile(), edits, name: 'constructor fields' });
    }
    return changes;
}
