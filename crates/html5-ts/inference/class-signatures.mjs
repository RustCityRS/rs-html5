import { K, ts, walk } from './compiler.mjs';

// A copied type can refer back to a parameter by name (typeof or a
// predicate). Bind those references to the corresponding implementation
// parameter, without changing other identically named properties.
function annotation(type, signature, method, checker) {
    if (!type) return;
    const substitutions = [];
    let safe = true;
    walk(type, (node) => {
        if (node.kind === K.ThisType) safe = false;
        if (!ts.isIdentifier(node)) return;
        const parent = node.parent;
        if (
            !(ts.isTypeQueryNode(parent) && parent.exprName === node) &&
            !(ts.isTypePredicateNode(parent) && parent.parameterName === node) &&
            !(ts.isQualifiedName(parent) && parent.left === node && ts.findAncestor(parent, ts.isTypeQueryNode))
        )
            return;
        const symbol = checker.getSymbolAtLocation(node);
        const index = signature.parameters.findIndex((p) => symbol && checker.getSymbolAtLocation(p.name) === symbol);
        if (index < 0) {
            if (method.parameters.some((p) => p.name.text === node.text)) safe = false;
            return;
        }
        const name = method.parameters[index].name;
        if (!ts.isIdentifier(name)) safe = false;
        else if (name.text !== node.text) substitutions.push([node.getStart(), node.end, name.getText()]);
    });
    if (!safe) return;
    let text = type.getText();
    const start = type.getStart();
    for (const [a, b, name] of substitutions.reverse()) text = text.slice(0, a - start) + name + text.slice(b - start);
    return text;
}

// A class method loses the object literal's contextual type. Restore the
// public signature while retaining the method's original bindings and arity.
export function classMethodEdits(method, member, checker, copyGenerics = false) {
    if (
        !method?.body ||
        !(ts.isMethodDeclaration(method) || ts.isArrowFunction(method)) ||
        !member ||
        method.getSourceFile() !== member.getSourceFile()
    )
        return null;
    const close = method.getChildren().find((child) => child.kind === K.CloseParenToken);
    if (!close) return null;
    const signature = ts.isMethodSignature(member) ? member : ts.isPropertySignature(member) && member.type;
    if (!signature || !(ts.isMethodSignature(signature) || ts.isFunctionTypeNode(signature))) return null;
    if (
        signature.parameters.length !== method.parameters.length ||
        (signature.typeParameters && (!copyGenerics || !ts.isMethodDeclaration(method))) ||
        method.typeParameters ||
        method.asteriskToken ||
        member.parent.typeParameters ||
        method.questionToken
    )
        return null;
    if (ts.isMethodSignature(member) && checker.getSymbolAtLocation(member.name)?.declarations?.length > 1) return null;
    const edits = [];
    if (signature.typeParameters) {
        // A previously contextual method may implement a generic signature.
        // Do not introduce a new binding over an existing use of its name.
        const names = new Set(signature.typeParameters.map((p) => p.name.text));
        let captures = false;
        walk(method, (node) => {
            if (ts.isIdentifier(node) && names.has(node.text)) captures = true;
        });
        if (captures) return null;
        edits.push([method.name.end, method.name.end, '<' + signature.typeParameters.map((p) => p.getText()).join(', ') + '>']);
    }
    let optional = false;
    for (const [i, param] of method.parameters.entries()) {
        const source = signature.parameters[i];
        if (!!param.dotDotDotToken !== !!source.dotDotDotToken || (param.name.getText() === 'this') !== (source.name.getText() === 'this'))
            return null;
        const addQuestion = source.questionToken && !param.questionToken && !param.initializer;
        if (param.questionToken || addQuestion) {
            if (!ts.isIdentifier(param.name) || param.dotDotDotToken || param.initializer) return null;
            optional = true;
        } else if (optional && !param.initializer && !param.dotDotDotToken) return null;
        if (param.dotDotDotToken && (i !== method.parameters.length - 1 || param.initializer)) return null;
        let text = addQuestion ? '?' : '';
        if (!param.type) {
            const type = annotation(source.type, signature, method, checker);
            if (!type) return null;
            text += ': ' + type;
        }
        const at = (param.questionToken ?? param.name).end;
        if (text) edits.push([at, at, text]);
    }
    if (!method.type) {
        const type = annotation(signature.type, signature, method, checker);
        if (!type) return null;
        // A callback returning a value can satisfy a void function type, but
        // annotating its implementation as void would reject that return.
        const inferred = checker.getSignatureFromDeclaration(method)?.getReturnType();
        const expected = checker.getTypeFromTypeNode(signature.type);
        if (!inferred || !checker.isTypeAssignableTo(inferred, expected)) return null;
        if (inferred.flags & ts.TypeFlags.Void && expected.flags & ts.TypeFlags.Unknown) return null;
        if (method.modifiers?.some((m) => m.kind === K.AsyncKeyword) && !checker.getPromisedTypeOfPromise(expected)) return null;
        edits.push([close.end, close.end, ': ' + type]);
    }
    return edits;
}
