import { resolve } from 'node:path';
import { applyEdits, K, ts, walk } from './compiler.mjs';
import { compiler } from './nominal.mjs';

const hasModifier = (node, kind) => node.modifiers?.some((m) => m.kind === kind);

function assignedResult(call, target, literal, checker) {
    const expr = call.parent;
    if (
        !ts.isBinaryExpression(expr) ||
        expr.operatorToken.kind !== K.EqualsToken ||
        !ts.isIdentifier(expr.left) ||
        !ts.isExpressionStatement(expr.parent) ||
        !ts.isBlock(expr.parent.parent) ||
        literal.properties.length !== 1
    )
        return;
    const member = literal.properties[0];
    if (!ts.isPropertyAssignment(member) || !ts.isIdentifier(member.name) || !ts.isArrowFunction(member.initializer)) return;
    const name = member.name.text,
        dest = expr.left.text;
    const install = 'install' + name[0].toUpperCase() + name.slice(1);
    const body = expr.parent.parent.getText();
    if (['instance', 'value', install].some((id) => new RegExp('\\b' + id + '\\b').test(body))) return;
    const type = checker.getTypeAtLocation(expr.left);
    if (!checker.isTypeAssignableTo(checker.getTypeAtLocation(call), type) || !type.getProperty(name)) return;
    // The factory can retain a reference to its result. A spread would give
    // callers a different object from the one captured by its own methods.
    const result = `const instance = ${target.getText()};
    function ${install}(value: typeof instance & Partial<typeof ${dest}>): asserts value is typeof ${dest} {
        ${member.getFullText().slice(0, member.getLeadingTriviaWidth())}value.${name} = ${member.initializer.getText()};
    }
    ${install}(instance);
    ${dest} = instance;`;
    return [expr.parent.getStart(), expr.parent.end, result];
}

function staticField(slot, call) {
    if (
        !slot ||
        !ts.isPropertyDeclaration(slot) ||
        !hasModifier(slot, K.StaticKeyword) ||
        slot.initializer ||
        !ts.isClassDeclaration(slot.parent)
    )
        return false;
    const cls = slot.parent;
    // Do not move installation before code that could read or publish the
    // class, including another static initializer.
    if (
        !cls.name ||
        cls.heritageClauses ||
        cls.members.some(
            (m) =>
                ts.isClassStaticBlockDeclaration(m) ||
                (ts.isPropertyDeclaration(m) && m.initializer && m.initializer.getText().includes(cls.name.text))
        )
    )
        return false;
    if (!ts.isSourceFile(call.parent.parent) || cls.parent !== call.parent.parent) return false;
    const steps = cls.parent.statements;
    function visible(node) {
        if (ts.isFunctionLike(node) || ts.isTypeNode(node)) return false;
        if (ts.isCallExpression(node)) {
            if (node.expression.getText() !== 'Object.assign' || node.arguments[0]?.getText() !== cls.name.text) return true;
            const properties = node.arguments[1]?.properties;
            return (
                !properties ||
                properties.some((m) => !ts.isMethodDeclaration(m) || !ts.isIdentifier(m.name) || m.name.text === slot.name.text)
            );
        }
        if (ts.isNewExpression(node) || ts.isElementAccessExpression(node)) return true;
        if (ts.isIdentifier(node) && node.text === cls.name.text) {
            const p = node.parent;
            return !ts.isPropertyAccessExpression(p) || p.name.text === slot.name.text;
        }
        return ts.forEachChild(node, visible);
    }
    return !steps.slice(steps.indexOf(cls) + 1, steps.indexOf(call.parent)).some(visible);
}

function transform(call, checker) {
    const [target, source] = call.arguments;
    const literal = ts.isSatisfiesExpression(source) ? source.expression : source;
    const dest = target.getText(),
        statement = call.parent;
    if (target.kind === K.ThisKeyword && ts.isIdentifier(literal) && ts.isExpressionStatement(statement)) {
        // A dynamic constructor input can include enumerable symbols. Read
        // each value immediately before its write, including inherited setters.
        const id = literal.text;
        if (
            id === 'key' ||
            !(checker.getTypeAtLocation(literal).flags & (ts.TypeFlags.Object | ts.TypeFlags.NonPrimitive | ts.TypeFlags.Intersection))
        )
            return;
        const loop = `for (const key of Reflect.ownKeys(${id})) {
            if (Object.prototype.propertyIsEnumerable.call(${id}, key) && !Reflect.set(this, key, Reflect.get(${id}, key))) {
                throw new TypeError('Cannot write property ' + String(key));
            }
        }`;
        return [[statement.getStart(), statement.end, loop]];
    }
    if (!ts.isObjectLiteralExpression(literal)) return;
    if (
        ts.isObjectLiteralExpression(target) &&
        !target.properties.length &&
        literal.properties.every(
            (m) =>
                m.name &&
                ts.isIdentifier(m.name) &&
                m.name.text !== '__proto__' &&
                (ts.isPropertyAssignment(m) || ts.isShorthandPropertyAssignment(m))
        )
    ) {
        return [[call.getStart(), call.end, '(' + source.getText() + ')']];
    }
    if (!ts.isExpressionStatement(statement)) {
        const result = assignedResult(call, target, literal, checker);
        if (result) return [result];
        return;
    }
    if (
        !ts.isIdentifier(target) &&
        target.kind !== K.ThisKeyword &&
        !(
            ts.isPropertyAccessExpression(target) &&
            ts.isIdentifier(target.expression) &&
            target.name.text === 'prototype' &&
            literal.properties.length === 1
        )
    )
        return;
    const type = checker.getTypeAtLocation(target);
    const statements = [],
        edits = [],
        seen = new Set();
    for (const member of literal.properties) {
        if (!member.name || !ts.isIdentifier(member.name)) return;
        const name = member.name.text;
        if (name === '__proto__' || seen.has(name)) return;
        seen.add(name);
        const prop = type.getProperty(name),
            slot = prop?.valueDeclaration;
        const method = ts.isMethodDeclaration(member);
        const before = member.getFullText().slice(0, member.getLeadingTriviaWidth());
        let value;
        if (method) {
            if (member.modifiers || member.asteriskToken || /\b(super|arguments)\b/.test(member.getText())) return;
            const args = call.getSourceFile().text.slice(member.name.end, member.body.getStart());
            const self = member.parameters[0]?.name.getText() === 'this';
            const body = member.body.getText();
            if (!self && /\bthis\b/.test(body) && !ts.isSatisfiesExpression(source)) return;
            if (!self && !/\bthis\b/.test(body) && member.parameters.every((p) => p.type)) value = args + '=> ' + body;
            else value = 'function ' + (self ? args : args.replace(/^\(/, '(this: typeof ' + dest + ', ')) + body;
        } else if (ts.isPropertyAssignment(member)) {
            if (!ts.isLiteralExpression(member.initializer) && (!ts.isIdentifier(member.initializer) || seen.size > 1)) return;
            value = member.initializer.getText();
        } else if (ts.isShorthandPropertyAssignment(member) && seen.size === 1) value = name;
        else return;
        const sourceProp = checker.getTypeAtLocation(literal).getProperty(name);
        const assignable =
            !!(type.flags & ts.TypeFlags.Any) ||
            (prop &&
                sourceProp &&
                checker.isTypeAssignableTo(
                    checker.getTypeOfSymbolAtLocation(sourceProp, member),
                    checker.getTypeOfSymbolAtLocation(prop, target)
                ) &&
                !hasModifier(slot ?? {}, K.ReadonlyKeyword));
        if (
            method &&
            assignable &&
            staticField(slot, call) &&
            !value.startsWith('function ') &&
            slot.type &&
            ts.isFunctionTypeNode(slot.type) &&
            slot.type.parameters.every((p, i) => p.getText() === member.parameters[i]?.getText()) &&
            slot.type.parameters.length === member.parameters.length &&
            slot.type.type.getText() === member.type?.getText()
        ) {
            const extra = slot.getFullText().includes(before.trim()) ? '' : before;
            edits.push([slot.getStart(), slot.end, extra + 'static ' + name + ' = ' + value + ';']);
        } else if (assignable) {
            statements.push(before + dest + '.' + name + ' = ' + value + ';');
        } else {
            // Extension methods may not be part of the declared API. Publish
            // them with the same writable, enumerable own property attributes.
            statements.push(
                before +
                    `Object.defineProperty(${dest}, '${name}', { configurable: true, enumerable: true, writable: true, value: ${value} });`
            );
        }
    }
    let next = statements.join('\n');
    if (!ts.isBlock(statement.parent) && !ts.isSourceFile(statement.parent)) next = '{' + next + '}';
    edits.push([statement.getStart(), statement.end, next]);
    return edits;
}

export function mergeAssignments(sources, program = compiler(sources)().program) {
    const checker = program.getTypeChecker();
    for (const [path, text] of sources) {
        if (!text.includes('Object.assign')) continue;
        const sf = program.getSourceFile(resolve(path).replaceAll('\\', '/'));
        if (!sf || sf.text !== text) throw new Error('Missing current source for ' + path);
        const edits = [];
        walk(sf, (n) => {
            if (
                !ts.isCallExpression(n) ||
                !ts.isPropertyAccessExpression(n.expression) ||
                n.expression.getText() !== 'Object.assign' ||
                n.arguments.length !== 2
            )
                return;
            if (checker.getSymbolAtLocation(n.expression.expression)?.declarations?.some((d) => !d.getSourceFile().isDeclarationFile))
                return;
            const result = transform(n, checker);
            if (result && !result.some(([a, b]) => edits.some(([x, y]) => x < b && y > a))) edits.push(...result);
        });
        if (edits.length) sources.set(path, applyEdits(text, edits));
    }
}
