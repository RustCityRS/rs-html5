import { injectedReturnTypes } from './injected-results.mjs';
import { recordResult } from './record-results.mjs';
import { ts, walk, K } from './compiler.mjs';
import { identities } from './identities.mjs';
import { callbackRecord } from './callback-records.mjs';
import { callbackItems } from './callback-items.mjs';

function pathOf(node) {
    const path = [];
    while (ts.isTypeLiteralNode(node) && node.members.length === 1) {
        const [property] = node.members;
        if (!ts.isPropertySignature(property) || !ts.isIdentifier(property.name) || !property.type) return;
        if (ts.isFunctionTypeNode(property.type) && !property.type.parameters.length) return { path, method: property.name.text };
        path.push(property.name.text);
        node = property.type;
        if (ts.isUnionTypeNode(node)) {
            const parts = node.types.filter((t) => t.kind !== K.UndefinedKeyword);
            if (parts.length !== 1) return;
            node = parts[0];
        }
    }
}

function listeners(call, checker) {
    const [options] = call.arguments ?? [];
    if (!options || !ts.isObjectLiteralExpression(options)) return [];
    const expected = checker.getContextualType(options);
    if (!expected) return [];
    const result = [];
    for (const method of options.properties) {
        if (!ts.isMethodDeclaration(method) || !ts.isIdentifier(method.name) || method.parameters.length !== 1) continue;
        const declared = expected.getProperty(method.name.text)?.valueDeclaration;
        if (!declared || !ts.isMethodSignature(declared) || declared.parameters.length !== 1) continue;
        const input = declared.parameters[0].type;
        if (!input || !ts.isTypeReferenceNode(input) || input.typeName.getText() !== 'NoInfer') continue;
        const [param] = method.parameters;
        if (!param.type || !ts.isIdentifier(param.name) || param.initializer) continue;
        const shape = pathOf(param.type);
        if (shape) result.push({ param, ...shape });
        else if (param.type.kind === K.UnknownKeyword && !method.body?.statements.length) result.push({ param });
    }
    return result;
}

// The constructor's generic argument is the shared source of truth for
// complementary callbacks. Use a direct insertion before considering
// matching record producers. Never choose a class by method names alone.
export function listenerTypes(program, files, replacement, listenersOnly = false) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const items = callbackItems(program, files, index);
    const changes = [];
    const records = new Map();
    const wrappers = injectedReturnTypes(program, files, index);
    const published = new Map();
    for (const file of files)
        walk(file, (call) => {
            if (!ts.isNewExpression(call) || call.typeArguments) return;
            const args = listeners(call, checker);
            if (listenersOnly && !args.length) return;
            const shapes = args.filter((a) => a.method);
            const item = items.get(call);
            if (!item && (args.length < 2 || !shapes.length)) return;
            const { path = [], param } = shapes[0] ?? {};
            if (!shapes.every((a) => a.path.join('.') === path.join('.'))) return;
            const methods = shapes.map((a) => a.method);
            const dependencies = [];
            const edits = [];
            function type(candidate) {
                const group = replacement({ node: param?.type ?? call.expression, candidate }, checker);
                if (!group) return;
                if (group.dependency) dependencies.push(group.dependency);
                return group.edits[0][2];
            }
            let text;

            if (item && args.every((a) => checker.isTypeAssignableTo(item.type, checker.getTypeFromTypeNode(a.param.type))))
                text = type(item);
            else if (path.length) {
                const key = JSON.stringify([path, methods]);
                if (!records.has(key)) records.set(key, callbackRecord(checker, files, path, methods, index, wrappers));
                const record = records.get(key);
                if (!record) return;
                if (!published.has(record)) {
                    const group = recordResult(checker, files, record.fields);
                    if (group) changes.push(group);
                    published.set(record, group);
                }
                const shared = published.get(record);
                if (shared) text = type(shared.candidate);
                else {
                    const fields = [];
                    for (const field of record.fields) {
                        const value = type(field.candidate);
                        if (!value) return;
                        const original = param.type.members.find((m) => m.name?.text === field.name);
                        const comments = original
                            ? (ts.getLeadingCommentRanges(file.text, original.pos) ?? [])
                                  .map((c) => file.text.slice(c.pos, c.end) + '\n')
                                  .join('')
                            : '';
                        const cleared =
                            original?.type &&
                            ts.isUnionTypeNode(original.type) &&
                            original.type.types.some((t) => t.kind === K.UndefinedKeyword);
                        fields.push(
                            comments + field.name + (field.optional ? '?' : '') + ': ' + value + (cleared ? ' | undefined' : '') + ';'
                        );
                    }
                    text = '{\n' + fields.join('\n') + '\n}';
                }
            }
            if (!text) return;
            edits.push([call.expression.end, call.expression.end, '<' + text + '>']);
            for (const { param } of args)
                edits.push([param.name.end, param.type.end, ': ' + text.replace(/\/\/[^\n]*\n/g, '').replace(/\s+/g, ' ')]);
            // Do not discard the type again at a direct, unparameterized getter.
            const parent = call.parent;
            if (
                ts.isBinaryExpression(parent) &&
                parent.operatorToken.kind === K.EqualsToken &&
                parent.right === call &&
                ts.isPropertyAccessExpression(parent.left)
            ) {
                const property = checker.getSymbolAtLocation(parent.left);
                const cls = ts.findAncestor(call, ts.isClassDeclaration);
                for (const method of cls?.members ?? []) {
                    if (
                        !ts.isMethodDeclaration(method) ||
                        !method.type ||
                        !ts.isTypeReferenceNode(method.type) ||
                        method.type.typeArguments ||
                        method.body?.statements.length !== 1
                    )
                        continue;
                    const [stmt] = method.body.statements;
                    if (
                        !ts.isReturnStatement(stmt) ||
                        !stmt.expression ||
                        !property ||
                        checker.getSymbolAtLocation(stmt.expression) !== property
                    )
                        continue;
                    if (checker.getTypeFromTypeNode(method.type).symbol !== checker.getTypeAtLocation(call).symbol) continue;
                    if (item) edits.push([method.type.end, method.type.end, '<' + text + '>']);
                    else {
                        const close = method.getChildren().find((n) => n.kind === K.CloseParenToken);
                        if (close) edits.push([close.end, method.type.end, '']);
                    }
                }
            }
            changes.push({ file, edits, dependencies });
        });
    return changes;
}
