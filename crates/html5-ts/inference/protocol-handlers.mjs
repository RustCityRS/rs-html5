import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// The enum pass emits an indexed row alias and a value exposing both the
// named rows and their lookup array. Resolve both by symbol within one script.
function registries(checker, files) {
    const rows = new Map();
    for (const file of files) {
        for (const alias of file.statements) {
            if (!ts.isTypeAliasDeclaration(alias) || !ts.isIndexedAccessTypeNode(alias.type)) continue;
            const { objectType, indexType } = alias.type;
            if (!ts.isTypeOperatorNode(indexType) || indexType.operator !== K.KeyOfKeyword || !ts.isTypeQueryNode(indexType.type)) continue;
            const source = indexType.type;
            if (!ts.isParenthesizedTypeNode(objectType) || objectType.type.getText() !== source.getText()) continue;
            const records = checker.getSymbolAtLocation(source.exprName)?.valueDeclaration?.initializer;
            if (!records || !ts.isObjectLiteralExpression(records) || records.getSourceFile() !== file) continue;
            for (const statement of file.statements.filter(ts.isVariableStatement)) {
                for (const { initializer } of statement.declarationList.declarations) {
                    if (!initializer || !ts.isAsExpression(initializer) || !ts.isIntersectionTypeNode(initializer.type)) continue;
                    if (checker.getSymbolAtLocation(initializer.expression)?.valueDeclaration?.initializer !== records) continue;
                    const query = initializer.type.types.find((t) => t.getText() === source.getText());
                    if (!query) continue;
                    const table = { file, alias, query };
                    rows.set(checker.getSymbolAtLocation(alias.name), table);
                    for (const row of records.properties) rows.set(row, table);
                }
            }
        }
    }
    return rows;
}

function accepts(checker, expression, args) {
    const signatures = checker.getTypeAtLocation(expression).getCallSignatures();
    if (signatures.length !== 1 || signatures[0].minArgumentCount > args.length) return false;
    return signatures[0].parameters.every(
        (p, i) => !p.valueDeclaration?.dotDotDotToken && (!args[i] || checker.isTypeAssignableTo(args[i], checker.getTypeOfSymbol(p)))
    );
}

function dependency(checker, file, type) {
    if (!type.file || file === type.file) return '';
    const current = checker.resolveName(type.name, file, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
    if (current) {
        const symbol = current.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(current) : current;
        if (symbol.declarations?.some((d) => d.getSourceFile() === type.file)) return '';
        return;
    }
    let path = relative(dirname(file.fileName), type.file.fileName).replaceAll('\\', '/').slice(0, -3);
    if (!path.startsWith('.')) path = './' + path;
    return 'import type { ' + type.name + " } from '" + path + "';\n";
}

// A dispatch through the lookup array supplies concrete arguments. Follow
// callback copies into related tables and check every implementation before
// using those arguments as the shared contextual type.
export function protocolHandlers(program, files) {
    const checker = program.getTypeChecker();
    const rows = registries(checker, files);
    if (!rows.size) return [];
    const accesses = new Map();
    const calls = [];
    for (const file of files) {
        walk(file, (node) => {
            if (!ts.isPropertyAccessExpression(node) || !ts.isIdentifier(node.name)) return;
            const cast = ts.skipParentheses(node.expression);
            if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
            const base = cast.expression;
            const table = ts.isIdentifier(base)
                ? rows.get(checker.getTypeAtLocation(base).aliasSymbol)
                : rows.get(checker.getSymbolAtLocation(base)?.valueDeclaration);
            if (!table || checker.getTypeAtLocation(base).getProperty(node.name.text)) return;
            accesses.set(node, table);
            if (ts.isCallExpression(node.parent) && node.parent.expression === node) calls.push(node.parent);
        });
    }
    if (!calls.length) return [];
    const index = identities(checker, files);
    const changes = new Map();
    const edit = (file, start, end, text) => {
        if (!changes.has(file)) changes.set(file, { file, edits: [] });
        changes.get(file).edits.push([start, end, text]);
    };
    for (const call of calls) {
        const key = call.expression.name.text;
        const args = call.arguments.map((a) => checker.getTypeAtLocation(a));
        const types = args.map(
            (t) =>
                index.byType.get(t) ??
                (t.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean)
                    ? { name: checker.typeToString(t) }
                    : undefined)
        );
        if (!types.some((t) => t?.file) || types.some((t) => !t || (t.file && t.kind !== 'instance'))) continue;
        const tables = new Set([accesses.get(call.expression)]);
        const targets = [...accesses].filter(([node]) => node.name.text === key);
        for (const table of tables) {
            for (const [node, target] of targets) {
                const assignment = node.parent;
                if (target !== table || !ts.isBinaryExpression(assignment) || assignment.left !== node) continue;
                const other = accesses.get(assignment.right);
                if (other && assignment.right.name.text === key) tables.add(other);
            }
        }
        const imports = new Map();
        for (const { file } of tables) {
            const deps = [...new Set(types)].map((t) => dependency(checker, file, t));
            if (!deps.includes(undefined) && !changes.has(file)) imports.set(file, deps.join(''));
        }
        if (imports.size !== tables.size) continue;
        const members = targets.filter(([, table]) => tables.has(table));
        if (
            !members.every(([node]) => {
                const p = node.parent;
                if (ts.isCallExpression(p))
                    return (
                        ts.isExpressionStatement(p.parent) &&
                        p.arguments.length === args.length &&
                        p.arguments.every((a, i) => checker.isTypeAssignableTo(checker.getTypeAtLocation(a), args[i]))
                    );
                if (!ts.isBinaryExpression(p) || p.operatorToken.kind !== K.EqualsToken || p.left !== node) return true;
                return (tables.has(accesses.get(p.right)) && p.right.name.text === key) || accepts(checker, p.right, args);
            })
        )
            continue;
        const params = types.map((t, i) => 'arg' + i + ': ' + t.name).join(', ');
        for (const { file, alias, query } of tables) {
            if (imports.get(file)) edit(file, 0, 0, imports.get(file));
            edit(file, alias.type.end, alias.type.end, ' & { ' + key + '?: (' + params + ') => unknown }');
            edit(file, query.getStart(), query.end, 'Record<keyof ' + query.getText() + ', ' + alias.name.text + '>');
        }
        for (const [node] of members) {
            const file = node.getSourceFile();
            edit(file, node.expression.getStart(), node.expression.end, ts.skipParentheses(node.expression).expression.getText());
            const p = node.parent;
            if (!ts.isBinaryExpression(p) || p.left !== node || !ts.isArrowFunction(p.right)) continue;
            for (const param of p.right.parameters)
                if (param.type?.kind === K.UnknownKeyword && !param.initializer) edit(file, param.name.end, param.end, '');
        }
    }
    return [...changes.values()];
}
