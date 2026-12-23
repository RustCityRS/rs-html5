import { basename, dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';
import { declarationStart } from './record-types.mjs';

// These records have a single producer in each script. Runtime method names
// and the available renderers differ between the main client and workers.
const owners = new Map([
    ['RuntimeHelpers', 'BrowserRuntime'],
    ['ShaderConstant', 'ShaderElement'],
    ['Effects', 'EffectList'],
    ['TextureIdProvider', 'Texture2D'],
    ['Int64Parts', 'Packet']
]);

// A record containing a reference to a local type cannot simply move to a
// different module. Type parameters declared by the record itself are safe.
function contract(node, checker) {
    if (node.modifiers || node.typeParameters || node.heritageClauses || !node.members.length) return;
    if (checker.getSymbolAtLocation(node.name)?.declarations?.length !== 1) return;
    const fields = new Map();
    for (const member of node.members) {
        if ((!ts.isPropertySignature(member) && !ts.isMethodSignature(member)) || !ts.isIdentifier(member.name)) return;
        if (fields.has(member.name.text)) return;
        fields.set(member.name.text, member.getFullText().trim());
    }
    let closed = true;
    walk(node, (n) => {
        if (ts.isTypeReferenceNode(n)) {
            const decl = checker.getSymbolAtLocation(n.typeName)?.declarations?.[0];
            if (
                !decl ||
                !ts.isTypeParameterDeclaration(decl) ||
                decl.pos < node.pos ||
                decl.end > node.end ||
                decl.getSourceFile() !== node.getSourceFile()
            )
                closed = false;
        }
        if (ts.isTypeQueryNode(n) || ts.isImportTypeNode(n) || ts.isComputedPropertyName(n) || ts.isThisTypeNode(n)) closed = false;
    });
    // Include mapping comments as well as parameter names and modifiers.
    if (closed) return JSON.stringify([...fields].sort());
}

function int64(node) {
    return (
        node.members.length === 2 &&
        node.members.every(
            (m) =>
                ts.isPropertySignature(m) && ts.isIdentifier(m.name) && !m.questionToken && !m.modifiers && m.type?.kind === K.NumberKeyword
        ) &&
        node.members
            .map((m) => m.name.text)
            .sort()
            .join(',') === 'high,low'
    );
}

function addImport(file, owner, name, edits) {
    let path = relative(dirname(file.fileName), owner.fileName).replaceAll('\\', '/').slice(0, -3);
    if (!path.startsWith('.')) path = './' + path;
    const existing = file.statements.find((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text === path);
    const binding = existing?.importClause;
    const list = binding?.namedBindings;
    if (list && ts.isNamedImports(list)) {
        const item = binding.isTypeOnly ? name : 'type ' + name;
        edits.push([list.elements.end, list.elements.end, (list.elements.length ? ', ' : '') + item]);
    } else {
        edits.push([0, 0, 'import type { ' + name + " } from '" + path + "';\n"]);
    }
}

export function sharedRecords(program, files) {
    const checker = program.getTypeChecker();
    const changes = new Map();
    function edit(file) {
        if (!changes.has(file)) changes.set(file, []);
        return changes.get(file);
    }
    const records = new Map();
    for (const file of files) {
        for (const node of file.statements) {
            if (!ts.isInterfaceDeclaration(node) || !owners.has(node.name.text) || declarationStart(node) === node.getStart()) continue;
            if (!records.has(node.name.text)) records.set(node.name.text, []);
            records.get(node.name.text).push(node);
        }
    }
    for (const [name, nodes] of records) {
        const targets = files.filter((f) => basename(f.fileName, '.ts') === owners.get(name));
        if (targets.length !== 1) continue;
        const [owner] = targets;
        const local = nodes.find((n) => n.getSourceFile() === owner);
        const first = local ?? nodes[0];
        if (!local && checker.resolveName(name, owner, ts.SymbolFlags.Type | ts.SymbolFlags.Value, false)) continue;
        const key = contract(first, checker);
        if (!key || !nodes.every((node) => node === first || contract(node, checker) === key)) continue;
        const literals = [];
        if (name === 'Int64Parts' && local && int64(local)) {
            // Packet reads and writes use the same two words. Preserve real
            // object literals, optional fields, and annotated member mappings.
            for (const file of files) {
                if (!file.text.includes('high: number') || !file.text.includes('low: number')) continue;
                walk(file, (n) => {
                    if (!ts.isTypeLiteralNode(n) || !int64(n) || /\/\/|\/\*/.test(n.getText())) return;
                    const shadow = checker.resolveName(name, n, ts.SymbolFlags.Type, false);
                    if (shadow && !nodes.includes(shadow.declarations?.[0])) return;
                    literals.push(n);
                });
            }
        }
        if (nodes.length + literals.length < 2) continue;
        const start = declarationStart(first);
        const marker = first.getSourceFile().text.slice(start, first.getStart()).replace('synthetic interface', 'synthetic type');
        const record = marker + 'export type ' + name + ' = ' + first.getSourceFile().text.slice(first.name.end, first.end).trim() + ';';
        if (!local) {
            const at = owner.statements.filter(ts.isImportDeclaration).at(-1)?.end ?? 0;
            edit(owner).push([at, at, (at ? '\n\n' : '') + record + '\n\n']);
        }
        const consumers = new Set();
        for (const node of nodes) {
            const file = node.getSourceFile();
            edit(file).push([declarationStart(node), node.end, node === local ? record : '']);
            consumers.add(file);
        }
        for (const node of literals) {
            const file = node.getSourceFile();
            edit(file).push([node.getStart(), node.end, name]);
            consumers.add(file);
        }
        for (const file of consumers) if (file !== owner) addImport(file, owner, name, edit(file));
    }
    return [...changes].map(([file, edits]) => ({ file, edits }));
}
