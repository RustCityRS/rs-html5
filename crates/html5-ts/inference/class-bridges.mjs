import { K, ts, walk } from './compiler.mjs';

function marker(decl) {
    const source = decl.getSourceFile().text;
    const comments = ts.getLeadingCommentRanges(source, decl.pos) ?? [];
    return comments
        .map(({ pos, end }) => source.slice(pos, end))
        .filter((s) => s.includes(' obf: '))
        .join('\n');
}

function bridge(checker, file, node) {
    if (node.members.length || node.typeParameters || node.heritageClauses?.length !== 1) return;
    const [base, extra] = node.heritageClauses[0].types;
    if (!base || extra || base.typeArguments || !ts.isIdentifier(base.expression)) return;
    const cls = checker.getSymbolAtLocation(node.name)?.valueDeclaration;
    if (!cls || !ts.isClassDeclaration(cls) || cls.parent !== node.parent || cls.typeParameters) return;
    const api = checker.getTypeAtLocation(base);
    const own = new Set(
        cls.members.filter((m) => m.name && !(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static)).map((m) => m.name.text)
    );
    const parent = cls.heritageClauses?.find((h) => h.token === K.ExtendsKeyword)?.types[0];
    const inherited = parent && checker.getTypeAtLocation(parent);
    const edits = [[node.pos, node.end, '']];
    const fields = [];
    let abstract = false;
    for (const property of api.getProperties()) {
        const key = property.name;
        if (own.has(key) || inherited?.getProperty(key)) continue;
        const decl = property.valueDeclaration ?? property.declarations?.[0];
        if (!decl || !decl.name || !ts.isIdentifier(decl.name)) return;
        const comment = marker(decl);
        if (comment) fields.push(comment);
        if (decl.getSourceFile() === file && ts.isPropertySignature(decl)) {
            fields.push(decl.getText());
        } else if (decl.getSourceFile() === file && ts.isMethodSignature(decl)) {
            // A subclass supplies this method (e.g. the stream's block reader).
            abstract = true;
            fields.push('abstract ' + decl.getText());
        } else {
            // Object.setPrototypeOf supplies inherited methods in the older
            // prototype chains. Reference their signatures in the original scope.
            const owner = decl.parent.name?.text;
            const symbol = owner && checker.resolveName(owner, cls, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false);
            const prototype = symbol && checker.getTypeOfSymbolAtLocation(symbol, cls).getProperty('prototype');
            const proto = prototype && checker.getTypeOfSymbolAtLocation(prototype, cls);
            const type = proto?.getProperty(key)
                ? 'typeof ' + owner + '.prototype.' + key
                : checker.typeToString(checker.getTypeOfSymbolAtLocation(property, cls), cls, ts.TypeFormatFlags.NoTruncation);
            fields.push(key + (property.flags & ts.SymbolFlags.Optional ? '?' : '') + ': ' + type + ';');
        }
    }
    if (abstract) {
        const keyword = cls.getChildren().find((n) => n.kind === K.ClassKeyword);
        edits.push([keyword.getStart(), keyword.getStart(), 'abstract ']);
        walk(file, (n) => {
            if (!ts.isConstructorTypeNode(n) || n.modifiers || !ts.isTypeReferenceNode(n.type)) return;
            if (checker.getSymbolAtLocation(n.type.typeName)?.valueDeclaration === cls)
                edits.push([n.getStart(), n.getStart(), 'abstract ']);
        });
    }
    if (fields.length) edits.push([cls.members.pos, cls.members.pos, '\n' + fields.join('\n') + '\n']);
    return edits;
}

export function classBridges(program, files) {
    const checker = program.getTypeChecker();
    const result = [];
    for (const file of files) {
        if (!file.text.includes(' extends ') || !file.text.includes('class ') || file.isDeclarationFile) continue;
        const edits = [];
        walk(file, (n) => {
            if (ts.isInterfaceDeclaration(n)) edits.push(...(bridge(checker, file, n) ?? []));
        });
        if (edits.length) result.push({ file, edits });
    }
    return result;
}
