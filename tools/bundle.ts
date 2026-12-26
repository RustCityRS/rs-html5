// Reassemble each client and worker in its original registration order.
import { mkdir } from 'node:fs/promises';
import { minify } from 'terser';
import ts from 'typescript6';

const order: string[] | Record<string, string[]> = await Bun.file('tools/order.json').json();
const scripts = Array.isArray(order) ? { 'client.js': order } : order;
const names: Record<string, Record<string, string>> = await Bun.file('tools/names.json').json();
const { browserParameters } = await Bun.file('package.json').json();
const compilerOptions: ts.CompilerOptions = {
    module: ts.ModuleKind.ESNext,
    moduleDetection: ts.ModuleDetectionKind.Legacy,
    target: ts.ScriptTarget.ES2022,
    // Do not add a strict-mode directive to the first statement of a script.
    alwaysStrict: false
};

// Module-private helpers and scratch buffers often share short names with
// other modules. Only the public binding belongs to the classic script.
// Keep private state local when lowering an ES module for the browser.
function isolate(file: ts.SourceFile, factory: ts.NodeFactory): ts.SourceFile {
    const visible = file.statements.filter(
        (s) =>
            ts.canHaveModifiers(s) &&
            s.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) &&
            !ts.isInterfaceDeclaration(s) &&
            !ts.isTypeAliasDeclaration(s)
    );
    const [statement] = visible;
    if (visible.length !== 1) return file;
    const members = file.statements.filter(
        (s) =>
            !ts.isImportDeclaration(s) &&
            !ts.isExportDeclaration(s) &&
            !ts.isInterfaceDeclaration(s) &&
            !ts.isTypeAliasDeclaration(s) &&
            !(ts.isExpressionStatement(s) && ts.isStringLiteral(s.expression))
    );
    if (members.length < 2 || members.some((s) => ts.isImportEqualsDeclaration(s) || ts.isExportAssignment(s))) return file;
    let name: ts.Identifier;
    let alias: ts.Identifier | undefined;
    if ((ts.isClassDeclaration(statement) || (ts.isFunctionDeclaration(statement) && statement.body)) && statement.name) {
        name = statement.name;
    } else if (ts.isVariableStatement(statement) && statement.declarationList.declarations.length === 1) {
        const [item] = statement.declarationList.declarations;
        if (!item.initializer || !ts.isIdentifier(item.name) || !(statement.declarationList.flags & ts.NodeFlags.Const)) return file;
        name = item.name;
        if (members.at(-1) === statement && ts.isIdentifier(item.initializer)) alias = item.initializer;
    } else return file;
    // A trailing alias can be returned directly. Otherwise keep the binding
    // in place for recursion and for registration code after its declaration.
    const runtime = new Set(members);
    if (alias) members.pop();
    else {
        const modifiers = ts
            .getModifiers(statement)
            ?.filter((m) => m.kind !== ts.SyntaxKind.ExportKeyword && m.kind !== ts.SyntaxKind.DefaultKeyword);
        members[members.indexOf(statement)] = factory.replaceModifiers(statement, modifiers);
    }
    const body = factory.createBlock([...members, factory.createReturnStatement(alias ?? name)], true);
    const scope = factory.createArrowFunction(undefined, undefined, [], undefined, undefined, body);
    const value = factory.createCallExpression(factory.createParenthesizedExpression(scope), undefined, []);
    const replacement = factory.createVariableDeclaration(name, undefined, undefined, value);
    // A script-level function also exposes a property on the worker global.
    const list = factory.createVariableDeclarationList(
        [replacement],
        ts.isFunctionDeclaration(statement) ? ts.NodeFlags.None : ts.NodeFlags.Const
    );
    return factory.updateSourceFile(
        file,
        file.statements
            .filter((s) => s === statement || !runtime.has(s))
            .map((s) => (s === statement ? factory.createVariableStatement(undefined, list) : s))
    );
}

// Imports in the recovered TS give tsc the same bindings that the ordered
// script already declares. Remove them before TS lowers any module syntax.
const classicScript: ts.TransformerFactory<ts.SourceFile> =
    ({ factory }) =>
    (file) => {
        const statements: ts.Statement[] = [];
        for (const statement of file.statements) {
            if (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) {
                continue;
            }
            if (ts.isExportAssignment(statement) || ts.isImportEqualsDeclaration(statement)) {
                throw new Error(`Unsupported module assignment in ${file.fileName}`);
            }
            if (ts.canHaveModifiers(statement) && statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
                const modifiers = ts
                    .getModifiers(statement)
                    ?.filter((m) => m.kind !== ts.SyntaxKind.ExportKeyword && m.kind !== ts.SyntaxKind.DefaultKeyword);
                statements.push(factory.replaceModifiers(statement, modifiers) as ts.Statement);
            } else {
                statements.push(statement);
            }
        }
        return factory.updateSourceFile(file, statements);
    };

function propertyKey(node: ts.Identifier | ts.StringLiteralLike, parent: ts.Node): boolean {
    if (
        ts.isPropertyAccessExpression(parent) ||
        ts.isPropertyDeclaration(parent) ||
        ts.isPropertyAssignment(parent) ||
        ts.isMethodDeclaration(parent) ||
        ts.isGetAccessorDeclaration(parent) ||
        ts.isSetAccessorDeclaration(parent) ||
        ts.isEnumMember(parent)
    )
        return parent.name === node;
    if (ts.isBindingElement(parent)) return parent.propertyName === node;
    // Computed identifiers are values. Only literal keys can be recovered.
    if (ts.isIdentifier(node)) return false;
    if (ts.isComputedPropertyName(parent)) return parent.expression === node;
    if (ts.isElementAccessExpression(parent)) return parent.argumentExpression === node;
    if (ts.isBinaryExpression(parent)) return parent.operatorToken.kind === ts.SyntaxKind.InKeyword && parent.left === node;
    if (!ts.isCallExpression(parent) || !ts.isPropertyAccessExpression(parent.expression)) return false;
    const { expression, name } = parent.expression;
    if (name.text === 'hasOwnProperty' || name.text === 'propertyIsEnumerable') return parent.arguments[0] === node;
    if (parent.arguments[1] !== node || !ts.isIdentifier(expression)) return false;
    if (expression.text === 'Object') return ['defineProperty', 'getOwnPropertyDescriptor', 'hasOwn'].includes(name.text);
    return (
        expression.text === 'Reflect' &&
        ['defineProperty', 'deleteProperty', 'get', 'getOwnPropertyDescriptor', 'has', 'set'].includes(name.text)
    );
}

// Each worker has its own namespace. Class placeholders are globally
// unique in the script. Field and method names may also be local variables.
function runtimeNames(names: Record<string, string>): ts.TransformerFactory<ts.SourceFile> {
    const classes = new Map<string, string>();
    const keys = new Map<string, string>();
    for (const [name, original] of Object.entries(names)) {
        if (/^class_\d+$/.test(name)) classes.set(name, original);
        else keys.set(name, original);
    }
    return (context) => {
        const { factory } = context;
        function visit(node: ts.Node, parent: ts.Node): ts.Node | undefined {
            // The archive creates public keys in constructors and registration
            // code. Type-only fields must not create keys earlier. Preserve
            // native field initializers and private brands, including #fields
            // that start undefined, and static names such as length.
            if (ts.isPropertyDeclaration(node) && node.type && !node.initializer && ts.isIdentifier(node.name)) return undefined;
            if (ts.isIdentifier(node) || ts.isStringLiteralLike(node)) {
                if (ts.isIdentifier(node)) {
                    const binding = classes.get(node.text);
                    if (binding) return factory.createIdentifier(binding);
                }
                const original = keys.get(node.text);
                if (original && propertyKey(node, parent)) {
                    return ts.isIdentifier(node) ? factory.createIdentifier(original) : factory.createStringLiteral(original);
                }
                return node;
            }
            const result = ts.visitEachChild(node, (child) => visit(child, node), context);
            if (ts.isShorthandPropertyAssignment(result)) {
                const original = keys.get(result.name.text);
                if (original) {
                    const value = result.objectAssignmentInitializer
                        ? factory.createAssignment(result.name, result.objectAssignmentInitializer)
                        : result.name;
                    return factory.createPropertyAssignment(original, value);
                }
            }
            if (
                ts.isBindingElement(result) &&
                !result.propertyName &&
                !result.dotDotDotToken &&
                ts.isObjectBindingPattern(parent) &&
                ts.isIdentifier(result.name)
            ) {
                const original = keys.get(result.name.text);
                if (original)
                    return factory.updateBindingElement(
                        result,
                        undefined,
                        factory.createIdentifier(original),
                        result.name,
                        result.initializer
                    );
            }
            return result;
        }
        return (file) => ts.visitEachChild(file, (child) => visit(child, file), context);
    };
}

async function readStatement(path: string, restore: ts.TransformerFactory<ts.SourceFile>) {
    if (!path.endsWith('.ts')) {
        throw new Error('Expected TypeScript source in tools/order.json, got ' + path);
    }
    const source = await Bun.file(path).text();
    return ts.transpileModule(source, {
        fileName: path,
        compilerOptions,
        // TS can insert an empty export after removing a type-only import.
        transformers: {
            before: [
                restore,
                ({ factory }) =>
                    (file) =>
                        isolate(file, factory),
                classicScript
            ],
            after: [classicScript]
        }
    }).outputText;
}

async function compile(source: string) {
    // Preserve the archive's public globals and message keys across scripts.
    const result = await minify(source, {
        ecma: 2022,
        module: false,
        compress: { ecma: 2022, pure_getters: false },
        mangle: true,
        format: { comments: false, ascii_only: true }
    });
    if (!result.code) {
        throw new Error('Failed to minify client script');
    }
    return result.code;
}

await mkdir('dist', { recursive: true });
const testScripts = Bun.env.HTML5_TEST_SCRIPTS === '1';
if (testScripts) {
    await mkdir('node_modules/.cache/html5', { recursive: true });
}
const workers: Record<string, string> = {};
let main: string | undefined;
for (const [filename, paths] of Object.entries(scripts)) {
    if (!/^[a-zA-Z0-9]+\.js$/.test(filename)) {
        throw new Error(`Invalid script name ${filename}`);
    }
    const files: string[] = [];
    const restore = runtimeNames(names[filename]);
    for (const path of paths) {
        files.push(await readStatement(path, restore));
    }
    const source = files.join('\n');
    if (testScripts) {
        await Bun.write(`node_modules/.cache/html5/${filename}`, source);
    }
    if (filename === 'client.js') {
        main = source;
    } else {
        workers[filename] = await compile(source);
    }
}
if (main === undefined) {
    throw new Error('No main script in tools/order.json');
}

const config = await Bun.file('jav_config.ws').text();
const splash = /^param=image=(splash\d+\.gif)$/m.exec(config)?.[1];
let image = '';
if (splash) {
    const bytes = Buffer.from(await Bun.file(splash).arrayBuffer());
    image = 'data:image/gif;base64,' + bytes.toString('base64');
    await Bun.write(`dist/${splash}`, bytes);
}
const host = new Bun.Transpiler({ loader: 'ts', target: 'browser' }).transformSync(await Bun.file('tools/browser.ts').text());
const assets = JSON.stringify({ workers, image, browserParameters });
const browser = `(function() {\n${host}\nlaunch(function(Worker) {\n${main}\n}, ${assets});\n})();`;
// Git may convert line endings on checkout. Keep the embedded notices byte-stable.
const license = (await Bun.file('LICENSE.md').text()).replaceAll('\r\n', '\n');
const notice = license.match(/\/\*![\s\S]*?\*\//g)?.join('\n');
if (!notice) {
    throw new Error('Missing archived client notices in LICENSE.md');
}
const size = await Bun.write('dist/client.js', notice + '\n' + (await compile(browser)));
const page = await Bun.file('client.html').text();
await Bun.write('dist/client.html', page.replace('src="./dist/client.js"', 'src="client.js"'));
await Bun.write('dist/jav_config.ws', config);
console.log(`Built dist/client.js (${size.toLocaleString()} bytes, ${Object.keys(workers).length} embedded workers)`);
