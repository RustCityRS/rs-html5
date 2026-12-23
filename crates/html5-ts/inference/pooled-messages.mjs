import { K, locals, ts, walk } from './compiler.mjs';

function assignment(statement) {
    const expr = statement && ts.isExpressionStatement(statement) && statement.expression;
    if (expr && ts.isBinaryExpression(expr) && expr.operatorToken.kind === K.EqualsToken) return expr;
}

// Recycle is installed exactly once, on a newly allocated message. The
// recycled branch reads the same object back, including its original packet.
function pool(file, checker) {
    const interfaces = file.statements.filter(ts.isInterfaceDeclaration);
    const api = interfaces.find((n) => n.name.text === 'TcpConnectionMessageApi');
    const factory = api?.members.find((m) => m.name?.text === 'createClientMessage')?.type;
    if (!factory || !ts.isFunctionTypeNode(factory) || !ts.isTypeLiteralNode(factory.type)) return [];
    const exported = locals(file).get('TcpConnectionMessage');
    const init = exported?.initializer;
    if (!init || !ts.isAsExpression(init) || init.type.getText() !== api.name.text || !ts.isObjectLiteralExpression(init.expression))
        return [];
    const name = init.expression.properties.find((m) => m.name?.text === 'createClientMessage')?.initializer;
    const fn = name && checker.getSymbolAtLocation(name)?.valueDeclaration?.initializer;
    if (!fn || !ts.isArrowFunction(fn) || !ts.isBlock(fn.body)) return [];
    const branch = fn.body.statements.find(ts.isIfStatement);
    if (!branch?.elseStatement || !ts.isBlock(branch.thenStatement) || !ts.isBlock(branch.elseStatement)) return [];
    const [create, attach] = branch.thenStatement.statements.map(assignment);
    const reuse = assignment(branch.elseStatement.statements[0]);
    if (
        !create ||
        create.right.getText() !== 'OutgoingMessage()' ||
        !attach ||
        !ts.isPropertyAccessExpression(attach.left) ||
        !ts.isArrowFunction(attach.right) ||
        !reuse ||
        !ts.isAsExpression(reuse.right) ||
        !ts.isElementAccessExpression(reuse.right.expression)
    )
        return [];
    const binding = (node) => checker.getSymbolAtLocation(node)?.valueDeclaration;
    const message = binding(create.left);
    const target = ts.skipParentheses(attach.left.expression);
    if (!message?.type || !ts.isAsExpression(target) || binding(target.expression) !== message || binding(reuse.left) !== message)
        return [];
    const shape = interfaces.find((n) => n.name.text === reuse.right.type.getText());
    const setup = shape?.members.find((m) => m.name?.text === 'setup');
    const array = binding(reuse.right.expression.expression)?.initializer;
    if (
        !setup ||
        shape.members.length !== 2 ||
        !shape.members.some((m) => m.name?.text === attach.left.name.text) ||
        !array ||
        !ts.isNewExpression(array) ||
        array.expression.getText() !== 'Array' ||
        array.typeArguments?.[0]?.kind !== K.UnknownKeyword
    )
        return [];
    const type = 'PooledOutgoingMessage';
    return [
        [shape.name.getStart(), shape.name.end, type + ' extends OutgoingMessage'],
        [setup.pos, setup.end, ''],
        [factory.type.getStart(), factory.type.end, type],
        [array.typeArguments[0].getStart(), array.typeArguments[0].end, type],
        [message.type.getStart(), message.type.end, type],
        [create.right.getStart(), attach.right.getStart(), 'Object.assign(OutgoingMessage(), { ' + attach.left.name.text + ': '],
        [attach.right.end, attach.right.end, ' })'],
        [reuse.right.expression.end, reuse.right.end, ''],
        [exported.name.end, exported.name.end, ': ' + api.name.text],
        [init.expression.end, init.end, '']
    ];
}

function send(file, checker) {
    const edits = [];
    walk(file, (node) => {
        if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression) || node.arguments.length !== 1) return;
        const [arg] = node.arguments;
        if (!ts.isIdentifier(arg)) return;
        const init = checker.getSymbolAtLocation(arg)?.valueDeclaration?.initializer;
        if (!init || !ts.isCallExpression(init) || init.expression.getText() !== 'TcpConnectionMessage.createClientMessage') return;
        const receiver = ts.skipParentheses(node.expression.expression);
        if (!ts.isAsExpression(receiver) || !ts.isIntersectionTypeNode(receiver.type)) return;
        const shape = receiver.type.types.find(ts.isTypeLiteralNode);
        const fn = shape?.members.find((m) => m.name?.text === node.expression.name.text)?.type;
        const payload = fn?.parameters?.[0]?.type;
        if (payload && ts.isTypeLiteralNode(payload) && payload.members.some((m) => m.name?.text === 'setup')) {
            edits.push([payload.getStart(), payload.end, 'typeof ' + arg.text]);
        }
    });
    return edits;
}

export function pooledMessages(file, checker) {
    if (file.fileName.endsWith('TcpConnectionMessage.ts')) return pool(file, checker);
    if (file.fileName.endsWith('AccountCreationManager.ts')) return send(file, checker);
    return [];
}
