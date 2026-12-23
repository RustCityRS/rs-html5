import { parameters, ts, walk } from './compiler.mjs';
import { factoryUsers } from './factory-users.mjs';

const exported = (node) => !!(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export);

function sameParameters(left, right) {
    return (
        left.length === right.length &&
        left.every((p, index) => {
            const q = right[index];
            return (
                ts.isIdentifier(p.name) &&
                ts.isIdentifier(q.name) &&
                !p.initializer &&
                !q.initializer &&
                !p.dotDotDotToken &&
                !q.dotDotDotToken &&
                !p.modifiers &&
                !q.modifiers &&
                !!p.questionToken === !!q.questionToken &&
                p.type?.getText() === q.type?.getText()
            );
        })
    );
}

// Only fold the empty bridge and a direct, positional forwarding factory.
// An overload, a default argument or an extra statement can change the call.
function candidate(file, statement) {
    if (
        !ts.isVariableStatement(statement) ||
        !exported(statement) ||
        statement.declarationList.declarations.length !== 1 ||
        !(statement.declarationList.flags & ts.NodeFlags.Const)
    )
        return;
    const decl = statement.declarationList.declarations[0];
    const arrow = decl.initializer;
    if (!ts.isIdentifier(decl.name) || decl.type || !arrow || !ts.isArrowFunction(arrow) || arrow.modifiers || arrow.typeParameters) return;
    const name = decl.name.text;
    if (arrow.type && arrow.type.getText() !== name) return;
    let body = arrow.body;
    if (ts.isBlock(body)) {
        if (body.statements.length !== 1 || !ts.isReturnStatement(body.statements[0])) return;
        body = body.statements[0].expression;
    }
    if (
        !body ||
        !ts.isNewExpression(body) ||
        body.typeArguments ||
        !ts.isIdentifier(body.expression) ||
        body.expression.text !== name + 'Impl' ||
        body.arguments?.length !== arrow.parameters.length ||
        !body.arguments.every((a, i) => ts.isIdentifier(a) && a.text === arrow.parameters[i].name.text)
    )
        return;
    const impl = body.expression.text;
    const api = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
    const bridge = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === impl);
    const cls = file.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === impl);
    if (
        !api ||
        !exported(api) ||
        api.typeParameters ||
        api.heritageClauses ||
        !bridge ||
        bridge.members.length ||
        bridge.modifiers ||
        bridge.typeParameters ||
        bridge.heritageClauses?.length !== 1 ||
        bridge.heritageClauses[0].types.length !== 1 ||
        bridge.heritageClauses[0].types[0].getText() !== name ||
        !cls ||
        cls.modifiers ||
        cls.heritageClauses ||
        cls.typeParameters ||
        cls.end > statement.pos
    )
        return;
    const constructors = cls.members.filter(ts.isConstructorDeclaration);
    if (
        constructors.length !== 1 ||
        !constructors[0].body ||
        constructors[0].modifiers ||
        !sameParameters(arrow.parameters, constructors[0].parameters)
    )
        return;
    const fields = [];
    const methods = cls.members.filter(ts.isMethodDeclaration);
    for (const m of api.members) {
        if (ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type) {
            fields.push(m);
            continue;
        }
        if (!ts.isMethodSignature(m) || m.typeParameters || m.questionToken) return;
        const implementation = methods.find((d) => d.name.getText() === m.name.getText());
        if (
            !implementation?.body ||
            implementation.modifiers ||
            implementation.typeParameters ||
            implementation.type?.getText() !== m.type?.getText() ||
            !sameParameters(m.parameters, parameters(implementation))
        )
            return;
    }
    let safe = true;
    walk(file, (n) => {
        if (!ts.isIdentifier(n)) return;
        if (n.text === impl && n !== cls.name && n !== bridge.name && n !== body.expression) safe = false;
        if (n.text === 'arguments' && n.pos >= constructors[0].pos && n.end <= constructors[0].end) safe = false;
    });
    if (safe) return { file, decl, statement, api, bridge, cls, fields };
}

export function implementationClasses(program, files) {
    const candidates = new Map();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('Impl extends ')) continue;
        for (const statement of file.statements) {
            const entry = candidate(file, statement);
            if (entry) candidates.set(entry.decl, entry);
        }
    }
    if (!candidates.size) return [];
    const checker = program.getTypeChecker();
    // Namespace imports can hide indirect calls outside the named bindings
    // followed by factoryUsers.
    for (const file of files) {
        for (const s of file.statements) {
            if (!ts.isImportDeclaration(s)) continue;
            const bindings = s.importClause?.namedBindings;
            if (!bindings || !ts.isNamespaceImport(bindings)) continue;
            const source = checker.getSymbolAtLocation(s.moduleSpecifier)?.valueDeclaration;
            for (const [decl, entry] of candidates) if (entry.file === source) candidates.delete(decl);
        }
    }
    const changes = new Map();
    function add(file, edit) {
        if (!changes.has(file)) changes.set(file, []);
        changes.get(file).push(edit);
    }
    for (const [decl, sites] of factoryUsers(files, checker, candidates)) {
        const { file, statement, api, bridge, cls, fields } = candidates.get(decl);
        for (const [owner, edit] of sites) add(owner, edit);
        for (const node of [api, bridge, statement]) add(file, [node.pos, node.end, '']);
        add(file, [cls.getStart(), cls.name.end, 'export class ' + decl.name.text]);
        // Type-only fields leave constructor writes and their original order intact.
        const declarations = fields.map((m) => file.text.slice(m.pos, m.getStart()) + m.getText());
        if (declarations.length) add(file, [cls.members.pos, cls.members.pos, declarations.join('') + '\n']);
    }
    return [...changes].map(([file, edits]) => ({ file, edits }));
}
