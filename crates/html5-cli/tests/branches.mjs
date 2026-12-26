// Run after generating every client. Include worker and host modules as well
// as the files registered by the main script.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const outputs = join(root, 'out/rs3');
const revisions = readdirSync(join(root, 'clients/rs3'));
const ts = createRequire(join(outputs, revisions[0], 'package.json'))('typescript6');

function parse(file) {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    assert.equal(source.parseDiagnostics.length, 0, 'Invalid TypeScript in ' + file);
    return source;
}

function walk(node, visit) {
    visit(node);
    ts.forEachChild(node, (child) => walk(child, visit));
}

// Inspect actual syntax. Embedded GLSL/WGSL, string literals and comments
// are not JavaScript and must not be rewritten to satisfy these checks.
function unwrap(node) {
    while (
        ts.isParenthesizedExpression(node) ||
        ts.isAsExpression(node) ||
        ts.isNonNullExpression(node) ||
        ts.isTypeAssertionExpression(node) ||
        ts.isSatisfiesExpression(node)
    ) {
        node = node.expression;
    }
    return node;
}

function prototypeAccess(node) {
    if (ts.isPropertyAccessExpression(node)) return node.name.text === 'prototype';
    return (
        ts.isElementAccessExpression(node) &&
        ts.isStringLiteralLike(node.argumentExpression) &&
        node.argumentExpression.text === 'prototype'
    );
}

function legacyForm(node) {
    if (
        ts.isVariableDeclaration(node) &&
        ts.isIdentifier(node.name) &&
        node.type &&
        ts.isTypeReferenceNode(node.type) &&
        node.type.typeName.text === node.name.text + 'Api' &&
        node.initializer &&
        ts.isObjectLiteralExpression(unwrap(node.initializer)) &&
        node.parent.flags & ts.NodeFlags.Const &&
        ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export
    )
        return 'an exported API object for ' + node.name.text;
    if (ts.isInterfaceDeclaration(node) && /(?:Arg|Options)\d+$/.test(node.name.text))
        return 'an argument-specific interface ' + node.name.text;
    if (ts.isUnionTypeNode(node)) {
        let last = 0;
        for (let member of node.types) {
            while (ts.isParenthesizedTypeNode(member)) member = member.type;
            const isNull = ts.isLiteralTypeNode(member) && member.literal.kind === ts.SyntaxKind.NullKeyword;
            const rank = isNull ? 1 : member.kind === ts.SyntaxKind.UndefinedKeyword ? 2 : 0;
            if (rank < last) return 'a union with null or undefined out of order';
            last = rank;
        }
    }
    if ((ts.isAsExpression(node) || ts.isNonNullExpression(node)) && ts.isCallExpression(node.expression)) {
        const getter = node.expression.expression;
        if (ts.isPropertyAccessExpression(getter) && ['getData', 'getPos'].includes(getter.name.text))
            return 'a redundant assertion on ' + getter.name.text + '()';
    }
    if (ts.isAsExpression(node) && ts.isCallExpression(node.expression)) {
        const method = node.expression.expression;
        if (ts.isPropertyAccessExpression(method) && method.name.text === 'g1' && node.type.getText().includes('undefined'))
            return 'a cast widening a g1() byte read';
    }
    if (ts.isVariableDeclarationList(node) && !(node.flags & ts.NodeFlags.BlockScoped)) return 'var declaration';
    if (ts.isFunctionExpression(node) && !node.name) return 'anonymous function expression';
    if (ts.isCallExpression(node)) {
        const fn = unwrap(node.expression);
        if (ts.isFunctionExpression(fn) || ts.isArrowFunction(fn)) return 'immediately invoked function';
    }
    if (ts.isBinaryExpression(node) && ts.isAssignmentOperator(node.operatorToken.kind)) {
        const left = unwrap(node.left);
        if (ts.isPropertyAccessExpression(left) || ts.isElementAccessExpression(left)) {
            const target = unwrap(left.expression);
            if (prototypeAccess(left) || prototypeAccess(target)) return 'direct prototype assignment';
        }
    }
    if (ts.isIfStatement(node) && node.elseStatement && ts.isBlock(node.elseStatement)) {
        const body = node.elseStatement.statements;
        if (body.length === 1 && ts.isIfStatement(body[0])) return 'else block wrapping a single if';
    }
}

function checkStaticModule(source, revision) {
    const file = source.fileName;
    const name = basename(file, '.ts');
    const cls = source.statements.find((s) => ts.isClassDeclaration(s) && ts.getCombinedModifierFlags(s) & ts.ModifierFlags.Export);
    assert.ok(cls, file + ' should export a class');
    // In 780 the StringTools export has a trailing underscore.
    assert.equal(cls.name?.text, name === 'StringTools' && revision === '780' ? 'StringTools_' : name, file);
    assert.ok(!source.statements.some((s) => ts.isInterfaceDeclaration(s) && s.name.text === cls.name.text + 'Api'), file);
    assert.ok(cls.members.some(ts.isConstructorDeclaration), file + ' requires a private constructor');
    assert.ok(cls.members.some(ts.isMethodDeclaration), file + ' requires static methods');
    for (const node of [cls, ...cls.members]) {
        if (ts.isConstructorDeclaration(node)) {
            assert.ok(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Private, file + ' has a public constructor');
            continue;
        }
        if (node !== cls) assert.ok(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Static, file + ' ' + node.name.getText());
        const trivia = source.text.slice(node.pos, node.getStart());
        assert.ok(trivia.includes('// ' + revision + ' obf: '), file + ' lacks a mapping for ' + node.name.getText());
    }
    return cls;
}

function instanceClass(source) {
    const name = basename(source.fileName, '.ts');
    const cls = source.statements.find((node) => ts.isClassDeclaration(node) && node.name?.text === name);
    assert.ok(cls && ts.getCombinedModifierFlags(cls) & ts.ModifierFlags.Export, source.fileName + ' should export class ' + name);
    assert.ok(
        cls.members.some((m) => ts.isConstructorDeclaration(m) && m.body),
        name + ' requires a constructor'
    );
    assert.ok(
        cls.members.some((m) => ts.isMethodDeclaration(m) && !(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static)),
        name
    );
    for (const node of source.statements) {
        if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))
            assert.notEqual(node.name.text, name, name + ' must expose its own instance type');
        if (ts.isClassDeclaration(node)) assert.notEqual(node.name?.text, name + 'Impl', source.fileName);
    }
    return cls;
}

function inlineOptions(source) {
    const cls = instanceClass(source);
    const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    const options = ctor.parameters[0]?.type;
    assert.ok(options && ts.isTypeLiteralNode(options), source.fileName + ' should type options directly on the constructor');
    for (const node of source.statements) {
        if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node))
            assert.notEqual(node.name.text, cls.name.text + 'Options', source.fileName);
    }
    return { cls, options };
}

// Discover the implementations in the emitted syntax. A revision may
// still give one of the factories an unidentified module name.
function checkLookup(node, file, lookups, aliases) {
    const value = /^(string \| number|number \| string)$/;
    if (ts.isMethodDeclaration(node) && node.body && value.test(node.parameters.at(-1)?.type?.getText())) {
        const [key, fallback] = node.parameters.slice(-2);
        if (key?.type?.kind === ts.SyntaxKind.NumberKeyword) {
            const [result, extra] = node.body.statements;
            assert.ok(!extra && ts.isReturnStatement(result), file + ' ' + node.name.getText());
            const expression = result.expression;
            assert.ok(ts.isBinaryExpression(expression) && expression.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken, file);
            assert.ok(ts.isElementAccessExpression(expression.left) && expression.left.questionDotToken, file);
            assert.equal(expression.left.argumentExpression.getText(), key.name.getText());
            assert.equal(expression.right.getText(), fallback.name.getText());
            aliases.add(file + '.' + node.name.getText());
        }
    }
    if (node.name?.text !== 'getParam') return;
    const implementation = ts.isMethodDeclaration(node);
    // Public instance and factory contracts mirror the implementation.
    // A consumer's private argument shape has no decoded table of its own.
    const api = ts.isInterfaceDeclaration(node.parent) && node.parent.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!implementation && !api) return;
    const signature = ts.isPropertySignature(node) ? node.type : node;
    if (!signature || !ts.isFunctionLike(signature) || signature.parameters.length < 2) return;
    if (implementation) lookups.add(file);
    assert.match(signature.parameters.at(-1).type.getText(), value, file);
    if (signature.type) assert.match(signature.type.getText(), value, file);
}

for (const revision of revisions) {
    test(revision + ' exports configuration classes with inline constructor parameters', () => {
        const config = join(outputs, revision, 'src/jagex7/game/runetek5/config');
        const list = inlineOptions(parse(join(config, 'objtype/ObjTypeList.ts')));
        assert.ok(list.options.members.some((m) => m.type?.getText() === 'typeof Js5ResourceProvider'));
        const init = list.cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
        const guard = init.body.statements[0];
        assert.ok(ts.isIfStatement(guard) && ts.isBlock(guard.thenStatement) && ts.isThrowStatement(guard.thenStatement.statements[0]));
        assert.match(list.cls.getText(), /new ObjType\(/);
        assert.doesNotMatch(list.cls.getText(), /new\s+\(\s*ObjType as\b/);
        const providerField = list.cls.members.find(
            (m) => ts.isPropertyDeclaration(m) && m.type?.getText() === 'typeof Js5ResourceProvider'
        );
        assert.ok(ts.isPrivateIdentifier(providerField.name) && ts.getCombinedModifierFlags(providerField) & ts.ModifierFlags.Readonly);
        assert.ok(
            list.cls.members.some((m) => ts.isMethodDeclaration(m) && m.name.getText() === 'list' && m.type?.getText() === 'ObjType | null')
        );
        const custom = inlineOptions(parse(join(config, 'objtype/ObjTypeCustomisation.ts')));
        assert.ok(custom.options.members.some((m) => m.type?.getText() === 'Packet'));
        assert.ok(custom.options.members.some((m) => /\bObjType\b/.test(m.type?.getText() ?? '')));
        const sky = inlineOptions(parse(join(config, 'skyboxtype/SkyBoxType.ts')));
        assert.ok(sky.options.members.some((m) => m.name?.text === 'myID' && m.type?.kind === ts.SyntaxKind.NumberKeyword));
        assert.ok(sky.cls.members.some((m) => ts.isMethodDeclaration(m) && m.name.getText() === 'decode'));
        const provider = parse(join(outputs, revision, 'src/jagex7/client/config/ConfigProvider.ts'));
        assert.match(provider.text, /new ObjTypeList\(\{/);
    });

    test(revision + ' constructs preference classes directly and keeps their static constants', () => {
        const directory = join(outputs, revision, 'src/jagex7/game/runetek5/clientoptions');
        const options = parse(join(directory, 'ClientOptions.ts'));
        for (const [name, count, calls] of [
            ['DrawDistanceOption', 5, 1],
            ['VolumeOption', 2, 5]
        ]) {
            const cls = instanceClass(parse(join(directory, 'options', name + '.ts')));
            assert.equal(cls.heritageClauses?.[0].types[0].getText(), 'ClientOption');
            const constants = cls.members.filter(
                (m) => ts.isPropertyDeclaration(m) && ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static
            );
            assert.equal(constants.length, count, name);
            assert.ok(
                constants.every((m) => m.initializer),
                name
            );
            let seen = 0;
            walk(options, (node) => {
                if ((!ts.isCallExpression(node) && !ts.isNewExpression(node)) || unwrap(node.expression).getText() !== name) return;
                assert.ok(ts.isNewExpression(node) && ts.isIdentifier(node.expression), name + ' should use new without a cast');
                seen++;
            });
            assert.equal(seen, calls, name);
        }
    });

    test(revision + ' decodes objects with the real packet and keeps mixed parameter values', () => {
        const source = parse(join(outputs, revision, 'src/jagex7/game/runetek5/config/objtype/ObjType.ts'));
        assert.match(source.text, /import type \{ Packet \} from '[^']*\/bytepacking\/Packet';/);
        assert.doesNotMatch(source.text, /\bObjTypedecodeArg1\b/);
        const cls = source.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === 'ObjType');
        const decode = cls.members.find((m) => ts.isMethodDeclaration(m) && m.name.getText() === 'decode');
        assert.equal(decode.parameters[0].type.getText(), 'Packet');
        assert.equal(decode.parameters[0].name.text, 'arg0');
        assert.match(source.text, /\b(?:let|const) var1\b/);
        const parameters = cls.members.filter(ts.isMethodDeclaration).flatMap((m) => m.parameters.map((p) => p.type?.getText()));
        assert.ok(parameters.includes('ObjTypeCustomisation'));
        assert.ok(parameters.includes('ObjType'));
        assert.ok(parameters.includes('PlayerModel'));
        assert.ok(!source.statements.some((s) => ts.isInterfaceDeclaration(s) && s.name.text === 'ObjType'));
        const field = (key) => cls.members.find((m) => ts.isPropertyDeclaration(m) && m.name.text === key).type.getText();
        assert.equal(field('myID'), 'number');
        const id = cls.members.find((m) => ts.isPropertyDeclaration(m) && m.name.text === 'myID');
        assert.ok(ts.getCombinedModifierFlags(id) & ts.ModifierFlags.Readonly);
        assert.ok(cls.members.some((m) => ts.isPropertyDeclaration(m) && ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Private));
        const list = cls.members.find((m) => ts.isPropertyDeclaration(m) && m.type?.getText() === 'ObjTypeList');
        assert.ok(list && ts.getCombinedModifierFlags(list) & ts.ModifierFlags.Readonly, revision + ' object list');
        assert.doesNotMatch(source.text, /interface ObjType(?:_\w+)?Arg\d+\b|NonNullable<ObjType\[['"]|\btranslate as\b/);
        assert.equal(source.text.match(/\bnew Model\(/g)?.length, 4);
        assert.match(source.text, /\bnew ModelRT7\(/, revision + ' should use the declared render model constructor');
        assert.doesNotMatch(source.text, /\bnew\s+\((?:Model|ModelRT7)\s+as\b/);
        // Field and method names vary by archive. A stack lookup and its
        // unlit cache should call the actual receiver in every revision.
        walk(source, (node) => {
            if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression)) return;
            const receiver = ts.skipParentheses(node.expression.expression);
            if (!ts.isAsExpression(receiver) || !ts.isIntersectionTypeNode(receiver.type)) return;
            const original = unwrap(receiver.expression);
            if (ts.isIdentifier(original) || ts.isCallExpression(original))
                assert.fail(revision + ' has a synthetic receiver for ' + node.expression.name.text);
        });
        const models = cls.members.filter((m) => ts.isMethodDeclaration(m) && m.parameters.at(-1)?.type?.getText() === 'PlayerModel');
        assert.ok(models.some((m) => m.parameters.length === 2 && m.type?.getText() === 'Model | null'));
        assert.ok(models.some((m) => m.parameters.length === 3 && m.type?.getText() === 'ModelRT7 | null'));
        assert.ok(cls.members.some((m) => ts.isMethodDeclaration(m) && m.type?.getText() === 'ObjType | null'));
        assert.equal(source.text.match(/\.find\(this\.myID\)/g)?.length, 2);
        assert.doesNotMatch(source.text, /^\s*let [\w$]+: number;$/m);
        assert.doesNotMatch(source.text, /^\s*this\.[\w$]+;$/m);

        // Action setters and fields are obfuscated differently by each archive.
        const actions = new Set();
        for (const method of cls.members.filter(ts.isMethodDeclaration)) {
            if (method.parameters.length !== 1 || method.body?.statements.length !== 1) continue;
            const statement = method.body.statements[0];
            if (!ts.isExpressionStatement(statement) || !ts.isBinaryExpression(statement.expression)) continue;
            const { left, right, operatorToken } = statement.expression;
            if (
                operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
                !ts.isPropertyAccessExpression(left) ||
                left.expression.kind !== ts.SyntaxKind.ThisKeyword
            )
                continue;
            const input = method.parameters[0];
            if (!ts.isIdentifier(right) || right.text !== input.name.getText()) continue;
            const type = input.type.getText();
            if (!type.includes('string') || !type.includes('[]')) continue;
            assert.doesNotMatch(type, /unknown/);
            assert.match(field(left.name.text), /string/);
            actions.add(left.name.text);
        }
        assert.ok(actions.size >= 2, 'expected typed ground and inventory setters');
        assert.match(field('params'), /string \| number|number \| string/);
    });

    test(revision + ' uses the registered factory, archive settings and packet types directly', () => {
        const root = join(outputs, revision, 'src');
        const list = parse(join(root, 'jagex7/game/runetek5/config/ConfigTypeList.ts'));
        assert.match(list.text, /interface ConfigTypeList<T>/);
        assert.match(list.text, /new LRUCache<T>\(/);
        assert.match(list.text, /: Packet \| null \| undefined;/);
        assert.match(list.text, /\.find\(arg0\)/);
        assert.match(list.text, /\.decode\(var\d+\)/);
        assert.match(list.text, /\.put\(var\d+, 1, arg0\)/);
        walk(list, (node) => {
            if (ts.isAsExpression(node)) assert.equal(node.type.getText(), 'ConfigTypeList<T>');
        });
        const provider = parse(join(root, 'jagex7/client/config/ConfigProvider.ts'));
        assert.doesNotMatch(provider.text, /\bConfigTypeList as\b/);
        const archives = readdirSync(root, { recursive: true }).filter((path) => path.endsWith('Js5Archive.ts'));
        assert.ok(archives.length);
        for (const path of archives) {
            const archive = parse(join(root, path));
            assert.match(archive.text, /\.getByID\(0\)\.\w+\(\) === undefined/);
            assert.doesNotMatch(archive.text, /\.getByID\(0\) as/);
        }
    });

    test(revision + ' resolves graphics and cache types against their own worker modules', () => {
        const output = join(outputs, revision);
        const order = JSON.parse(readFileSync(join(output, 'tools/order.json'), 'utf8'));
        const seen = new Set();
        for (const [script, files] of Object.entries(order)) {
            if (script === 'client.js') continue;
            for (const [module, type] of [
                ['ShaderCache', 'EffectList'],
                ['CRC32', 'Packet']
            ]) {
                const file = files.find((p) => p.endsWith('/' + module + '.ts'));
                if (!file) continue;
                const source = parse(join(output, file));
                const binding = source.statements.find(
                    (s) =>
                        ts.isImportDeclaration(s) &&
                        s.importClause?.isTypeOnly &&
                        s.importClause.namedBindings?.elements?.some((item) => item.name.text === type)
                );
                assert.ok(binding, file + ' should import ' + type);
                const target = files.find((p) => p.endsWith('/' + type + '.ts'));
                assert.ok(target);
                assert.equal(join(file, '..', binding.moduleSpecifier.text + '.ts'), join(target));
                seen.add(module);
            }
        }
        assert.deepEqual([...seen].sort(), ['CRC32', 'ShaderCache']);
    });

    test(revision + ' builds graphics benchmarks with direct renderer, primitive and effect calls', () => {
        const setup = parse(join(outputs, revision, 'src/jagex7/game/runetek5/clientoptions/GraphicsAutoSetup.ts'));
        assert.match(setup.text, /static [\w$]+\(arg0: typeof RT7Core\): undefined \{/);
        assert.equal(setup.text.match(/: Framebuffer \|/g)?.length, 2);
        assert.equal(setup.text.match(/new ModelRT7\(undefined,/g)?.length, 2);
        assert.match(setup.text, /= new CreateCylinder\(\{/);
        assert.match(setup.text, /= new FXAAEffect\(\{/);
        assert.match(setup.text, /= new BloomEffect\(\{/);
        walk(setup, (node) => {
            if (ts.isAsExpression(node)) assert.fail('Unresolved graphics setup cast in ' + setup.fileName + ' ' + node.getText());
        });
        for (const file of ['reflection/ReflectionManager.ts', 'effects/lighting/SSAOEffect.ts']) {
            const renderer = parse(join(outputs, revision, 'src/jagex7/graphics/runetek7', file));
            assert.match(renderer.text, /=> Framebuffer;/, file);
            assert.match(renderer.text, /: Framebuffer \| null/, file);
        }
        const audio = parse(join(outputs, revision, 'src/jagex7/game/runetek5/audio/SoundSystem.ts'));
        // Only the older sound visualizers construct meshes.
        if (audio.text.includes('/createprimitive/CreateCylinder')) {
            assert.match(audio.text, /= new CreateCylinder\(\{/);
            assert.match(audio.text, /new ModelRT7\(undefined,/);
            assert.doesNotMatch(audio.text, /\b(?:CreateCylinder|ModelRT7) as\b/);
        }
        const skeleton = parse(join(outputs, revision, 'src/jagex7/graphics/runetek7/animation/Skeleton.ts'));
        assert.match(skeleton.text, /return new ModelRT7\(undefined,/);
    });

    test(revision + ' uses modern declarations and control flow in every generated source', () => {
        const directory = join(outputs, revision, 'src');
        const files = readdirSync(directory, { recursive: true }).filter((file) => file.endsWith('.ts'));
        assert.ok(files.length, 'No generated sources for ' + revision);
        const stat = parse(join(directory, 'jagex7/game/runetek5/player/PlayerStat.ts'));
        const { options } = inlineOptions(stat);
        assert.ok(options.members.some((m) => m.type?.kind === ts.SyntaxKind.BooleanKeyword));
        const skill = options.members.find((m) => ts.isTypeReferenceNode(m.type)).type.typeName.getText();
        let skillDefaults = 0;
        let wordPacks = 0;
        const lookups = new Set();
        const aliases = new Set();
        for (const file of files) {
            const source = parse(join(directory, file));
            assert.doesNotMatch(source.text, /mapped synthetic interface|^\s*declare\s+/m, file);
            const classes = new Set(source.statements.filter(ts.isClassDeclaration).map((s) => s.name?.text));
            for (const node of source.statements) {
                if (ts.isInterfaceDeclaration(node)) assert.ok(!classes.has(node.name.text), file + ' duplicates ' + node.name.text);
            }
            if (source.text.includes('import { Huffman }') && source.text.includes('.getData()')) {
                wordPacks++;
                assert.doesNotMatch(source.text, /\bas\b|\bunknown\b/, file);
                const cls = checkStaticModule(source, revision);
                assert.match(cls.getText(), /static #field_\d+: typeof Huffman;/, file);
                const encoder =
                    cls.name.text === 'WordPack'
                        ? /static encode\$1\(arg0: Packet, arg1: string\): number \{/
                        : /static method_\d+\(arg0: Packet, arg1: string\): number \{/;
                assert.match(cls.getText(), encoder, file);
                assert.match(cls.getText(), /static [\w$]+\(arg0: Packet\): string \{/, file);
                assert.match(source.text, /\.decode\(new Uint8Array\(arg0\.getData\(\)\), arg0\.getPos\(\)/, file);
                assert.match(source.text, /return arg0\.getPos\(\) - var\d+;/, file);
            }
            if (source.text.includes('import { ' + skill + ' }') && source.text.includes('arg0.data')) {
                skillDefaults++;
                const defaults = inlineOptions(source);
                assert.ok(
                    defaults.options.members.some((m) => m.name?.text === 'data' && m.type?.getText() === 'Packet | undefined'),
                    file
                );
                assert.ok(source.text.includes('new Array<' + skill + '>('), file);
                assert.ok(source.text.includes('] = new ' + skill + '({'), file);
                assert.doesNotMatch(source.text, /\bas\b|\bunknown\b/, file);
            }
            if (file.endsWith('/' + skill + '.ts') || file.endsWith('\\' + skill + '.ts') || file.endsWith('PlayerSkillXPTable.ts')) {
                assert.doesNotMatch(source.text, /\bas\b|\bunknown\b/, file);
                if (skill === 'PlayerSkill' && file.endsWith('PlayerSkill.ts'))
                    assert.match(source.text, /xpTable: PlayerSkillXPTable;/, file);
            }
            assert.doesNotMatch(source.text, /\bPlayerStat as\b/, file);
            // Module exports should be the declarations users navigate to.
            // An empty literal asserted as const is a legitimate empty record.
            assert.doesNotMatch(source.text, /^export const [\w$]+ = (?:field|method)_\d+;$/m, file);
            assert.doesNotMatch(source.text, /^(?:export )?const [\w$]+ = \{\} as (?!const;)/m, file);
            if (
                ['CP1252', 'StringTools', 'AnimationManager', 'GraphicsAutoSetup', 'ReflectionManager', 'Huffman'].includes(
                    basename(file, '.ts')
                )
            ) {
                checkStaticModule(source, revision);
                assert.doesNotMatch(source.text, /^Object\.assign\(/m, file);
            }
            if (file.endsWith('Skeleton.ts') && source.text.includes('/model/ModelRT7')) {
                assert.doesNotMatch(source.text, /\bModelRT7 as\b/, file);
                assert.match(source.text, /return new ModelRT7\(undefined,/, file);
            }
            if (basename(file) === 'Packet.ts') {
                const factory = source.text.includes('export type Packet = PacketImpl;');
                if (factory) assert.match(source.text, /export const Packet = [^;]+return new PacketImpl\(/, file);
                const packet = factory
                    ? source.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === 'PacketImpl')
                    : instanceClass(source);
                assert.ok(packet, file);
                assert.match(packet.getText(), /\bgetData\(\): ArrayBuffer \{/, file);
                assert.match(packet.getText(), /\bgetPos\(\): number \{/, file);
                assert.match(packet.getText(), /\bg1\(\): number \{/, file);
            }
            walk(source, (node) => {
                checkLookup(node, file, lookups, aliases);
                const members = ts.isClassLike(node) ? node.members : ts.isObjectLiteralExpression(node) ? node.properties : undefined;
                if (members) {
                    for (let i = 1; i < members.length; i++) {
                        const previous = members[i - 1];
                        const next = members[i];
                        if (!ts.isFunctionLike(previous) || !previous.body || !ts.isFunctionLike(next) || !next.body) continue;
                        const between = source.text.slice(previous.end, next.getStart());
                        assert.match(between, /\n[ \t]*\n/, file + ' needs a blank line before ' + next.name?.getText());
                    }
                }
                const reason = legacyForm(node);
                if (reason) {
                    const { line } = source.getLineAndCharacterOfPosition(node.getStart());
                    assert.fail(revision + '/' + file + ':' + (line + 1) + ' still has ' + reason);
                }
            });
        }
        assert.equal(wordPacks, 1, revision + ' requires a WordPack implementation');
        assert.equal(skillDefaults, 1, revision + ' requires a skill defaults class');
        assert.equal(lookups.size, 8, revision + ' should preserve all eight parameter lookup implementations');
        assert.equal(aliases.size, 13, revision + ' should simplify the parameter lookups and their aliases');
    });
}

test('858 keeps the interface draw inside the multi-statement else branch', () => {
    const source = parse(join(outputs, '858/src/jagex7/client/draw/GameActivityOverlay.ts'));
    let found = false;
    walk(source, (node) => {
        if (!ts.isIfStatement(node) || !node.elseStatement || !ts.isBlock(node.elseStatement)) return;
        const [condition, draw] = node.elseStatement.statements;
        if (!condition || !ts.isIfStatement(condition) || !draw || !ts.isExpressionStatement(draw)) return;
        const call = draw.expression;
        if (!ts.isCallExpression(call) || !ts.isPropertyAccessExpression(call.expression)) return;
        const receiver = call.expression.expression;
        if (
            call.expression.name.text === 'mainDraw' &&
            ts.isPropertyAccessExpression(receiver) &&
            receiver.name.text === 'interfaceManager'
        ) {
            found = true;
        }
    });
    assert.ok(found, 'The conditional setup and subsequent interface draw must share their enclosing else block');
});

for (const [name, count, last] of [
    ['ObjType', 61, 249],
    ['WaterType', 30, 30],
    ['QuestType', 18, 249]
]) {
    test('858 ' + name + ' keeps all decoder branches in one else-if chain', () => {
        const source = parse(join(outputs, '858/src/jagex7/game/runetek5/config', name.toLowerCase(), name + '.ts'));
        let longest = [];
        walk(source, (node) => {
            if (!ts.isIfStatement(node) || (ts.isIfStatement(node.parent) && node.parent.elseStatement === node)) return;
            const conditions = [];
            for (let current = node; current && ts.isIfStatement(current); current = current.elseStatement) {
                conditions.push(current.expression);
            }
            if (conditions.length > longest.length) longest = conditions;
        });
        assert.equal(longest.length, count);
        for (const [condition, opcode] of [
            [longest[0], 1],
            [longest.at(-1), last]
        ]) {
            assert.ok(ts.isBinaryExpression(condition) && ts.isNumericLiteral(condition.right));
            assert.equal(Number(condition.right.text), opcode);
        }
    });
}
