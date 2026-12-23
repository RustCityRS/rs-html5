import { dirname, relative } from 'node:path';
import { ts, walk } from './compiler.mjs';
import { declarationStart } from './record-types.mjs';

function unwrapped(node) {
    while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

// Identify the record by its producers. A field present on only some group
// constants (the file bit count) is optional. Its spelling varies by archive.
function groupFields(file, checker) {
    const records = [];
    walk(file, (node) => {
        if (!ts.isObjectLiteralExpression(node) || !node.properties.some((p) => p.name?.text === 'priority')) return;
        records.push(node.properties);
    });
    const fields = new Map();
    for (const record of records)
        for (const field of record) {
            if (!ts.isPropertyAssignment(field) || !ts.isIdentifier(field.name)) continue;
            const type = checker.getTypeAtLocation(field.initializer);
            if (type.flags & ts.TypeFlags.NumberLike) fields.set(field.name.text, (fields.get(field.name.text) ?? 0) + 1);
        }
    return new Map([...fields].map(([key, count]) => [key, count !== records.length]));
}

// A configuration list is a generic factory. Use one result type for the
// constructor, LRU cache, public lookup and decode callback. The archive
// override and the split-group path are independent optional inputs.
export function configLists(program, files) {
    const groups = files.find((f) => f.fileName.endsWith('/Js5ConfigGroup.ts'));
    if (!groups) return [];
    const checker = program.getTypeChecker();
    const fields = groupFields(groups, checker);
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('configGroup:') || !file.text.includes('new LRUCache') || !file.text.includes('myID:')) continue;
        const interfaces = file.statements.filter(ts.isInterfaceDeclaration);
        const options = interfaces.find((d) => d.members.some((m) => m.name?.text === 'configGroup'));
        if (!options) continue;
        const factory = file.statements
            .filter(ts.isVariableStatement)
            .flatMap((s) => [...s.declarationList.declarations])
            .find((d) => ts.isArrowFunction(d.initializer ?? d) && d.initializer.parameters[0]?.type?.getText() === options.name.text);
        if (!factory) continue;
        const api = interfaces.find((d) => d.name.text === factory.name.text);
        const lookup = api?.members.find((m) => m.name?.text === 'list');
        const fn = factory.initializer;
        if (!lookup || !ts.isFunctionTypeNode(lookup.type) || !ts.isBlock(fn.body) || api.typeParameters) continue;
        const locals = fn.body.statements.filter(ts.isVariableStatement).flatMap((s) => [...s.declarationList.declarations]);
        const archive = locals.find(
            (d) => d.initializer && ts.isPropertyAccessExpression(d.initializer) && d.initializer.expression.getText() === 'Js5Archive'
        );
        const cache = locals.find(
            (d) => d.initializer && ts.isNewExpression(d.initializer) && d.initializer.expression.getText() === 'LRUCache'
        );
        const bindings = new Map();
        let create;
        walk(fn.body, (n) => {
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
                const right = unwrapped(n.right);
                if (
                    ts.isPropertyAccessExpression(right) &&
                    checker.getSymbolAtLocation(right.expression) === checker.getSymbolAtLocation(fn.parameters[0].name)
                ) {
                    const decl = checker.getSymbolAtLocation(unwrapped(n.left))?.valueDeclaration;
                    if (locals.includes(decl)) bindings.set(right.name.text, decl);
                }
            }
            if (
                ts.isCallExpression(n) &&
                n.arguments.length === 1 &&
                ts.isObjectLiteralExpression(n.arguments[0]) &&
                n.arguments[0].properties.some((p) => p.name?.text === 'myID')
            )
                create = n;
        });
        if (!create || !archive || !cache) continue;
        const ctor = checker.getSymbolAtLocation(unwrapped(create.expression))?.valueDeclaration;
        const pair = create.arguments[0].properties;
        const owner = pair.find((p) => p.name?.text !== 'myID');
        const provider = bindings.get('js5ResourceProvider'),
            group = bindings.get('configGroup');
        const groupDecl = interfaces.find((d) => d.name.text === group?.type?.getText());
        const providerDecl = interfaces.find((d) => d.name.text === provider?.type?.types?.[0].getText());
        if (!owner || !ctor || !groupDecl || !providerDecl || !groupDecl.members.every((m) => fields.has(m.name.text))) continue;
        const edits = [];
        const set = (node, text) => edits.push([node.getStart(), node.end, text]);
        const add = (pos, text) => edits.push([pos, pos, text]);
        const archiveType = 'typeof ' + archive.initializer.getText();
        const generic = api.name.text + '<T>';
        const constructorType = '(arg0: { myID: number; ' + owner.name.text + ': ' + generic + ' }) => T';
        const types = new Map([
            [provider, 'typeof Js5ResourceProvider'],
            [group, 'Js5ConfigGroup'],
            [archive, archiveType],
            [ctor, constructorType]
        ]);
        const packetPath = file.statements
            .find((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/js5/Js5ResourceProvider'))
            .moduleSpecifier.text.replace(/js5\/Js5ResourceProvider$/, 'bytepacking/Packet');
        add(0, "import type { Packet } from '" + packetPath + "';\n");
        add(options.name.end, '<T>');
        add(api.name.end, '<T>');
        set(lookup.type.type, 'T | null');
        add(fn.getStart(), '<T extends { decode(arg0: Packet): void }>');
        add(fn.parameters[0].type.end, '<T>');
        add(cache.initializer.expression.end, '<T>');
        set(groupDecl.name, 'Js5ConfigGroup');
        for (const field of groupDecl.members) {
            if (fields.get(field.name.text)) add(field.name.end, '?');
            set(field.type, 'number');
        }
        edits.push([declarationStart(providerDecl), providerDecl.end, '']);
        for (const field of options.members) {
            const target = bindings.get(field.name.text);
            if (!types.has(target)) continue;
            if (target === archive && !field.questionToken) add(field.name.end, '?');
            set(field.type, types.get(target));
        }
        // Some older scripts probe the archive, rather than the group, for
        // the optional flag. Preserve that original receiver and branch.
        let probed;
        walk(fn.body, (n) => {
            if (
                ts.isPropertyAccessExpression(n) &&
                fields.get(n.name.text) &&
                checker.getSymbolAtLocation(unwrapped(n.expression))?.valueDeclaration === archive
            )
                probed = n.name.text;
        });
        for (const [decl, name] of types) {
            const text = decl === archive && probed ? name + ' & { ' + probed + '?: number }' : name;
            set(decl.type, text);
            if (decl.initializer?.kind === ts.SyntaxKind.NullKeyword) edits.push([decl.type.end, decl.initializer.end, '']);
        }
        const loader = ts.findAncestor(create, (n) => ts.isArrowFunction(n));
        set(loader.parameters[0].type, 'number');
        for (const field of api.members) {
            if (field.type && ts.isFunctionTypeNode(field.type) && field.type.type.getText() === 'typeof Js5ResourceProvider | null')
                set(field.type.type, 'typeof Js5ResourceProvider');
        }
        function visit(n) {
            if (ts.isTypeNode(n)) return;
            if (
                ts.isVariableDeclaration(n) &&
                !n.initializer &&
                n.type?.kind === ts.SyntaxKind.UnknownKeyword &&
                ts.findAncestor(n, ts.isArrowFunction) === loader
            )
                set(n.type, 'Packet | null | undefined');
            if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isNonNullExpression(n)) {
                const raw = unwrapped(n);
                if (ts.isObjectLiteralExpression(raw)) {
                    if (ts.isAsExpression(n) && n.type.getText() === api.name.text) add(n.type.end, '<T>');
                } else if (raw !== n) {
                    // An index can be absent before the provider is ready.
                    // The archive immediately dereferences it at these sites.
                    const index =
                        ts.isCallExpression(raw) &&
                        ts.isPropertyAccessExpression(unwrapped(raw.expression)) &&
                        checker.getSymbolAtLocation(unwrapped(unwrapped(raw.expression).expression))?.valueDeclaration === provider;
                    edits.push([n.getStart(), raw.getStart(), ''], [raw.end, n.end, index ? '!' : '']);
                    if (
                        probed &&
                        ts.isPropertyAccessExpression(raw) &&
                        raw.name.text === probed &&
                        ts.isCallExpression(n.parent) &&
                        n.parent.arguments.length === 1
                    ) {
                        // Shift counts are converted to uint32 by JavaScript.
                        // An absent count shifts by zero on these captures.
                        add(raw.end, ' ?? 0');
                    }
                    visit(raw);
                    return;
                }
            }
            ts.forEachChild(n, visit);
        }
        visit(fn.body);
        changes.push({ file, edits });
        const registered = new Set();
        const ctorField = [...bindings].find(([, value]) => value === ctor)[0];
        for (const consumer of files) {
            if (consumer === file || !consumer.text.includes(factory.name.text)) continue;
            const calls = [];
            walk(consumer, (n) => {
                if (!ts.isCallExpression(n) || n.arguments.length !== 1 || !ts.isObjectLiteralExpression(n.arguments[0])) return;
                const target = unwrapped(n.expression);
                if (!ts.isIdentifier(target) || target.text !== factory.name.text) return;
                const symbol = checker.getSymbolAtLocation(target);
                if (!(symbol?.flags & ts.SymbolFlags.Alias) || !checker.getAliasedSymbol(symbol).declarations?.includes(factory)) return;
                if (target !== n.expression) calls.push([n.expression.getStart(), n.expression.end, target.text]);
                const value = n.arguments[0].properties.find((p) => p.name?.text === ctorField)?.initializer;
                const ref = value && checker.getSymbolAtLocation(value);
                if (ref?.flags & ts.SymbolFlags.Alias) registered.add(checker.getAliasedSymbol(ref).valueDeclaration.getSourceFile());
            });
            if (calls.length) changes.push({ file: consumer, edits: calls });
        }
        for (const target of registered) {
            const uses = target.statements.filter(ts.isInterfaceDeclaration);
            const opts = uses.find(
                (d) =>
                    d.members.some((m) => m.name?.text === owner.name.text && m.type?.getText().includes('getFile:')) &&
                    d.members.some((m) => m.name?.text === 'myID')
            );
            if (!opts) continue;
            const impl = uses.find((d) => d.members.some((m) => m.name?.text === 'decode'));
            const view = uses.find((d) => d.members.length === 1 && d.members[0].type?.getText().includes('getFile:'));
            if (!view || !impl) continue;
            const full = api.name.text + '<' + impl.name.text + '>';
            const path = relative(dirname(target.fileName), file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
            const links = [
                [0, 0, 'import type { ' + api.name.text + " } from '" + path + "';\n"],
                [declarationStart(view), view.end, '']
            ];
            const property = opts.members.find((m) => m.name.text === owner.name.text);
            links.push([property.type.getStart(), property.type.end, full]);
            walk(target, (n) => {
                if (ts.isTypeReferenceNode(n) && n.typeName.text === view.name.text) links.push([n.getStart(), n.end, full]);
                if (
                    ts.isFunctionTypeNode(n) &&
                    n.parameters.length === 1 &&
                    ts.isIntersectionTypeNode(n.parent.parent) &&
                    n.parameters[0].type?.getText().includes('myID:') &&
                    n.type.getText().includes('decode:')
                )
                    links.push([n.getStart(), n.end, '(arg0: ' + opts.name.text + ') => ' + impl.name.text]);
                if (
                    ts.isNewExpression(n) &&
                    unwrapped(n.expression).getText() === 'Model' &&
                    n.arguments.length === 1 &&
                    unwrapped(n.expression) !== n.expression
                )
                    links.push([n.expression.getStart(), n.expression.end, 'Model']);
            });
            changes.push({ file: target, edits: links });
        }
        const service = files.find((f) => f.fileName.endsWith('/Js5ResourceProvider.ts'));
        if (service) {
            const optional = [];
            walk(service, (n) => {
                const fn =
                    ts.isPropertySignature(n) && n.name.text === 'getFile'
                        ? n.type
                        : ts.isBinaryExpression(n) && n.left.name?.text === 'getFile'
                          ? n.right
                          : undefined;
                if (!fn || (!ts.isFunctionTypeNode(fn) && !ts.isArrowFunction(fn)) || fn.parameters.length !== 6) return;
                const p = fn.parameters[4];
                if (!p.questionToken && p.type?.kind === ts.SyntaxKind.NumberKeyword) optional.push([p.name.end, p.name.end, '?']);
            });
            if (optional.length) changes.push({ file: service, edits: optional });
        }
    }
    return changes;
}
