import { ts, walk } from './compiler.mjs';

function contract(file, name) {
    const declarations = file.statements.filter(ts.isVariableStatement).flatMap((s) => [...s.declarationList.declarations]);
    const factory = declarations.find((d) => d.name.text === name)?.initializer;
    if (!factory || !ts.isArrowFunction(factory) || !ts.isBlock(factory.body) || factory.parameters.length !== 1) return;
    const parameter = factory.parameters[0];
    const find = (text) => file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === text);
    const options = find(parameter.type?.typeName?.text);
    const instance = find(name);
    if (!options || !instance) return;
    return { parameter, options, instance, body: factory.body };
}

function returns(method) {
    if (!ts.isMethodDeclaration(method) || method.body?.statements.length !== 1) return;
    const statement = method.body.statements[0];
    if (ts.isReturnStatement(statement)) return statement.expression;
}

function signature(instance, key) {
    const type = instance.members.find((m) => m.name?.text === key)?.type;
    if (type && ts.isFunctionTypeNode(type)) return type;
}

function guardedKey(test, parameter, checker) {
    if (
        !ts.isBinaryExpression(test) ||
        !ts.isPropertyAccessExpression(test.left) ||
        checker.getSymbolAtLocation(test.left.expression) !== checker.getSymbolAtLocation(parameter.name)
    )
        return;
    if (
        (test.operatorToken.kind === ts.SyntaxKind.ExclamationEqualsEqualsToken && test.right.getText() === 'undefined') ||
        (test.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken && test.right.kind === ts.SyntaxKind.TrueKeyword)
    )
        return test.left.name.text;
}

function optionalColours(body, checker) {
    const guarded = new Set();
    walk(body, (node) => {
        if (!ts.isIfStatement(node) || !ts.isBinaryExpression(node.expression)) return;
        const test = node.expression;
        if (test.operatorToken.kind !== ts.SyntaxKind.ExclamationEqualsEqualsToken || test.right.getText() !== 'undefined') return;
        const value = checker.getSymbolAtLocation(test.left)?.valueDeclaration?.initializer;
        if (value && ts.isCallExpression(value) && ts.isPropertyAccessExpression(value.expression)) guarded.add(value.expression.name.text);
    });
    return guarded;
}

function rawModel(file, checker, replace) {
    const factory = contract(file, 'ModelRaw_') ?? contract(file, 'ModelRaw');
    if (!factory) return;
    const { parameter, options, instance, body } = factory;
    // The input modes are alternatives in one if / else-if chain.
    let step = body.statements.find(ts.isIfStatement);
    const keys = new Set();
    while (step && ts.isIfStatement(step)) {
        const key = guardedKey(step.expression, parameter, checker);
        if (!key) break;
        keys.add(key);
        step = step.elseStatement;
    }
    if (keys.size > 1 && options.members.every((p) => keys.has(p.name?.text))) {
        const colours = optionalColours(body, checker);
        for (const p of options.members) {
            if (!p.questionToken) replace(p.name, p.name.text + '?');
            if (!ts.isTypeLiteralNode(p.type) || !signature(p.type, 'getRGBA')) continue;
            for (const member of p.type.members) {
                const result = signature(p.type, member.name.text)?.type;
                if (!result) continue;
                // Per-vertex colours are absent on single-colour primitives.
                if (ts.isArrayTypeNode(result) && result.elementType.kind === ts.SyntaxKind.NumberKeyword && colours.has(member.name.text))
                    replace(result, 'number[] | undefined');
                if (result.kind === ts.SyntaxKind.UnknownKeyword) replace(result, 'number[]');
            }
        }
    }
    // No extra model sections are serialized for a raw primitive. The two
    // count methods are present and their only return expression is zero.
    walk(body, (node) => {
        const result = returns(node);
        if (!result || !ts.isNumericLiteral(result) || result.text !== '0' || node.parameters.length) return;
        const type = signature(instance, node.name.text)?.type;
        if (type?.kind !== ts.SyntaxKind.NumberKeyword || node.type?.kind !== ts.SyntaxKind.NumberKeyword) return;
        replace(type, '0');
        replace(node.type, '0');
    });
}

function primitive(file, checker, replace) {
    const factory = contract(file, file.fileName.split(/[\\/]/).at(-1).replace(/\.ts$/, ''));
    if (!factory) return;
    const { parameter, options, instance, body } = factory;
    const methods = [];
    walk(body, (node) => {
        if (ts.isMethodDeclaration(node)) methods.push(node);
    });
    const build = methods.find((method) => {
        const call = returns(method);
        if (!call || !ts.isCallExpression(call) || call.arguments.length !== 1 || !ts.isObjectLiteralExpression(call.arguments[0]))
            return false;
        const callee = ts.skipOuterExpressions(call.expression);
        return (
            ts.isIdentifier(callee) &&
            /^ModelRaw_?$/.test(callee.text) &&
            checker.getSymbolAtLocation(callee)?.declarations?.some(ts.isImportSpecifier)
        );
    });
    if (!build || !signature(instance, 'getRGBA')) return;
    const call = returns(build);
    const raw = ts.skipOuterExpressions(call.expression);
    const result = signature(instance, build.name.text)?.type;
    if (!result) return;
    replace(result, raw.text);
    if (ts.isAsExpression(ts.skipParentheses(call.expression))) replace(call.expression, raw.text);
    const optional = new Set();
    walk(body, (node) => {
        if (ts.isIfStatement(node) && !node.elseStatement) optional.add(guardedKey(node.expression, parameter, checker));
    });
    for (const p of options.members) {
        if (!p.questionToken && optional.has(p.name.text)) replace(p.name, p.name.text + '?');
        if (p.name.text === 'materialRgba' && p.type.kind === ts.SyntaxKind.UnknownKeyword) replace(p.type, 'number');
        if (/^vertex[A-D]$/.test(p.name.text) && p.type.kind === ts.SyntaxKind.UnknownKeyword) replace(p.type, 'number[]');
        if (p.name.text === 'position' && p.type.getText() === 'number[]') replace(p.type, 'number[] | Float32Array');
    }

    // Follow each primitive getter to its storage and setters. Neither the
    // local names nor the obfuscated method numbers are stable across builds.
    const storage = new Map();
    for (const method of methods) {
        const id = returns(method);
        if (!id || !ts.isIdentifier(id)) continue;
        const slot = checker.getSymbolAtLocation(id)?.valueDeclaration;
        const type = signature(instance, method.name.text)?.type;
        if (!type || !slot?.type || !ts.isVariableDeclaration(slot)) continue;
        let target;
        if (method.name.text === 'getRGBA' && type.kind === ts.SyntaxKind.UnknownKeyword) target = 'number';
        if (type.getText() === 'unknown[] | undefined') target = 'number[] | undefined';
        if (type.getText() === 'unknown[]' && options.members.some((p) => p.name.text === 'vertexA')) target = 'number[][]';
        if (!target) continue;
        replace(slot.type, target);
        replace(type, target);
        storage.set(slot, target);
    }
    if (!storage.size) return;
    walk(body, (node) => {
        if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== ts.SyntaxKind.EqualsToken) return;
        const left = ts.isElementAccessExpression(node.left) ? node.left.expression : node.left;
        if (!ts.isIdentifier(left)) return;
        const target = storage.get(checker.getSymbolAtLocation(left)?.valueDeclaration);
        if (!target) return;
        const right = node.right;
        if (
            ts.isNewExpression(right) &&
            right.expression.getText() === 'Array' &&
            right.typeArguments?.[0]?.kind === ts.SyntaxKind.UnknownKeyword
        ) {
            replace(right.typeArguments[0], target === 'number[][]' ? 'number[]' : 'number');
        }
        if (!ts.isIdentifier(right)) return;
        const param = checker.getSymbolAtLocation(right)?.valueDeclaration;
        if (!param || !ts.isParameter(param) || param.type?.kind !== ts.SyntaxKind.UnknownKeyword || !ts.isMethodDeclaration(param.parent))
            return;
        const setter = param.parent;
        const type = signature(instance, setter.name.text)?.parameters[setter.parameters.indexOf(param)]?.type;
        if (type?.kind === ts.SyntaxKind.UnknownKeyword) {
            replace(type, 'number');
            replace(param.type, 'number');
        }
    });
}

// The primitive vertex bone IDs in the skeleton builder come from Joint.
// A matrix-only structural projection loses the numeric return type.
function skeleton(file, checker, replace) {
    const source = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'SkeletonSource');
    if (!source) return;
    const joint = checker.resolveName('Joint', source, ts.SymbolFlags.Alias, false);
    if (!joint?.declarations?.some(ts.isImportSpecifier)) return;
    const instance = checker.getAliasedSymbol(joint).declarations?.find(ts.isInterfaceDeclaration);
    if (!instance || !source.members.every((m) => signature(instance, m.name.text))) return;
    const symbol = checker.getSymbolAtLocation(source.name);
    walk(file, (node) => {
        if (ts.isTypeReferenceNode(node) && checker.getSymbolAtLocation(node.typeName) === symbol) replace(node, 'Joint');
    });
    replace(source, '', source.pos);
}

export function primitiveModels(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('ModelRaw')) continue;
        const edits = new Map();
        const replace = (node, text, start = node.getStart(file)) => {
            if (file.text.slice(start, node.end) !== text) edits.set(start, [start, node.end, text]);
        };
        if (/[\\/]model[\\/]ModelRaw\.ts$/.test(file.fileName)) rawModel(file, checker, replace);
        else if (/[\\/]animation[\\/]Skeleton\.ts$/.test(file.fileName)) skeleton(file, checker, replace);
        else if (file.text.includes('materialRgba')) primitive(file, checker, replace);
        if (edits.size) groups.push({ file, edits: [...edits.values()] });
    }
    return groups;
}
