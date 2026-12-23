import { K, ts, walk } from './compiler.mjs';

const stat = (node) => ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Static;
const leading = (file, node) => (ts.getLeadingCommentRanges(file.text, node.pos) ?? []).map((r) => file.text.slice(r.pos, r.end));
const editsFor = (file, api, cls, checker) => {
    if (!api.members.length) return;
    if (api.typeParameters?.map((p) => p.getText()).join(',') !== cls.typeParameters?.map((p) => p.getText()).join(',')) return;
    const changes = [];
    const members = new Map(cls.members.filter((m) => m.name && !stat(m)).map((m) => [m.name.getText(), m]));
    const declarations = [];
    for (const member of api.members) {
        if (!member.name || !ts.isIdentifier(member.name)) return;
        const implementation = members.get(member.name.text);
        if (implementation) {
            if (ts.isMethodSignature(member) && !ts.isMethodDeclaration(implementation)) return;
            const missing = leading(file, member).filter((c) => !leading(file, implementation).includes(c));
            if (missing.length) changes.push([implementation.getStart(), implementation.getStart(), missing.join('\n') + '\n']);
            continue;
        }
        if (ts.isMethodSignature(member) && member.type && !member.typeParameters) {
            const params = member.parameters.map((p) => p.getText()).join(', ');
            declarations.push(...leading(file, member), member.name.text + ': (' + params + ') => ' + member.type.getText() + ';');
            continue;
        }
        if (!ts.isPropertySignature(member) || !member.type) return;
        // Leave initializer evaluation and ordering in the constructor.
        declarations.push(...leading(file, member), member.getText());
    }
    if (api.heritageClauses && !cls.heritageClauses) {
        if (!prototypeBase(file, api, cls, changes, checker)) return;
    }
    changes.push([api.pos, api.end, '\n']);
    if (declarations.length) changes.push([cls.members.pos, cls.members.pos, '\n' + declarations.join('\n') + '\n']);
    return changes;
};

// A few UI classes install a parent prototype by hand and invoke its
// initializer through the browser runtime's apply helper. The inherited
// surface excludes methods whose signatures the subclass specializes.
function prototypeBase(file, api, cls, changes, checker) {
    const base = api.heritageClauses[0].types[0];
    if (base.expression.getText() !== 'Omit' || base.typeArguments?.length !== 2) return false;
    const name = base.typeArguments[0].getText();
    const constructor = cls.members.find(ts.isConstructorDeclaration);
    if (!constructor?.body) return false;
    const call = constructor.body.statements.at(-1);
    if (!call || !ts.isExpressionStatement(call) || !ts.isCallExpression(call.expression)) return false;
    const [receiver, owner, ...args] = call.expression.arguments;
    if (
        receiver?.kind !== K.ThisKeyword ||
        owner?.getText() !== name ||
        args.length !== constructor.parameters.length ||
        args.some((a, i) => a.getText() !== constructor.parameters[i].name.getText())
    )
        return false;
    const setup = cls.members.find(ts.isClassStaticBlockDeclaration)?.body.statements[0];
    if (
        !setup ||
        !ts.isExpressionStatement(setup) ||
        !ts.isCallExpression(setup.expression) ||
        setup.expression.expression.getText() !== 'Object.setPrototypeOf' ||
        setup.expression.arguments[0]?.getText() !== 'this.prototype' ||
        setup.expression.arguments[1]?.getText() !== name + '.prototype'
    )
        return false;
    const before = constructor.body.statements.slice(0, -1);
    if (
        !before.every(
            (s) =>
                ts.isExpressionStatement(s) &&
                ts.isBinaryExpression(s.expression) &&
                s.expression.operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(s.expression.left) &&
                s.expression.left.expression.kind === K.ThisKeyword &&
                s.expression.right.getText() === 'undefined' &&
                !checker.getTypeFromTypeNode(base.typeArguments[0]).getProperty(s.expression.left.name.text)
        )
    )
        return false;
    const parent = cls.name.text + 'Base';
    if (checker.resolveName(parent, cls, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true)) return false;
    const binding =
        'const ' + parent + ': new (...args: ConstructorParameters<typeof ' + name + '>) => ' + base.getText() + ' = ' + name + ';';
    changes.push([cls.pos, cls.pos, '\n\n' + binding + '\n'], [cls.name.end, cls.name.end, ' extends ' + parent]);
    changes.push([
        constructor.body.statements.pos,
        call.end,
        '\nsuper(' + args.map((a) => a.getText()).join(', ') + ');\n' + before.map((s) => s.getText()).join('\n')
    ]);
    changes.push([setup.pos, setup.end, '']);
    return true;
}

export function classContracts(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('interface ') || !file.text.includes('class ')) continue;
        const edits = [];
        walk(file, (n) => {
            if (!ts.isInterfaceDeclaration(n)) return;
            const symbol = checker.getSymbolAtLocation(n.name);
            const cls = symbol?.valueDeclaration;
            if (!cls || !ts.isClassDeclaration(cls) || cls.parent !== n.parent || symbol.declarations.length !== 2) return;
            const changes = editsFor(file, n, cls, checker);
            if (changes) edits.push(...changes);
        });
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
