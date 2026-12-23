import { ts, walk } from './compiler.mjs';

function mapping(file, statement) {
    for (const { pos, end } of ts.getLeadingCommentRanges(file.text, statement.pos) ?? []) {
        const text = file.text.slice(pos, end);
        if (/^\/\/\s*\d+\s+obf:/.test(text)) return { pos, end, text };
    }
}

function remove(file, statement, edits) {
    const comment = mapping(file, statement);
    let start = statement.getStart(file);
    if (comment) {
        if (!file.text.slice(comment.end, start).trim()) start = comment.pos;
        else edits.push([comment.pos, comment.end, '']);
    }
    if (!file.text.slice(statement.pos, start).trim()) start = statement.pos;
    edits.push([start, statement.end, '']);
}

function owner(node) {
    return ts.isVariableDeclaration(node) ? node.parent.parent : node;
}

function deferred(node) {
    for (let parent = node.parent; parent; parent = parent.parent) {
        if (ts.isFunctionLike(parent) || ts.isTypeNode(parent)) return true;
    }
    return false;
}

function promote(file, checker, alias) {
    const symbol = checker.getSymbolAtLocation(alias.initializer);
    const source = symbol?.valueDeclaration;
    if (!source?.name || !ts.isIdentifier(source.name) || owner(source).parent !== file) return [];
    const declaration = owner(source);
    const exported = owner(alias);
    if (declaration.end > exported.pos || ts.getCombinedModifierFlags(declaration) & ts.ModifierFlags.Export) return [];
    const variable = ts.isVariableDeclaration(source);
    if (variable) {
        if (!ts.isVariableStatement(declaration) || source.parent.declarations.length !== 1) return [];
    } else if (!ts.isFunctionDeclaration(source) && !ts.isClassDeclaration(source)) return [];

    const name = alias.name.text;
    const publicSymbol = checker.getSymbolAtLocation(alias.name);
    const edits = [];
    // Some classes obtain their instance members through an empty bridge
    // interface. Directly merging the exported class with that same public
    // interface makes the intermediate declaration redundant.
    for (const other of symbol.declarations) {
        if (other === source) continue;
        if (
            !ts.isClassDeclaration(source) ||
            !ts.isInterfaceDeclaration(other) ||
            other.members.length ||
            other.heritageClauses?.length !== 1 ||
            other.heritageClauses[0].types.length !== 1 ||
            other.heritageClauses[0].types[0].getText(file) !== name
        )
            return [];
        remove(file, other, edits);
    }

    let assignment;
    let unsafe = false;
    walk(file, (id) => {
        if (unsafe || !ts.isIdentifier(id) || id.text !== source.name.text || id === alias.initializer || id === source.name) return;
        const p = id.parent;
        if (ts.isInterfaceDeclaration(p) && p.name === id) return;
        const short = ts.isShorthandPropertyAssignment(p) && p.name === id;
        const referenced = short ? checker.getShorthandAssignmentValueSymbol(p) : checker.getSymbolAtLocation(id);
        if (referenced !== symbol) return;
        const meaning = ts.isTypeReferenceNode(p) ? ts.SymbolFlags.Type : ts.SymbolFlags.Value;
        const resolved = checker.resolveName(name, id, meaning, false);
        if (resolved && checker.getExportSymbolOfSymbol(resolved) !== publicSymbol) {
            unsafe = true;
            return;
        }
        if (ts.isAssignmentTarget(id)) {
            // A live export of a mutable binding would change the old snapshot.
            if (
                !variable ||
                source.initializer ||
                assignment ||
                !ts.isBinaryExpression(p) ||
                p.left !== id ||
                p.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
                !ts.isExpressionStatement(p.parent) ||
                p.parent.parent !== file ||
                p.end > exported.pos ||
                p.pos < declaration.end
            )
                unsafe = true;
            else assignment = p.parent;
            return;
        }
        // A read before the assignment could observe undefined. Moving that
        // binding to a const would instead put the read in the temporal dead zone.
        if (
            variable &&
            !source.initializer &&
            (id.end <= declaration.end || ((!assignment || id.end <= assignment.end) && !deferred(id)))
        ) {
            unsafe = true;
            return;
        }
        edits.push([id.getStart(file), id.end, short ? id.text + ': ' + name : name]);
    });
    if (unsafe || (variable && !source.initializer && !assignment)) return [];

    const target = assignment ?? declaration;
    const original = mapping(file, target)?.text;
    const comments = new Set([mapping(file, declaration)?.text, mapping(file, exported)?.text]);
    comments.delete(undefined);
    comments.delete(original);
    const prefix = [...comments].map((text) => text + '\n').join('') + 'export ';
    if (assignment) {
        remove(file, declaration, edits);
        const type = source.type ? ': ' + source.type.getText(file) : '';
        edits.push([target.getStart(file), assignment.expression.left.end, prefix + 'const ' + name + type]);
    } else {
        if (variable && !(source.parent.flags & ts.NodeFlags.Const)) {
            edits.push([target.getStart(file), source.parent.getFirstToken(file).end, prefix + 'const']);
        } else edits.push([target.getStart(file), target.getStart(file), prefix]);
        edits.push([source.name.getStart(file), source.name.end, name]);
    }
    remove(file, exported, edits);
    return edits;
}

export function directExports(file, checker) {
    const edits = [];
    const promoted = new Set();
    for (const statement of file.statements) {
        if (!ts.isVariableStatement(statement) || !(ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Export)) continue;
        const list = statement.declarationList;
        if (!(list.flags & ts.NodeFlags.Const) || list.declarations.length !== 1) continue;
        const alias = list.declarations[0];
        if (alias.type || !ts.isIdentifier(alias.name) || !alias.initializer || !ts.isIdentifier(alias.initializer)) continue;
        if (promoted.has(alias.initializer.text)) continue;
        const changes = promote(file, checker, alias);
        if (changes.length) promoted.add(alias.initializer.text);
        edits.push(...changes);
    }
    return edits;
}
