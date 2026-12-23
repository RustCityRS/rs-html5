import { K, ts } from './compiler.mjs';

function assignment(stmt) {
    if (!stmt || !ts.isExpressionStatement(stmt)) return;
    const expr = stmt.expression;
    if (ts.isBinaryExpression(expr) && expr.operatorToken.kind === K.EqualsToken && ts.isPropertyAccessExpression(expr.left)) return expr;
}

function wrapper(expr) {
    if (!expr) return;
    const call = ts.skipParentheses(expr);
    if (!ts.isCallExpression(call) || call.arguments.length) return;
    const fn = ts.skipParentheses(call.expression);
    if (ts.isFunctionExpression(fn) && !fn.parameters.length) return fn.body.statements;
}

function stream(stmt, receiver) {
    const binding = assignment(stmt);
    const statements = wrapper(binding?.right);
    if (!statements) return;
    const index = statements.findIndex(ts.isFunctionDeclaration);
    const ctor = statements[index];
    if (!ctor || ctor.parameters[0]?.type?.getText() !== receiver) return;
    const result = statements.at(-1);
    if (!ts.isReturnStatement(result) || result.expression?.getText() !== ctor.name.text) return;
    const prototype = assignment(statements[index + 1]);
    if (prototype?.left.getText() !== ctor.name.text + '.prototype') return;
    return {
        key: binding.left.name.text,
        ctor,
        prototype: prototype.right,
        tables: statements.slice(0, index),
        methods: statements.slice(index + 2, -1)
    };
}

function method(name, fn) {
    const args = fn.parameters
        .slice(1)
        .map((p) => p.getText())
        .join(', ');
    return name + '(' + args + ')' + (fn.type ? ': ' + fn.type.getText() : '') + ' ' + fn.body.getText();
}

// Both streams originally replaced their entire prototypes. The resulting
// objects inherit Object.prototype.constructor, and all methods enumerate.
const descriptors = `static {
    Reflect.deleteProperty(this.prototype, 'constructor');
    for (const key of Object.getOwnPropertyNames(this.prototype)) Object.defineProperty(this.prototype,key,{enumerable:true});
}`;

// Zlib uses named function declarations, an object literal prototype and
// Object.create, independently of BrowserRuntime's inheritance helpers.
export function streamClasses(file) {
    const types = new Map(file.statements.filter(ts.isInterfaceDeclaration).map((s) => [s.name.text, s]));
    const api = types.get('ZlibApi');
    const state = types.get('ZlibDecodeState');
    const exported = file.statements.at(-1);
    if (!api || !state || !ts.isVariableStatement(exported)) return;
    const [decl] = exported.declarationList.declarations;
    const body = wrapper(decl.initializer);
    if (body?.length !== 4) return;
    const base = stream(body[1], 'ZlibDecodeState');
    const child = stream(body[2], 'ZlibFlateState');
    if (!base || !child || !ts.isObjectLiteralExpression(base.prototype) || !ts.isCallExpression(child.prototype)) return;
    if (
        child.prototype.expression.getText() !== 'Object.create' ||
        !child.prototype.arguments[0]?.getText().endsWith('.' + base.key + '.prototype')
    )
        return;
    const methods = [];
    for (const member of base.prototype.properties) {
        if (!ts.isPropertyAssignment(member) || !ts.isFunctionExpression(member.initializer)) return;
        methods.push(method(member.name.text, member.initializer));
    }
    const overrides = [];
    for (const statement of child.methods) {
        const entry = assignment(statement);
        if (!entry || !ts.isFunctionExpression(entry.right) || entry.left.expression.getText() !== child.ctor.name.text + '.prototype')
            return;
        const name = entry.left.name.text;
        const modifier = state.members.some((m) => m.name?.text === name) ? 'override ' : '';
        overrides.push(modifier + method(name, entry.right));
    }
    // Validate the header first. Pass the four input fields through super
    // so they still precede the inherited fields in Object.keys(stream).
    const init = child.ctor.body.statements;
    const last = init.at(-1);
    if (!ts.isReturnStatement(last) || !last.expression?.getText().endsWith('.' + base.key + '.call(this)')) return;
    const fields = init.slice(-5, -1).map(assignment);
    if (fields.length !== 4 || fields.some((f) => !f || f.left.expression.kind !== K.ThisKeyword)) return;
    const input = fields.map((f) => f.left.name.text + ': ' + f.right.getText()).join(', ');
    const keys = fields.map((f) => "'" + f.left.name.text + "'").join(' | ');
    // Keep the original public result type for PNG's separately inferred
    // byte-reader view. Only the two signatures change from call to construct.
    const head = file.text.slice(0, api.getStart());
    return `${head}
interface ZlibDecodeStream extends ZlibDecodeState {}
class ZlibDecodeStream {
    constructor(input: Pick<ZlibFlateState, ${keys}> | undefined = undefined) {
        if (input && new.target !== ZlibDecodeStream) Object.assign(this,input);
        ${base.ctor.body.statements.map((s) => s.getText()).join('\n')}
    }
    ${methods.join('\n')}
    ${descriptors}
}
${child.tables.map((s) => s.getText()).join('\n')}
interface ZlibFlateStream extends ZlibFlateState {}
class ZlibFlateStream extends ZlibDecodeStream {
    constructor(${child.ctor.parameters[1].getText()}) {
        ${init
            .slice(0, -5)
            .map((s) => s.getText())
            .join('\n')}
        super({${input}});
    }
    ${overrides.join('\n')}
    ${descriptors}
}
interface ZlibApi {
    ${base.key}: new () => ZlibDecodeStream;
    ${child.key}: new (bytes: ArrayLike<number>) => unknown;
}
export const ${decl.name.text}: ZlibApi = { ${base.key}: ZlibDecodeStream, ${child.key}: ZlibFlateStream };\n`;
}
