import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const uses = (node, test) => {
    let found = false;
    walk(node, (n) => {
        if (test(n)) found = true;
    });
    return found;
};

// A helper applies the base function to this and a static block establishes
// the same prototype chain. Native construction is equivalent only when the
// initializer cannot replace the instance or inspect new.target.
function recover(file, cls, checker) {
    if (!cls.name || cls.heritageClauses || cls.typeParameters || cls.modifiers) return;
    const bridge = checker.getSymbolAtLocation(cls.name)?.declarations?.find(ts.isInterfaceDeclaration);
    if (!bridge || bridge.members.length || bridge.heritageClauses?.length !== 1) return;
    const ref = bridge.heritageClauses[0].types[0];
    const api = checker.getSymbolAtLocation(ref.expression)?.declarations?.find(ts.isInterfaceDeclaration);
    if (!api || api.getSourceFile() !== file || api.heritageClauses?.length !== 1) return;
    const contract = api.heritageClauses[0].types[0];
    if (contract.expression.getText() !== 'Omit' || contract.typeArguments?.length !== 2) return;
    const base = contract.typeArguments[0].getText();
    const binding = api.name.text + 'Base';
    if (file.text.includes(binding)) return;
    const block = cls.members.find(ts.isClassStaticBlockDeclaration);
    const setup = block?.body.statements[0];
    if (
        !setup ||
        !ts.isExpressionStatement(setup) ||
        !ts.isCallExpression(setup.expression) ||
        setup.expression.expression.getText() !== 'Object.setPrototypeOf' ||
        setup.expression.arguments.map((a) => a.getText()).join(',') !== 'this.prototype,' + base + '.prototype'
    )
        return;
    const ctor = cls.members.find(ts.isConstructorDeclaration);
    if (!ctor?.body || cls.members.some(ts.isPropertyDeclaration)) return;
    const calls = [];
    walk(ctor.body, (n) => {
        if (!ts.isCallExpression(n) || n.arguments[0]?.kind !== K.ThisKeyword || n.arguments[1]?.getText() !== base) return;
        const target = raw(n.expression);
        if (ts.isPropertyAccessExpression(target) && raw(target.expression).getText() === 'globalThis') calls.push(n);
    });
    if (calls.length !== 1) return;
    const call = calls[0];
    const helper = checker.getSymbolAtLocation(raw(call.expression).name)?.valueDeclaration;
    if (
        !helper ||
        helper.parent.name?.text !== 'RuntimeHelpers' ||
        !helper.type ||
        !ts.isFunctionTypeNode(helper.type) ||
        helper.type.parameters.length !== 3 ||
        !helper.type.parameters[2].dotDotDotToken
    )
        return;
    const stmt = call.parent;
    if (!ts.isExpressionStatement(stmt) || stmt.parent !== ctor.body) return;
    if (uses(ctor, (n) => n.kind === K.ThisKeyword && n !== call.arguments[0] && n.pos < call.end)) return;
    const symbol = checker.getSymbolAtLocation(call.arguments[1]);
    if (!(symbol?.flags & ts.SymbolFlags.Alias)) return;
    const decl = checker.getAliasedSymbol(symbol).valueDeclaration;
    if (!decl?.initializer) return;
    const init = raw(decl.initializer);
    if (!ts.isFunctionExpression(init) || uses(init.body, (n) => (ts.isReturnStatement(n) && n.expression) || ts.isMetaProperty(n))) return;
    const signatures = checker.getTypeAtLocation(call.arguments[1]).getConstructSignatures();
    const args = call.arguments.slice(2);
    if (
        signatures.length !== 1 ||
        signatures[0].parameters.length !== args.length ||
        args.some(
            (arg, i) =>
                !checker.isTypeAssignableTo(
                    checker.getTypeAtLocation(arg),
                    checker.getTypeOfSymbolAtLocation(signatures[0].parameters[i], call)
                )
        )
    )
        return;
    const inherited = checker.getTypeAtLocation(contract);
    if (cls.members.some((m) => m.name && inherited.getProperty(m.name.text))) return;
    // Only methods with an incompatible public override need to be omitted.
    // If the parent already supplies an identical data field, inherit it.
    const parent = signatures[0].getReturnType();
    const omitted = contract.typeArguments[1];
    const keys = ts.isUnionTypeNode(omitted) ? omitted.types : [omitted];
    const keep = keys.filter((k) => {
        if (!ts.isLiteralTypeNode(k) || !ts.isStringLiteral(k.literal)) return true;
        const key = k.literal.text;
        const original = parent.getProperty(key)?.valueDeclaration;
        const child = api.members.find((m) => m.name?.text === key);
        return (
            !original ||
            !child ||
            !ts.isPropertySignature(child) ||
            !ts.isPropertySignature(original) ||
            child.type?.getText() !== original.type?.getText()
        );
    });
    const type = keep.length ? 'Omit<' + base + ', ' + keep.map((k) => k.getText()).join(' | ') + '>' : base;
    const text = 'const ' + binding + ': new (...args: ConstructorParameters<typeof ' + base + '>) => ' + type + ' = ' + base + ';';
    return [
        [bridge.pos, bridge.pos, '\n' + text + '\n'],
        [cls.name.end, cls.name.end, ' extends ' + binding],
        [call.getStart(), call.end, 'super(' + args.map((a) => a.getText()).join(', ') + ')'],
        [setup.pos, setup.end, '']
    ];
}

export function nativeBases(program, files) {
    const result = [];
    const checker = program.getTypeChecker();
    for (const file of files) {
        if (!file.text.includes('Object.setPrototypeOf(this.prototype,')) continue;
        const edits = [];
        for (const cls of file.statements.filter(ts.isClassDeclaration)) edits.push(...(recover(file, cls, checker) ?? []));
        if (edits.length) result.push({ file, edits });
    }
    return result;
}
