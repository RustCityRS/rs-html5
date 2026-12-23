import { ts, walk } from './compiler.mjs';

// The value export remains callable. Its type export denotes exactly the
// implementation class, whose fields have already been materialized.
function replacements(file, checker) {
    const interfaces = new Map();
    const classes = [];
    const names = new Map();
    walk(file, (n) => {
        if (ts.isInterfaceDeclaration(n) && !n.typeParameters) interfaces.set(n.name.text, n);
        if (ts.isClassDeclaration(n) && n.name?.text.endsWith('Impl') && !n.typeParameters) classes.push(n);
        if (ts.isTypeReferenceNode(n) && ts.isIdentifier(n.typeName)) {
            const key = n.typeName.text;
            if (!names.has(key)) names.set(key, []);
            names.get(key).push(n.typeName);
        }
    });
    const edits = [];
    const removed = new Set();
    const uses = [];
    for (const cls of classes) {
        const name = cls.name.text.slice(0, -4);
        const api = interfaces.get(name);
        if (!api || removed.has(api) || interfaces.has(cls.name.text)) continue;
        const shape = checker.getTypeAtLocation(api);
        const implementation = checker.getTypeAtLocation(cls);
        if (
            !checker.isTypeAssignableTo(implementation, shape) ||
            implementation.getProperties().some((p) => !shape.getProperty(p.name)) ||
            shape.getProperties().some((p) => !implementation.getProperty(p.name))
        )
            continue;
        const exported = ts.getCombinedModifierFlags(api) & ts.ModifierFlags.Export;
        if (exported || cls.parent === api.parent) {
            if (cls.parent !== api.parent) continue;
            edits.push([api.getStart(), api.end, (exported ? 'export ' : '') + 'type ' + name + ' = ' + cls.name.text + ';']);
        } else {
            // The per-update classes are local to the decoder. Only use a
            // local type when every reference is actually within that scope.
            const symbol = checker.getSymbolAtLocation(api.name);
            const references = (names.get(name) ?? []).filter((n) => checker.getSymbolAtLocation(n) === symbol);
            if (
                !references.length ||
                references.some((n) => checker.resolveName(cls.name.text, n, ts.SymbolFlags.Type, false)?.valueDeclaration !== cls)
            )
                continue;
            edits.push([api.pos, api.end, '']);
            for (const n of references) uses.push([n.getStart(), n.end, cls.name.text]);
        }
        // The interface supplied the implicit receiver. Keeping a separate
        // explicit receiver would make every extracted method require a
        // full instance even where the original public signature did not.
        for (const method of cls.members) {
            if (!ts.isMethodDeclaration(method) || !method.body) continue;
            const first = method.parameters[0];
            const receiver = first?.name.getText() === 'this' && first.type?.getText() === name;
            const signature = api.members.find((m) => ts.isMethodSignature(m) && m.name.getText() === method.name.getText());
            if (!signature) continue;
            let exactReceiver = false;
            if (receiver)
                walk(method.body, (n) => {
                    if (n.kind === ts.SyntaxKind.ThisKeyword && !ts.isPropertyAccessExpression(n.parent)) exactReceiver = true;
                });
            const params = method.parameters.slice(receiver ? 1 : 0);
            if (
                exactReceiver ||
                params.length !== signature.parameters.length ||
                params.some(
                    (p, i) =>
                        p.type?.getText() !== signature.parameters[i].type?.getText() ||
                        !!p.questionToken !== !!signature.parameters[i].questionToken
                )
            ) {
                const prefix = ts.getCombinedModifierFlags(method) & ts.ModifierFlags.Override ? 'override ' : '';
                edits.push([method.getStart(), method.getStart(), prefix + signature.getText() + '\n']);
            } else if (receiver) edits.push([first.getStart(), method.parameters[1]?.getStart() ?? first.end, '']);
        }
        removed.add(api);
    }
    return edits.concat(uses.filter(([start]) => !edits.some(([a, b]) => a <= start && start < b)));
}

export function implementationTypes(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (file.isDeclarationFile || !file.text.includes('Impl') || !file.text.includes('interface ')) continue;
        const edits = replacements(file, checker);
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
