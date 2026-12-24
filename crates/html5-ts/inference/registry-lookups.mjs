import { ts, walk, K } from './compiler.mjs';
import { identities } from './identities.mjs';

const declaration = (c, n) => c.getSymbolAtLocation(n)?.valueDeclaration;
const equal = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const replace = (n, t) => [n.getStart(), n.end, t];

function entries(c, array, base, fn) {
    if (!array || !ts.isVariableDeclaration(array) || !ts.isIdentifier(array.name) || !(array.parent.flags & ts.NodeFlags.Const)) return;
    const init = array.initializer;
    if (
        !init ||
        !ts.isNewExpression(init) ||
        init.expression.text !== 'Array' ||
        init.arguments?.length !== 1 ||
        init.arguments[0].getText() !== '0' ||
        array.parent.parent.parent !== fn.body
    )
        return;
    const keys = new Map();
    let invalid = false,
        block;
    walk(fn.body, (n) => {
        if (!ts.isIdentifier(n) || n === array.name || n.text !== array.name.text || declaration(c, n) !== array) return;
        const access = n.parent;
        if (ts.isPropertyAccessExpression(access) && access.name.text === 'length' && !ts.isAssignmentTarget(access)) return;
        if (!ts.isElementAccessExpression(access) || access.expression !== n || ts.isDeleteExpression(access.parent)) {
            invalid = true;
            return;
        }
        if (!ts.isAssignmentTarget(access)) return;
        const store = access.parent;
        if (
            !equal(store) ||
            !ts.isExpressionStatement(store.parent) ||
            store.left !== access ||
            !ts.isNewExpression(store.right) ||
            !ts.isIdentifier(store.right.expression) ||
            !ts.isPropertyAccessExpression(access.argumentExpression)
        ) {
            invalid = true;
            return;
        }
        const key = access.argumentExpression,
            value = c.getTypeAtLocation(key);
        const target = c.getTypeAtLocation(store.right);
        if (
            !value.isNumberLiteral() ||
            keys.has(value.value) ||
            value.value < 0 ||
            !Number.isInteger(value.value) ||
            !c.isTypeAssignableTo(target, base) ||
            !target.symbol?.declarations?.some(ts.isClassDeclaration)
        ) {
            invalid = true;
            return;
        }
        const parent = store.parent.parent;
        block ??= parent;
        if (block !== parent || !ts.isBlock(block) || !ts.isIdentifier(key.expression)) {
            invalid = true;
            return;
        }
        keys.set(value.value, { key: key.getText(), type: store.right.expression.text });
    });
    if (invalid || keys.size < 2) return;
    if (block !== fn.body) {
        const test = block.parent;
        if (
            !ts.isIfStatement(test) ||
            test.parent !== fn.body ||
            test.thenStatement !== block ||
            !test.elseStatement ||
            !ts.isBlock(test.elseStatement) ||
            !ts.isThrowStatement(test.elseStatement.statements.at(-1) ?? test.elseStatement)
        )
            return;
    }
    return [...keys].sort(([a], [b]) => a - b).map(([, value]) => value);
}

// Both the exported contract and the local implementation use the
// registrations in this particular table. Numeric callers still receive
// the base contract. Never infer a specialization from a consumer cast.
function lookup(c, fn, stmt, index) {
    if (!ts.isExpressionStatement(stmt) || !equal(stmt.expression)) return;
    const { left, right } = stmt.expression;
    if (
        !ts.isPropertyAccessExpression(left) ||
        !ts.isIdentifier(left.name) ||
        !ts.isArrowFunction(right) ||
        right.typeParameters ||
        right.modifiers ||
        right.parameters.length !== 1 ||
        !ts.isBlock(right.body) ||
        right.body.statements.length !== 1
    )
        return;
    const [p] = right.parameters,
        [ret] = right.body.statements;
    if (
        p.type?.kind !== K.NumberKeyword ||
        !ts.isIdentifier(p.name) ||
        p.initializer ||
        p.questionToken ||
        !ts.isReturnStatement(ret) ||
        !ret.expression ||
        !ts.isElementAccessExpression(ret.expression) ||
        !ts.isIdentifier(ret.expression.expression) ||
        declaration(c, ret.expression.argumentExpression) !== p
    )
        return;
    const name = left.name.text,
        member = declaration(c, left.name);
    if (
        !member ||
        !ts.isPropertySignature(member) ||
        !ts.isInterfaceDeclaration(member.parent) ||
        member.getSourceFile() !== stmt.getSourceFile() ||
        !member.type ||
        !ts.isFunctionTypeNode(member.type) ||
        member.type.parameters.length !== 1 ||
        member.type.parameters[0].type?.kind !== K.NumberKeyword ||
        member.type.parameters[0].questionToken ||
        member.questionToken ||
        c.resolveName(name, stmt, ts.SymbolFlags.Value, true)
    )
        return;
    const result = member.type.type;
    const root = ts.isIntersectionTypeNode(result) ? result.types[0] : result;
    if (!ts.isTypeReferenceNode(root) || !ts.isIdentifier(root.typeName)) return;
    const base = c.getTypeFromTypeNode(root);
    if (!base.symbol?.declarations?.some(ts.isClassDeclaration)) return;
    const array = declaration(c, ret.expression.expression);
    const table = entries(c, array, base, fn);
    if (!table) return;
    const target = index.byType.get(c.getTypeAtLocation(left.expression));
    if (!target || target.kind !== 'instance') return;
    const overloads = table.map(({ key, type }) => name + '(' + p.name.text + ': typeof ' + key + '): ' + type + ';');
    overloads.push(name + '(' + p.name.text + ': number): ' + root.getText() + ';');
    const comment = member.getFullText().slice(0, member.getLeadingTriviaWidth()).trim();
    const marker = /^\/\/ \d+ obf: [\w$.]+$/.test(comment) ? comment + '\n' : '';
    const impl =
        overloads.map((s) => 'function ' + s).join('\n' + marker) +
        '\n' +
        marker +
        'function ' +
        name +
        '(' +
        p.getText() +
        ') ' +
        right.body.getText() +
        '\n' +
        left.getText() +
        ' = ' +
        name +
        ';';
    return { target, edits: [replace(member, overloads.join('\n' + marker)), replace(stmt, impl)] };
}

export function registryLookups(program, files) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('new Array<')) continue;
        for (const s of file.statements) {
            if (!ts.isVariableStatement(s)) continue;
            for (const decl of s.declarationList.declarations) {
                const fn = decl.initializer;
                if (!fn || !ts.isArrowFunction(fn) || !ts.isBlock(fn.body)) continue;
                for (const stmt of fn.body.statements) {
                    const result = lookup(c, fn, stmt, index);
                    if (result) groups.push({ file, edits: result.edits });
                }
            }
        }
    }
    return groups;
}
