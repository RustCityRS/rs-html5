import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

const generated = /(?:Options|Renderer|Source)$|^(?:UniformTarget|EffectResources|Effects|TextureIdProvider)$/;
const resolve = (checker, symbol) => (symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol);

function candidates(checker, files) {
    const records = new Map();
    for (const file of files)
        for (const decl of file.statements) {
            if (
                !ts.isTypeAliasDeclaration(decl) ||
                decl.typeParameters ||
                !generated.test(decl.name.text) ||
                !(ts.getCombinedModifierFlags(decl) & ts.ModifierFlags.Export)
            )
                continue;
            if (!ts.isTypeLiteralNode(decl.type) && !(decl.name.text === 'EffectRenderer' && ts.isIntersectionTypeNode(decl.type)))
                continue;
            const symbol = checker.getSymbolAtLocation(decl.name);
            if (symbol?.declarations?.length !== 1 || symbol.flags & ts.SymbolFlags.Value) continue;
            records.set(symbol, { file, decl });
        }
    return records;
}

// A renderer stored from a typed options field already has a name at the
// assignment site. Reuse the actual binding rather than copying its contract.
function aliases(checker, file) {
    const values = new Map();
    walk(file, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(n.left)) return;
        const binding = checker.getSymbolAtLocation(n.left)?.valueDeclaration;
        if (!binding?.type || !ts.isVariableDeclaration(binding) || binding.initializer || !ts.isTypeReferenceNode(binding.type)) return;
        const right = n.right;
        if (
            values.has(binding) ||
            !ts.isPropertyAccessExpression(right) ||
            !ts.isIdentifier(right.expression) ||
            checker.getTypeAtLocation(right) !== checker.getTypeFromTypeNode(binding.type) ||
            checker.resolveName(right.expression.text, binding, ts.SymbolFlags.Value, true) !==
                checker.getSymbolAtLocation(right.expression)
        ) {
            values.set(binding, undefined);
            return;
        }
        values.set(binding, 'typeof ' + right.getText());
    });
    return values;
}

function start(decl) {
    const prefix = decl.getSourceFile().text.slice(decl.pos, decl.getStart());
    const marker = /\/\/ \d+ mapped synthetic type\s*$/.exec(prefix);
    return marker ? decl.pos + marker.index : decl.getStart();
}

function importEdits(file, removed, needed, edits) {
    for (const statement of file.statements) {
        if (!ts.isImportDeclaration(statement)) continue;
        const clause = statement.importClause;
        const list = clause?.namedBindings;
        if (!list || !ts.isNamedImports(list)) continue;
        const keep = list.elements.filter((n) => !removed.has(n));
        const path = statement.moduleSpecifier.text;
        const add = needed.get(path);
        if (!add && keep.length === list.elements.length) continue;
        const names = keep.map((n) => n.getText());
        for (const name of add ?? []) names.push((clause.isTypeOnly ? '' : 'type ') + name);
        needed.delete(path);
        if (!names.length && !clause.name) edits.push([statement.getStart(), statement.end, '']);
        else edits.push([list.getStart(), list.end, '{ ' + names.join(', ') + ' }']);
    }
    for (const [path, names] of needed) edits.push([0, 0, 'import type { ' + [...names].join(', ') + " } from '" + path + "';\n"]);
}

export function publicRecords(program, files) {
    const checker = program.getTypeChecker();
    const records = candidates(checker, files);
    if (!records.size) return [];
    const named = new Set([...records.keys()].map((s) => s.name));
    const get = (id) => resolve(checker, checker.getSymbolAtLocation(id));
    const changes = [];
    for (const file of files) {
        if (![...named].some((name) => file.text.includes(name))) continue;
        const edits = [],
            removed = new Set(),
            needed = new Map();
        const bindings = aliases(checker, file);
        function use(symbol, at) {
            const existing = checker.resolveName(symbol.name, at, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
            if (resolve(checker, existing) === symbol) return symbol.name;
            const target = symbol.declarations?.[0]?.getSourceFile();
            if (!target || target === file || target.isDeclarationFile) return symbol.name;
            let path = relative(dirname(file.fileName), target.fileName).replaceAll('\\', '/').slice(0, -3);
            if (!path.startsWith('.')) path = './' + path;
            if (!needed.has(path)) needed.set(path, new Set());
            needed.get(path).add(symbol.name);
            return symbol.name;
        }
        function render(record, at, seen) {
            const { decl } = record;
            if (decl.name.text === 'PlayerGroupDecodeSource' && record.file !== file) {
                const group = record.file.statements.find((n) => ts.isClassDeclaration(n) && n.name?.text === 'PlayerGroup');
                const decode = group?.members.find((n) => n.name?.text === 'decode');
                if (decode?.type?.parameters?.[1]?.type?.getText() === decl.name.text) {
                    return 'Parameters<typeof ' + use(get(group.name), at) + '.prototype.decode>[1]';
                }
            }
            const part = (type) => {
                if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) {
                    const nested = records.get(get(type.typeName));
                    if (nested) return render(nested, at, seen);
                }
                walk(type, (n) => {
                    const id = ts.isTypeReferenceNode(n) ? n.typeName : ts.isTypeQueryNode(n) ? n.exprName : undefined;
                    if (!id || !ts.isIdentifier(id)) return;
                    const symbol = get(id);
                    if (symbol && symbol.name === id.text) use(symbol, at);
                });
                if (!seen || !ts.isTypeLiteralNode(type)) return type.getText();
                // Several renderers require the same WebGL operations. Keep
                // distinct overloads in their original intersection order.
                const members = [];
                for (const m of type.members) {
                    const key = m.getFullText().trim();
                    if (!seen.has(key)) members.push(key);
                    seen.add(key);
                }
                return members.length ? '{\n' + members.join('\n') + '\n}' : '';
            };
            if (ts.isIntersectionTypeNode(decl.type)) {
                seen = new Set();
                return '(' + decl.type.types.map(part).filter(Boolean).join(' & ') + ')';
            }
            return part(decl.type);
        }
        for (const statement of file.statements) {
            if (ts.isTypeAliasDeclaration(statement) && records.has(get(statement.name))) {
                edits.push([start(statement), statement.end, '']);
                continue;
            }
            walk(statement, (n) => {
                if (ts.isImportSpecifier(n) && records.has(get(n.name))) removed.add(n);
                if (!ts.isTypeReferenceNode(n) || !ts.isIdentifier(n.typeName)) return;
                const record = records.get(get(n.typeName));
                if (!record) return;
                edits.push([n.getStart(), n.end, bindings.get(n.parent) ?? render(record, n)]);
            });
        }
        importEdits(file, removed, needed, edits);
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
