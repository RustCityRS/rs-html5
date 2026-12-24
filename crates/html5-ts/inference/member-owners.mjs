import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// A property inferred from its first few uses can be narrower than the
// exported value installed in it. Follow the actual writes through chained
// assignments and remove the assertion hiding the write from the checker.
export function installedValues(program, files) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const writes = new Map();
    for (const file of files) {
        walk(file, (node) => {
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken) return;
            const left = ts.skipParentheses(node.left);
            const target = ts.skipOuterExpressions(left);
            if (!ts.isPropertyAccessExpression(target)) return;
            const decl = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
            if (
                !decl ||
                decl.getSourceFile() !== file ||
                !decl.type ||
                decl.initializer ||
                (!ts.isPropertySignature(decl) && !ts.isPropertyDeclaration(decl))
            )
                return;
            const type = decl.type;
            if (!ts.isTypeLiteralNode(type) && !ts.isTypeQueryNode(type) && type.kind !== K.UnknownKeyword) return;
            let value = ts.skipParentheses(node.right);
            while (ts.isBinaryExpression(value) && value.operatorToken.kind === K.EqualsToken) value = ts.skipParentheses(value.right);
            const owner = index.byType.get(checker.getTypeAtLocation(value));
            if (!writes.has(decl)) writes.set(decl, { file, edits: [], owners: new Set() });
            const group = writes.get(decl);
            group.owners.add(owner);
            if (!ts.isAsExpression(left) || !ts.isUnionTypeNode(left.type) || !ts.isIdentifier(value)) return;
            if (!left.type.types.some((t) => checker.getTypeFromTypeNode(t) === owner?.type)) return;
            if (
                checker.resolveName(value.text, decl, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false) !==
                checker.getSymbolAtLocation(value)
            )
                return;
            group.name = value.text;
            group.edits.push([node.left.getStart(), node.left.end, target.getText()]);
        });
    }
    const changes = [];
    for (const [decl, group] of writes) {
        const [owner] = group.owners;
        if (!group.name || group.owners.size !== 1 || !owner || !['static', 'singleton'].includes(owner.kind)) continue;
        if (ts.isTypeLiteralNode(decl.type) && !decl.type.members.every((m) => owner.members.has(m.name?.text))) continue;
        if (checker.getTypeFromTypeNode(decl.type) !== owner.type)
            group.edits.push([decl.type.getStart(), decl.type.end, 'typeof ' + group.name]);
        changes.push(group);
    }
    return changes;
}

// Inline records carry script.member, while implementations carry
// script.owner.member. Compare both the original key and its emitted name.
export function origin(node) {
    const leading = node.getSourceFile().text.slice(node.pos, node.getStart());
    return [...leading.matchAll(/\/\/ \d+ obf: ([\w$]+(?:\.[\w$]+)+)\s*$/gm)].at(-1)?.[1].split('.');
}

export function compatibleOrigins(node, candidate) {
    const members = node.members.map((m) => ({ name: m.name?.text, key: origin(m) }));
    return !members.some((m) => m.key) || (members.every((m) => !m.key || m.key.length === 2) && owns(candidate, members));
}

function owns(candidate, members) {
    return members.every(({ name, key }) => {
        if (!candidate.members.has(name)) return false;
        if (!key) return true;
        return candidate.type.getProperty(name)?.declarations?.some((decl) => {
            const source = origin(decl);
            return source?.length >= 3 && source[0] === key[0] && source.at(-1) === key[1];
        });
    });
}

// A shared generic contract may already be imported under the same name
// as its implementation. Only reuse it when its own original member keys
// agree. Preserve the actual element types instead of assuming the defaults.
function importedContract(checker, index, node, candidate, members) {
    const binding = checker.resolveName(candidate.name, node, ts.SymbolFlags.Alias | ts.SymbolFlags.Type, true);
    if (!binding || !(binding.flags & ts.SymbolFlags.Alias)) return;
    const symbol = checker.getAliasedSymbol(binding);
    const decl = symbol.declarations?.find((d) => ts.isTypeAliasDeclaration(d) || ts.isInterfaceDeclaration(d));
    if (!decl?.typeParameters?.length || decl.getSourceFile() === candidate.file) return;
    const contract = index.byType.get(checker.getDeclaredTypeOfSymbol(symbol));
    if (!contract || contract.kind !== 'instance' || contract.file !== decl.getSourceFile()) return;
    const bindings = new Map();
    for (const [i, { name, key }] of members.entries()) {
        if (!key || !contract.members.has(name)) return;
        const field = contract.type.getProperty(name)?.valueDeclaration;
        const source = field && origin(field);
        if (source?.length !== 2 || source[0] !== key[0] || source[1] !== key[1]) return;
        let pattern = field.type;
        let value = node.members[i].type;
        if (!pattern || !value) return;
        while (ts.isArrayTypeNode(pattern) && ts.isArrayTypeNode(value)) {
            pattern = pattern.elementType;
            value = value.elementType;
        }
        if (!ts.isTypeReferenceNode(pattern)) continue;
        const param = checker.getSymbolAtLocation(pattern.typeName)?.declarations?.[0];
        if (!decl.typeParameters.includes(param)) continue;
        if (bindings.has(param) && bindings.get(param) !== value.getText()) return;
        if (ts.isTypeLiteralNode(value) || ts.isFunctionTypeNode(value)) return;
        bindings.set(param, value.getText());
    }
    return { ...contract, arguments: decl.typeParameters.map((p) => bindings.get(p)) };
}

function owner(checker, index, node) {
    if (
        !node.members.length ||
        !node.members.every((m) => (ts.isPropertySignature(m) || ts.isMethodSignature(m)) && ts.isIdentifier(m.name))
    )
        return;
    const members = node.members.map((m) => ({ name: m.name.text, key: origin(m) }));
    if (!members.some((m) => m.key) || members.some((m) => m.key && m.key.length !== 2)) return;
    if (members.length === 1 && !node.members.some((m) => ts.isMethodSignature(m) || (m.type && ts.isFunctionTypeNode(m.type)))) return;
    const candidates = index.byMember.get(members[0].name);
    if (!candidates) return;
    const [candidate, ambiguous] = [...candidates].filter((c) => c.kind !== 'factory' && owns(c, members));
    if (!ambiguous && candidate) return importedContract(checker, index, node, candidate, members) ?? candidate;
}

export function memberOwners(program, files, replacement, signaturesOnly = false) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const changes = [];
    const selected = new Map();
    const links = [];
    const pending = [];
    const partial = new Map();
    const edits = new Map();
    function select(node, candidate) {
        const file = node.getSourceFile();
        if (!candidate || candidate.file === file) return;
        const group = replacement({ node, candidate }, checker);
        if (!group) return;
        selected.set(checker.getTypeFromTypeNode(node), candidate);
        edits.set(node, group);
    }
    for (const file of files) {
        walk(file, (node) => {
            // An options field or local alias can have the same shape as
            // its destination, but only the latter has mapping comments.
            if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken) {
                const from = ts.skipParentheses(node.right);
                if (ts.isIdentifier(from) || ts.isPropertyAccessExpression(from)) links.push([node.left, from]);
            }
            if (!ts.isTypeLiteralNode(node)) return;
            let parent = node.parent;
            while (ts.isParenthesizedTypeNode(parent) || ts.isUnionTypeNode(parent) || ts.isArrayTypeNode(parent)) parent = parent.parent;
            if (
                !ts.isParameter(parent) &&
                !ts.isVariableDeclaration(parent) &&
                !ts.isPropertyDeclaration(parent) &&
                !ts.isPropertySignature(parent) &&
                !ts.isFunctionLike(parent) &&
                !ts.isAsExpression(parent)
            )
                return;
            if (parent.initializer && ts.isObjectLiteralExpression(ts.skipOuterExpressions(parent.initializer))) return;
            if (signaturesOnly && !ts.isParameter(parent) && !ts.isFunctionLike(parent) && !ts.isAsExpression(parent)) return;
            const candidate = owner(checker, index, node);
            if (candidate?.arguments?.includes(undefined)) {
                if (ts.isParameter(parent)) partial.set(checker.getTypeFromTypeNode(node), { node, candidate, inputs: new Map() });
                return;
            }
            if (signaturesOnly && candidate && !candidate.arguments) {
                if (
                    ts.isAsExpression(parent) ||
                    !node.members.every((m) => ts.isMethodSignature(m) || (m.type && ts.isFunctionTypeNode(m.type)))
                )
                    return;
                if (!checker.isTypeAssignableTo(candidate.type, checker.getTypeFromTypeNode(node))) return;
            }
            if (candidate) select(node, candidate);
            else if (ts.isAsExpression(parent) && parent.type === node && !node.members.some((m) => origin(m))) pending.push(parent);
        });
    }

    // A helper may use only the non-generic fields of a record. Inherit
    // missing arguments from a direct caller with the same imported contract.
    for (const file of new Set([...partial.values()].map(({ node }) => node.getSourceFile()))) {
        walk(file, (call) => {
            if (!ts.isCallExpression(call)) return;
            for (const arg of call.arguments) {
                if (!ts.isIdentifier(arg)) continue;
                const source = selected.get(checker.getTypeAtLocation(arg).getNonNullableType());
                if (!source?.arguments) continue;
                const target = partial.get(checker.getContextualType(arg)?.getNonNullableType());
                if (!target || target.candidate.type !== source.type || target.node.getSourceFile() !== file) continue;
                if (target.candidate.arguments.some((part, i) => part && part !== source.arguments[i])) continue;
                target.inputs.set(JSON.stringify(source.arguments), source);
            }
        });
    }
    for (const { node, inputs } of partial.values()) if (inputs.size === 1) select(node, inputs.values().next().value);

    const transfers = new Map();
    for (const [left, right] of links) {
        const target = checker.getTypeAtLocation(left).getNonNullableType();
        const source = checker.getTypeAtLocation(right).getNonNullableType();
        const candidate = selected.get(target);
        if (!candidate || selected.has(source) || source === target) continue;
        const node = source.getSymbol()?.valueDeclaration ?? source.getSymbol()?.declarations?.[0];
        if (!node || !ts.isTypeLiteralNode(node) || node.getSourceFile() !== right.getSourceFile()) continue;
        if (!ts.isPropertySignature(node.parent) && !ts.isParameter(node.parent) && !ts.isVariableDeclaration(node.parent)) continue;
        if (
            !node.members.length ||
            !node.members.every((m) => !origin(m) && m.name && target.getProperty(m.name.text) && candidate.members.has(m.name.text))
        )
            continue;
        if (!transfers.has(node)) transfers.set(node, new Set());
        transfers.get(node).add(candidate);
    }
    for (const [node, candidates] of transfers) if (candidates.size === 1) select(node, [...candidates][0]);

    // Caller assertions often repeat a parameter's members without mapping
    // comments. Bind these copies to the parameter by symbol so neither half
    // of the call forces the other to retain a partial type.
    for (const cast of pending) {
        const context = checker.getContextualType(cast)?.getNonNullableType();
        const expected = selected.get(context) ?? index.byType.get(context);
        if (!expected || expected.kind === 'factory') continue;
        const input = checker.getTypeAtLocation(cast.expression);
        const actual = index.byType.get(input.getNonNullableType());
        if (actual && actual !== expected) continue;
        const fields = cast.type.members;
        if (!fields.length || !fields.every((m) => m.name && expected.members.has(m.name.text) && context.getProperty(m.name.text)))
            continue;
        if (actual === expected && input === actual.type) {
            edits.set(cast.type, { file: cast.getSourceFile(), edits: [[cast.expression.end, cast.end, '']] });
        } else if (selected.has(context) && !ts.isObjectLiteralExpression(cast.expression)) select(cast.type, expected);
    }
    const end = new Map();
    for (const [node, group] of [...edits].sort(([a], [b]) => a.pos - b.pos)) {
        if (node.pos < (end.get(group.file) ?? 0)) continue;
        end.set(group.file, node.end);
        changes.push(group);
    }
    return changes;
}
