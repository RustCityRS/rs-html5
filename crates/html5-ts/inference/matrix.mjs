// glMatrix is shared by the main script and the geometry workers. Preserve
// each capture's registration order, argument order and in-place operations.
import { ts, applyEdits } from './compiler.mjs';

function defaulted(parameter) {
    return parameter.refs.some((ref) => {
        const parent = ref.parent;
        return (
            (ts.isPrefixUnaryExpression(parent) && parent.operator === ts.SyntaxKind.ExclamationToken) ||
            (ts.isIfStatement(parent) && parent.expression === ref) ||
            (ts.isBinaryExpression(parent) && parent.left === ref && parent.right.getText() === 'undefined')
        );
    });
}

const namePattern = /\/glMatrix\/(vec[23]|mat[234]|quat4)\.js$/;

export function matrix(file, graph, names) {
    const kind = file.match(namePattern)?.[1];
    if (!kind) return;
    const unit = graph.root;
    const decl = unit.statements[0]?.declarationList?.declarations?.[0];
    if (!decl || !ts.isCallExpression(decl.initializer) || !ts.isFunctionExpression(decl.initializer.expression)) return;
    const statements = decl.initializer.expression.body.statements;
    const api = statements[0]?.declarationList?.declarations?.[0];
    if (!api?.initializer || !ts.isObjectLiteralExpression(api.initializer) || api.initializer.properties.length) return;
    if (!ts.isReturnStatement(statements.at(-1)) || statements.at(-1).expression?.text !== api.name.text) return;

    const functions = new Map();
    const keys = new Map();
    const methods = [];
    for (const stmt of statements.slice(1, -1)) {
        if (ts.isVariableStatement(stmt)) {
            const [local, extra] = stmt.declarationList.declarations;
            if (extra || !local.initializer || !ts.isIdentifier(local.name)) return;
            const value = local.initializer;
            if (ts.isFunctionExpression(value)) {
                functions.set(local.name.text, value);
            } else if (ts.isPropertyAccessExpression(value) && value.expression.text === api.name.text && keys.has(value.name.text)) {
                continue;
            } else if (ts.isCallExpression(value) && value.expression.getText().match(/^mat3_?\.create$/)) {
                continue;
            } else return;
            continue;
        }
        if (
            !ts.isExpressionStatement(stmt) ||
            !ts.isBinaryExpression(stmt.expression) ||
            stmt.expression.operatorToken.kind !== ts.SyntaxKind.EqualsToken
        )
            return;
        const { left, right } = stmt.expression;
        if (!ts.isPropertyAccessExpression(left) || left.expression.text !== api.name.text || keys.has(left.name.text)) return;
        const key = left.name.text;
        if (ts.isIdentifier(right) && functions.has(right.text)) {
            const value = functions.get(right.text);
            functions.delete(right.text);
            keys.set(key, value);
        } else if (ts.isFunctionExpression(right)) keys.set(key, right);
        else return;
    }
    if (functions.size || !keys.size) return;
    const imports = new Set();
    const dependencies = [];
    const edits = [];
    function rename(refs, name) {
        for (const ref of refs) edits.push([ref.getStart(), ref.end, name]);
    }
    // Some captures have unresolved, not lexical, identifiers in three
    // glMatrix helpers. Resolve only when the called API uniquely identifies
    // the module, or when the input matrix diagonal is unambiguous.
    for (const [name, slot] of graph.globals) {
        if (['Math', 'Float32Array', 'undefined'].includes(name)) continue;
        let target = name;
        if (!names.has(name)) {
            if (kind === 'mat3' && name === 'mat3' && slot.fields.size === 1 && slot.fields.has('create')) {
                rename(slot.refs, decl.name.text);
                continue;
            }
            if (kind === 'mat3' && slot.refs.map((ref) => ref.parent.argumentExpression?.text).join(',') === '0,4,8') {
                const method = [...keys.values()].find((fn) => fn.pos < slot.refs[0].pos && fn.end >= slot.refs.at(-1).end);
                if (method?.parameters.length !== 2 || !method.getText().includes('Math.sqrt')) return;
                rename(slot.refs, method.parameters[0].name.text);
                continue;
            }
            if (
                kind === 'vec3' &&
                [...slot.fields.keys()].sort().join(',') === 'create,inverse,multiply,multiplyVec4' &&
                names.has('mat4')
            ) {
                target = 'mat4';
                rename(slot.refs, target);
            } else return;
        }
        const path = names.get(target);
        if (!path || !namePattern.test(path)) return;
        if (path !== file) {
            imports.add('import { ' + target + " } from './" + path.split('/').pop().slice(0, -3) + "';");
            dependencies.push(path);
        }
    }
    for (const [key, fn] of keys) {
        if (fn.name || fn.asteriskToken || fn.modifiers?.length) return;
        const args = graph.functions.get(fn).params;
        const params = args.map((value, i) => {
            const optional = i === args.length - 1 && defaulted(value);
            const type = value.fields.has('gFloat')
                ? '{ gFloat(): number }'
                : !value.element && value.primitive() === 'number'
                  ? 'number'
                  : 'NumericArray';
            const annotation = (optional ? '?' : '') + ': ' + type;
            const param = fn.parameters[i].name;
            edits.push([param.end, param.end, annotation]);
            return param.getText() + annotation;
        });
        if (ts.isVariableDeclaration(fn.parent)) {
            methods.push(key + ': typeof ' + fn.parent.name.text + ';');
        } else {
            let result = key === 'create' ? 'Float32Array' : key === 'str' ? 'string' : key === 'determinant' ? 'number' : 'NumericArray';
            if (fn.getText().includes('return null;')) result += ' | null';
            methods.push(key + '(' + params.join(', ') + '): ' + result + ';');
        }
    }
    const start = statements[0].getStart();
    edits.push([start, start, 'interface Operations {\n' + methods.join('\n') + '\n}\n\n']);
    edits.push([api.initializer.end, api.initializer.end, ' as Operations']);
    edits.push([unit.statements[0].getStart(), unit.statements[0].declarationList.getFirstToken().end, 'export const']);
    const header = [...imports].sort().concat('', 'type NumericArray = Float32Array | number[];', '');
    return { source: header.join('\n') + '\n' + applyEdits(unit.text, edits), dependencies };
}
