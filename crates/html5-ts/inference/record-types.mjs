import { basename } from 'node:path';
import { ts, walk } from './compiler.mjs';

// Mapping comments distinguish generated helper declarations from the
// class/instance pairs that represent real archive symbols.
export function declarationStart(node) {
    const start = node.getStart();
    const prefix = node.getSourceFile().text.slice(node.pos, start);
    const comment = /\/\/ \d+ mapped synthetic interface\s*$/.exec(prefix);
    return comment ? node.pos + comment.index : start;
}

function localRecord(node, checker) {
    if (!ts.isInterfaceDeclaration(node) || node.modifiers || node.heritageClauses || node.typeParameters || !node.members.length)
        return false;
    if (node.getStart() === declarationStart(node) || checker.getSymbolAtLocation(node.name)?.declarations?.length !== 1) return false;
    return node.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isIdentifier(m.name));
}

function keyFor(node, printer, file) {
    // Match the complete contract including optionality, readonly, overload
    // order and type arguments. Property order alone is immaterial.
    const parts = [];
    for (const field of node.members) {
        if (!ts.isPropertySignature(field) || !field.type || !ts.isIdentifier(field.name)) return;
        parts.push(printer.printNode(ts.EmitHint.Unspecified, field, file).replace(/;$/, ''));
    }
    if (parts.length) return JSON.stringify(parts.sort());
}

function readable(name) {
    return /^[A-Za-z][A-Za-z0-9]*$/.test(name) && name.length >= 3 && !/^(arg|class)\d+$/i.test(name);
}

function pascal(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
}

function role(ref, owner) {
    for (let p = ref.parent; p && !ts.isStatement(p); p = p.parent) {
        if (ts.isConstructorDeclaration(p) || ts.isConstructSignatureDeclaration(p)) return owner;
        if (ts.isMethodDeclaration(p) || ts.isMethodSignature(p) || ts.isPropertySignature(p) || ts.isPropertyDeclaration(p)) {
            const name = p.name?.text;
            if (name && readable(name)) return pascal(name);
        }
        if (ts.isBinaryExpression(p) && ts.isPropertyAccessExpression(p.left) && readable(p.left.name.text))
            return pascal(p.left.name.text);
    }
    return owner;
}

function namesFor(record, owner) {
    const { decl, refs } = record;
    const fields = decl.members.filter((m) => !ts.isFunctionTypeNode(m.type));
    const keys = fields.map((m) => m.name.text);
    const names = keys.filter(readable).map(pascal);
    const methods = decl.members
        .filter((m) => ts.isFunctionTypeNode(m.type))
        .map((m) => m.name.text)
        .filter(readable);
    const original = decl.name.text;
    const caller = refs.length ? role(refs[0], owner) : owner;
    const prefix = caller === owner || caller.startsWith(owner) ? caller : owner + caller;
    if (
        keys.length === 2 &&
        keys.includes('low') &&
        keys.includes('high') &&
        fields.every((m) => m.type.kind === ts.SyntaxKind.NumberKeyword)
    )
        return ['Int64Parts'];
    if (keys.includes('messageType')) return [owner + 'Message', prefix + 'Message'];
    if (keys.length === 1 && keys[0] === 'data' && ts.isTypeLiteralNode(fields[0].type)) return [owner + 'MessageEvent', prefix + 'Event'];
    if (keys.includes('myList') && keys.includes('myID')) return [owner + 'Options', prefix + 'Options'];
    const choices = [];
    if (/Options$/.test(original) && fields.length && !original.startsWith('_') && readable(original.slice(0, -7))) choices.push(original);
    if (/Entry$/.test(original) && !/\dEntry$/.test(original)) choices.push(original);
    if (fields.length) {
        if (refs.some((ref) => ts.isParameter(ref.parent) && ts.isConstructorDeclaration(ref.parent.parent)))
            choices.push(owner + 'Options');
        if (names.length && names.length <= 2 && names.join('').length <= 35) choices.push(owner + names.join(''));
        if (refs.some((ref) => ts.isArrayTypeNode(ref.parent))) choices.push(prefix + 'Entry');
        choices.push(prefix + 'Options');
    }
    if (!fields.length) {
        if (methods.length === 1 && decl.members.length === 1) {
            const [method] = methods;
            if (/^get[A-Z]/.test(method)) choices.push(method.slice(3) + 'Provider');
            if (/^set[A-Z]/.test(method)) choices.push(method.slice(3) + 'Target');
        }
        choices.push(prefix + 'Source');
    }
    if (names.length) choices.push(prefix + names[0]);
    return choices.filter((name) => name.length <= 68 && !/Arg\d+$/.test(name));
}

// Remove a redundant local annotation if a real contextual signature already
// supplies exactly this input. Keep explicit parameter annotations on methods
// that have no contextual typing and on signatures shared by distinct callers.
function contextual(ref, checker) {
    const p = ref.parent;
    if (!ts.isParameter(p) || p.type !== ref || p.dotDotDotToken || !ts.isIdentifier(p.name)) return;
    const fn = p.parent;
    if (!ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn) && !(ts.isMethodDeclaration(fn) && ts.isObjectLiteralExpression(fn.parent)))
        return;
    const context = ts.isMethodDeclaration(fn) ? checker.getContextualType(fn.parent)?.getProperty(fn.name.text) : undefined;
    const t = context
        ? checker.getTypeOfSymbolAtLocation(context, fn)
        : ts.isMethodDeclaration(fn)
          ? undefined
          : checker.getContextualType(fn);
    const [sig, extra] = t?.getCallSignatures() ?? [];
    const parameter = sig?.parameters[fn.parameters.indexOf(p)];
    if (!parameter || extra || sig.typeParameters || sig.declaration === fn || parameter.valueDeclaration === p) return;
    const target = checker.getTypeOfSymbolAtLocation(parameter, p);
    const current = checker.getTypeAtLocation(p);
    if (
        target.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown) ||
        !checker.isTypeAssignableTo(target, current) ||
        !checker.isTypeAssignableTo(current, target)
    )
        return;
    const start = (p.questionToken ?? p.name).end;
    if (/\/[/*]/.test(p.getSourceFile().text.slice(start, p.end))) return;
    return [start, ref.end, ''];
}

// An overloaded callback may lose its contextual type after rebinding.
// Check these removals separately from sharing the actual declarations.
export function contextualInputs(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        const locals = new Set(
            file.statements.filter((decl) => localRecord(decl, checker)).map((decl) => checker.getSymbolAtLocation(decl.name))
        );
        if (!locals.size) continue;
        walk(file, (ref) => {
            if (!ts.isTypeReferenceNode(ref) || !ts.isParameter(ref.parent) || !locals.has(checker.getSymbolAtLocation(ref.typeName)))
                return;
            const edit = contextual(ref, checker);
            if (edit) changes.push({ file, edits: [edit], name: 'contextual input' });
        });
    }
    return changes;
}

// Share the record across its definition and published signatures. Compare
// within the defining module only: identical keys in another script don't
// make two messages or two configuration records interchangeable.
export function recordTypes(program, files) {
    const checker = program.getTypeChecker();
    const printer = ts.createPrinter({ removeComments: true });
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('mapped synthetic interface')) continue;
        const owner = pascal(basename(file.fileName, '.ts'));
        const records = new Map();
        const shapes = new Map();
        const taken = new Set();
        for (const decl of file.statements) {
            if (!localRecord(decl, checker)) continue;
            const key = keyFor(decl, printer, file);
            const record = shapes.get(key) ?? { decl, definitions: [], refs: [], literals: [], blocked: false };
            shapes.set(key, record);
            records.set(checker.getSymbolAtLocation(decl.name), record);
            record.definitions.push(decl);
        }
        if (!records.size) continue;
        walk(file, (n) => {
            if (ts.isIdentifier(n)) {
                taken.add(n.text);
                const record = records.get(checker.getSymbolAtLocation(n));
                if (!record || (ts.isInterfaceDeclaration(n.parent) && n.parent.name === n)) return;
                if (ts.isTypeReferenceNode(n.parent) && n.parent.typeName === n && !n.parent.typeArguments) record.refs.push(n.parent);
                else record.blocked = true;
            }
            if (!ts.isTypeLiteralNode(n) || !n.members.length || !ts.isParameter(n.parent) || /\/[/*]/.test(n.getText())) return;
            const record = shapes.get(keyFor(n, printer, file));
            if (record) record.literals.push(n);
        });
        const edits = [];
        function remove(decl) {
            edits.push([declarationStart(decl), decl.end, '']);
        }
        for (const record of shapes.values()) {
            if (record.blocked) continue;
            const { decl, definitions, refs, literals } = record;
            const original = decl.name.text;
            const generated = /Arg\d+$|Options\d*$|Api\d+$/.test(original);
            if (!generated && definitions.length === 1 && !literals.length) continue;
            if (!refs.length && !literals.length) {
                for (const d of definitions) remove(d);
                continue;
            }
            const methodsOnly = decl.members.every((m) => ts.isFunctionTypeNode(m.type));
            const candidates = generated ? namesFor(record, owner) : [original];
            const name = candidates.find((x) => x === original || !taken.has(x));
            // A one-off callable contract is not a new data record. Keep the
            // actual required members at its sole use if no owner was proven.
            const single = refs.length === 1 && !literals.length;

            const body = decl.members.map((m) => m.getText()).join(' ');
            // A copied body could refer to another record whose name changes
            // in this same batch. Keep these references bound to their symbols.
            const linked = [...records.keys()].some((symbol) => body.includes(symbol.name));
            if (
                generated &&
                methodsOnly &&
                single &&
                !linked &&
                !refs.some((r) => definitions.some((d) => d.pos <= r.pos && r.end <= d.end)) &&
                !decl.members.some((m) => /\bthis\b/.test(m.getText()))
            ) {
                for (const d of definitions) remove(d);
                for (const ref of refs) edits.push([ref.getStart(), ref.end, '{ ' + body + ' }']);
                continue;
            }
            let canonical = name ?? original;
            if (!name && generated) {
                // Some archives still expose only obfuscated identifiers. Use
                // the actual consuming member and field instead of its argument
                // position, which can change between different revisions.
                const scope = refs
                    .map(
                        (ref) =>
                            ts.findAncestor(ref, (n) => ts.isMethodDeclaration(n) || ts.isPropertySignature(n) || ts.isMethodSignature(n))
                                ?.name?.text
                    )
                    .find(Boolean);
                const field = decl.members[0].name.text;
                const suffix = methodsOnly ? 'Source' : 'Options';
                const prefix = owner + (scope ? pascal(scope) : '') + (field !== scope ? pascal(field) : '');
                canonical = prefix + suffix;
                for (let i = 2; taken.has(canonical); i++) canonical = prefix + i + suffix;
            }
            taken.add(canonical);
            if (canonical !== original) edits.push([decl.name.getStart(), decl.name.end, canonical]);
            for (const d of definitions.slice(1)) remove(d);
            for (const ref of [...refs, ...literals]) {
                if (ref.getText() !== canonical) edits.push([ref.getStart(), ref.end, canonical]);
            }
        }
        const ordered = edits.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
        const selected = [];
        for (const edit of ordered) {
            if (edit[0] < (selected.at(-1)?.[1] ?? 0)) continue;
            selected.push(edit);
        }
        if (selected.length) changes.push({ file, edits: selected, name: 'record declarations' });
    }
    return changes;
}
