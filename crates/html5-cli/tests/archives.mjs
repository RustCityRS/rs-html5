// Compare built scripts with the original client registrations, before starting
// the game shell. No network, game server, UI or graphics device is needed.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { createContext, runInContext, Script } from 'node:vm';
import { capabilityProbe, registrationSource } from './classic.mjs';

const read = (path) => readFileSync(path, 'utf8');

// Independent coverage baselines for the archived command tables.
const commandCoverage = {
    780: { named: 971, remapped: 0 },
    783: { named: 980, remapped: 0 },
    789: { named: 1003, remapped: 0 },
    822: { named: 1109, remapped: 0 },
    831: { named: 1147, remapped: 0 },
    854: { named: 1224, remapped: 0 },
    855: { named: 1224, remapped: 0 },
    858: { named: 1224, remapped: 1224 }
};

const addedMethods = new Map([
    ['SoundSystem', 'locationSound'],
    ['ShaderManager', 'showShaderProgress']
]);

function load(file, main) {
    const messages = [];
    const global = {
        location: { href: 'http://localhost/html5/client/', protocol: 'http:' },
        navigator: { userAgent: '', platform: '' },
        postMessage: (message) => messages.push(message),
        performance: { now: () => 42 },
        setTimeout: () => 1,
        setInterval: () => 1,
        document: {
            getElementById: () => null,
            createElement: () => ({ style: {}, getContext: () => null })
        },
        console: { log() {} }
    };
    global.self = global;
    if (main) {
        global.window = global;
    }
    const context = createContext(global);
    const source = read(file);
    assert.ok(source.length > 0, file);
    const script = new Script(source, { filename: file });
    const registrations = main ? new Script(registrationSource(source, file), { filename: file }) : script;
    registrations.runInContext(context, { timeout: 10000 });
    if (!main) {
        assert.equal(typeof context.onmessage, 'function', file);
    }
    return { context, messages };
}

function symbols({ context }, names) {
    return runInContext('[' + names.join(',') + ']', context, { timeout: 1000 });
}

function shape(value, key = (name) => name) {
    if (value === null || typeof value !== 'object') {
        return typeof value === 'function' ? 'function' : value;
    }
    if (Array.isArray(value) || ArrayBuffer.isView(value)) {
        return [value.constructor.name, value.length];
    }
    return Object.keys(value).map(key);
}

// Promoted singletons and runtime helpers have this constructor. Distinguish
// native methods from function-valued fields and late Object.assign writes,
// which must still enumerate in their original positions.
let compiler;
function staticMethods(output, module, source, binding, names) {
    if (!binding[0].startsWith('export class ') || !source.includes('private constructor(')) return;
    const ts = (compiler ??= createRequire(resolve(output, 'package.json'))('typescript6'));
    const file = ts.createSourceFile(module, source, ts.ScriptTarget.ESNext, true);
    const owner = file.statements.find((n) => ts.isClassDeclaration(n) && n.getStart() === binding.index);
    const constructor = owner?.members.find(ts.isConstructorDeclaration);
    if (!constructor?.body || !(ts.getCombinedModifierFlags(constructor) & ts.ModifierFlags.Private)) return;
    assert.equal(constructor.parameters.length, 0, module);
    assert.equal(constructor.body.statements.length, 0, module);
    const keys = new Set();
    for (const member of owner.members) {
        if (!ts.isMethodDeclaration(member) || !member.body || ts.isPrivateIdentifier(member.name)) continue;
        const flags = ts.getCombinedModifierFlags(member);
        if (flags & ts.ModifierFlags.Private) continue;
        assert.ok(flags & ts.ModifierFlags.Static, module);
        const key = names[member.name.text] ?? member.name.text;
        assert.ok(!keys.has(key), module + ' duplicate method ' + key);
        keys.add(key);
    }
    return keys;
}

function checkStaticRegistration(original, actual, mapped, methods, added, label) {
    assert.ok(original !== null && typeof original === 'object' && !Array.isArray(original), label);
    assert.equal(typeof actual, 'function', label);
    assert.match(Function.prototype.toString.call(actual), /^class\s/, label);
    assert.deepEqual(Reflect.ownKeys(actual.prototype), ['constructor'], label);
    assert.equal(actual.prototype.constructor, actual, label);
    const keys = Object.keys(original);
    const members = keys.map(mapped);
    if (added) members.push(added);
    const fields = members.filter((key) => !methods.has(key) && key !== 'length');
    // Class methods are installed before fields. vec3.length can also be
    // a function-valued field. Either form reuses the intrinsic length slot.
    const methodKeys = members.filter((key) => methods.has(key));
    assert.deepEqual(new Set(methodKeys), methods, label + ' method keys');
    const native = methodKeys.filter((key) => key !== 'length');
    const length = members.indexOf('length');
    if (length === -1) assert.equal(actual.length, 0, label + ' constructor arity');
    else assert.equal(typeof original[keys[length]], 'function', label + '.length');
    const enumerable = length !== -1 && !methods.has('length') ? ['length', ...fields] : fields;
    assert.deepEqual(Object.keys(actual), enumerable, label + ' enumerable keys');
    assert.deepEqual(Reflect.ownKeys(actual), ['length', 'name', 'prototype', ...native, ...fields], label + ' own keys');
    for (const [i, key] of members.entries()) {
        const before = i < keys.length ? Object.getOwnPropertyDescriptor(original, keys[i]) : undefined;
        const after = Object.getOwnPropertyDescriptor(actual, key);
        const member = label + '.' + key;
        assert.ok(after && 'value' in after, member);
        assert.equal(after.enumerable, !methods.has(key), member);
        assert.equal(after.configurable, before?.configurable ?? true, member);
        assert.equal(after.writable, before?.writable ?? true, member);
        if (!before || typeof before.value === 'function' || methods.has(key)) {
            if (before) assert.equal(typeof before.value, 'function', member);
            assert.equal(typeof after.value, 'function', member);
        }
    }
}

for (const revision of readdirSync('clients/rs3')) {
    const archive = 'clients/rs3/' + revision;
    const output = 'out/rs3/' + revision;
    const rows = read(archive + '/mapping.tsv')
        .trimEnd()
        .split(/\r?\n/)
        .map((row) => row.split('\t'));
    const manifest = JSON.parse(read(archive + '/client.json'));
    const { scripts, browserParameters } = manifest;
    const fixes = new Map(rows.filter(([kind]) => kind === 'fix').map((row) => [row[1], row[6]]));
    const methods = Map.groupBy(
        rows.filter(([kind]) => kind === 'method'),
        ([, owner]) => owner
    );
    const probe = capabilityProbe(rows, manifest);
    const order = JSON.parse(read(output + '/tools/order.json'));
    const runtimeNames = JSON.parse(read(output + '/tools/names.json'));
    test(revision + ' browser host is wired into the client only', () => {
        const helpers = ['CanvasCursor', 'GameCursor', 'SharpUpscaler'].map((name) => 'src/host/' + name + '.ts');
        for (const [name, files] of Object.entries(order)) {
            const host = files.filter((file) => file.startsWith('src/host/'));
            assert.deepEqual(host, name === 'client.js' ? helpers : [], name);
        }
        const client = read(output + '/src/Client.ts');
        assert.match(client, /new SharpUpscaler\(/);
        assert.match(client, /GameActivityOverlay\.mainDraw\(\);\s*upscaler\?\.present\(\);/);
        assert.equal(client.match(/upscaler\?\.destroy\(\)/g)?.length, 2);
        assert.match(client, /SoundManager\.closeAudio\(\)/);
        if ([...fixes.values()].includes('Js5MasterIndex')) {
            assert.match(client, /JS5_MASTER_INDEX_KEY = \{ exponent: PublicKeys\.LOGIN_RSAE, modulus: PublicKeys\.LOGIN_RSAM \}/);
            assert.match(client, /Js5ResourceProvider\.\w+\([^;]+,\s*JS5_MASTER_INDEX_KEY\s*\);/);
        }
        const ui = read(output + '/src/jagex7/client/interface/InterfaceManager.ts');
        assert.match(ui, /new GameCursor\(\)/);
        assert.doesNotMatch(ui, /\/customcursor_/);
        assert.match(ui, /import \{ fitLoginBackground, isWideLoginFooter \} from '\.\/LoginBackground'/);
    });
    test(revision + ' standalone project and distribution', () => {
        const config = read(output + '/jav_config.ws');
        const splash = /^param=image=(splash\d+\.gif)$/m.exec(config)?.[1];
        assert.ok(splash);
        const root = ['LICENSE.md', 'README.md', 'bun.lock', 'client.html', 'dist', 'jav_config.ws',
            'node_modules', 'package.json', splash, 'src', 'tools', 'tsconfig.json'];
        assert.deepEqual(readdirSync(output).sort(), root.sort());
        assert.deepEqual(readdirSync(output + '/dist').sort(), ['client.html', 'client.js', 'jav_config.ws', splash]);
        const pkg = JSON.parse(read(output + '/package.json'));
        assert.equal(pkg.name, 'rs-html5');
        assert.equal(pkg.clientRevision, Number(revision));
        assert.deepEqual(pkg.browserParameters, browserParameters);

        const readme = read(output + '/README.md');
        assert.equal(readme.split(/\r?\n/, 1)[0], '# RuneScape 3 (rev ' + revision + ')');
        const urls = readme.match(/https?:\/\/[^\s)>]+/g) ?? [];
        assert.ok(urls.includes('https://github.com/RustCityRS/rs-lazarus/tree/rs3/' + revision));
        assert.ok(urls.includes('https://github.com/RustCityRS/rs-html5'));
        const cache = archive + '/cache.txt';
        const cacheLinks = urls.filter((url) => /^https?:\/\/archive\.openrs2\.org\/caches\//.test(url));
        assert.deepEqual(new Set(cacheLinks), new Set(existsSync(cache) ? [read(cache).trim()] : []));

        const sections = readme.split(/^## /m).slice(1);
        const headings = sections.map((section) => section.split(/\r?\n/, 1)[0]);
        const expected = ['Running', 'Differences from the original HTML5 client', 'Limitations', 'Parameters', 'Changes', 'Building', 'Contents'];
        assert.deepEqual(headings.filter((heading) => expected.includes(heading)), expected);
        const parameters = sections[headings.indexOf('Parameters')];
        const entries = new Map(Array.from(config.matchAll(/^param=([^=\r\n]+)=(.*)$/gm), ([, key, value]) => [key, value]));
        for (const [name, value] of entries) {
            const cell = value ? '`' + value.replaceAll('|', '\\|') + '`' : '(empty)';
            assert.ok(parameters.includes('| `' + name + '` | ' + cell + ' |'), 'incorrect README parameter ' + name);
        }

        assert.equal(read(output + '/dist/jav_config.ws'), config);
        assert.equal(read(output + '/dist/client.html'), read(output + '/client.html').replace('./dist/client.js', 'client.js'));
        const image = readFileSync(archive + '/' + splash);
        assert.deepEqual(readFileSync(output + '/' + splash), image);
        assert.deepEqual(readFileSync(output + '/dist/' + splash), image);
        const bundle = read(output + '/dist/client.js');
        assert.ok(bundle.includes(image.toString('base64')));
        const notices = read(archive + '/obf/bootstrap.js').replaceAll('\r\n', '\n').match(/\/\*![\s\S]*?\*\//g);
        assert.ok(notices?.length);
        const license = read(output + '/LICENSE.md');
        assert.ok(!license.includes('\r'), 'expected consistent LF in the generated license');
        for (const notice of notices) {
            assert.ok(license.includes(notice) && bundle.includes(notice));
        }
        const code = bundle.slice(bundle.lastIndexOf('*/') + 2).trim();
        assert.ok(code.length > 0 && !code.includes('\n'), 'expected minified client');
    });
    for (const file of Object.keys(scripts)) {
        test(revision + ' ' + file, () => {
            const script = file.slice(0, -3);
            const properties = new Map(
                rows.filter(([kind, owner]) => (kind === 'property' || kind === 'wire') && owner === script).map((row) => [row[2], row[6]])
            );
            const mapped = (key) => properties.get(key) ?? key;
            const main = script === 'bootstrap';
            const target = main ? 'client.js' : file;
            const files = Array.isArray(order) ? order : order[target];
            for (const file of files) {
                assert.ok(file.endsWith('.ts'), 'untyped source ' + file);
            }
            const names = runtimeNames[target];
            const paths = new Map(files.map((path) => {
                const stem = path.slice(0, -3).replace(/class_\d+$/, (key) => names[key] ?? key);
                return [stem, path];
            }));
            const original = load(archive + '/obf/' + file, main);
            const rebuilt = load(output + '/node_modules/.cache/html5/' + target, main);
            if (files.some((name) => name.endsWith('/Js5Compression.ts'))) {
                const [Packet, compression] = symbols(rebuilt, ['Packet', 'Js5Compression']);
                const payload = Buffer.from('5d0020000000291d49c669219a05bceeed3a8b5152cc51fffafe045c65e401ef9000', 'hex');
                const expected = Buffer.from('RuneTek 858 JS5! '.repeat(48));
                const data = Buffer.alloc(9 + payload.length);
                data[0] = 3;
                data.writeInt32BE(payload.length, 1);
                data.writeInt32BE(expected.length, 5);
                payload.copy(data, 9);
                // Some JS5 workers retain a forwarding factory with attached methods.
                const packetClass = /^class\s/.test(Function.prototype.toString.call(Packet));
                const decode = () => compression.decompress(packetClass ? new Packet(undefined, data.buffer) : Packet(undefined, data.buffer));
                assert.deepEqual(Buffer.from(decode().getData()), expected);
                data.writeInt32BE(payload.length + 1, 1);
                assert.throws(decode, /LZMA/);
            }
            const sourceNames = [];
            const emittedNames = [];
            const registrations = [];
            for (const [kind, owner, , , , , path] of rows) {
                if (kind !== 'class' || !owner.startsWith(script + '.')) {
                    continue;
                }
                const prefix = main ? 'src/' : 'src/workers/' + script + '/';
                const module = paths.get(prefix + path);
                assert.ok(module, owner + ' ' + path);
                const source = read(output + '/' + module);
                // Private module declarations can precede the exported binding.
                const binding = source.match(/^export\s+(?:class|function|var|const|let)\s+([\w$]+)\b/m);
                assert.ok(binding, module);
                const comment = `// ${revision} obf: ${owner}`;
                // Promoting a local constructor can attach its original key
                // alongside the public factory's key on the exported class.
                const start = source.lastIndexOf(comment + '\n', binding.index);
                assert.ok(start >= 0 && (start === 0 || source[start - 1] === '\n'), module);
                const annotations = source.slice(start + comment.length + 1, binding.index);
                for (const line of annotations.split('\n').slice(0, -1)) assert.ok(line.startsWith(comment + '.'), module);
                for (const [, , key] of methods.get(owner) ?? []) {
                    assert.ok(source.includes(comment + '.' + key + '\n'), module + ' missing original method ' + owner + '.' + key);
                }
                if (binding[1] === 'ObjType') {
                    const keys = new Map([...properties].map(([key, name]) => [name, key]));
                    for (const [declaration, key] of [
                        ['model$1:', keys.get('model$1')],
                        ['getID(', keys.get('getID')],
                        ['decode(', 'decode'],
                        ['constructor(', '<init>']
                    ]) {
                        assert.ok(key, 'missing mapping for ' + declaration);
                        assert.ok(source.includes(`\n    ${comment}.${key}\n    ${declaration}`), module + ' ' + declaration);
                    }
                }
                if (['Model', 'ModelRT7', 'GeometryBatch', 'PathingEntity', 'Packet', 'SpriteData'].includes(binding[1])) {
                    assert.match(source, /^\s*(?:export )?class \w+/m, module);
                    assert.doesNotMatch(source, /\.prototype\.\w+\s*=\s*function\b/, module);
                }
                if (['InterfaceManager', 'SoundSystem', 'World', 'Client', 'Model', 'Camera'].includes(binding[1])) {
                    assert.doesNotMatch(source, /^export const \w+ = \(function\s*\(\)/m, module);
                    assert.doesNotMatch(source, /^export const \w+ = \(\(\) => \{/m, module);
                }
                sourceNames.push(owner.slice(script.length + 1));
                emittedNames.push(names[binding[1]] ?? binding[1]);
                registrations.push(staticMethods(output, module, source, binding, names));
            }
            assert.ok(sourceNames.length);
            const expected = symbols(original, sourceNames);
            const actual = symbols(rebuilt, emittedNames);
            const sprite = emittedNames.indexOf('SpriteData');
            if (sprite !== -1) {
                const options = { width: 1, height: 1, image: [3, 4, 5, 6] };
                const originalSprite = expected[sprite](options);
                const modernSprite = new actual[sprite](options);
                assert.deepEqual(Object.keys(modernSprite), Object.keys(originalSprite).map(mapped));
                assert.deepEqual(
                    Object.keys(Object.getPrototypeOf(modernSprite)),
                    Object.keys(Object.getPrototypeOf(originalSprite)).map(mapped)
                );
                assert.deepEqual([...modernSprite.image], [...originalSprite.image]);
            }
            for (let i = 0; i < sourceNames.length; i++) {
                const keys = shape(expected[i], mapped);
                const method = addedMethods.get(fixes.get(script + '.' + sourceNames[i]));
                if (emittedNames[i] === 'Js5Archive') {
                    // A registered archive set has native methods and later adds
                    // its archive entries as enumerable properties. Check both
                    // sequences against the original, including worker copies.
                    const prototype = Object.getPrototypeOf(actual[i]);
                    assert.ok(actual.includes(prototype.constructor));
                    const originalKeys = Object.keys(expected[i]);
                    const methods = originalKeys.filter((k) => typeof expected[i][k] === 'function').map(mapped);
                    const entries = originalKeys.filter((k) => typeof expected[i][k] !== 'function').map(mapped);
                    assert.deepEqual(Reflect.ownKeys(prototype), ['constructor', ...methods]);
                    assert.deepEqual(Object.keys(actual[i]), entries);
                    for (const key of methods) {
                        const descriptor = Object.getOwnPropertyDescriptor(prototype, key);
                        assert.equal(descriptor.enumerable, false);
                        assert.equal(typeof descriptor.value, 'function');
                        assert.equal(actual[i][key], descriptor.value);
                    }
                    continue;
                }
                if (registrations[i]) {
                    const label = sourceNames[i] + ' -> ' + emittedNames[i];
                    let registration = expected[i];
                    if (emittedNames[i] === 'BrowserRuntime') {
                        // This module originally returned undefined and installed
                        // its functions directly on the client or worker global.
                        assert.equal(registration, undefined, label);
                        const keys = Object.keys(original.context).filter((key) => registrations[i].has(mapped(key)));
                        assert.ok(keys.length, label);
                        registration = Object.fromEntries(keys.map((key) => [key, original.context[key]]));
                        for (const key of keys) assert.equal(rebuilt.context[mapped(key)], actual[i][mapped(key)], label + '.' + key);
                    }
                    checkStaticRegistration(registration, actual[i], mapped, registrations[i], method, label);
                    continue;
                }
                if (method) {
                    keys.push(method);
                    assert.equal(typeof actual[i][method], 'function');
                }
                assert.deepEqual(shape(actual[i]), keys, sourceNames[i] + ' -> ' + emittedNames[i]);
            }
            if (main) {
                const publicKeys = emittedNames.indexOf('PublicKeys');
                assert.notEqual(publicKeys, -1, 'missing PublicKeys module');
                for (const name of ['LOGIN_RSAE', 'LOGIN_RSAM']) assert.ok(Object.hasOwn(actual[publicKeys], name), name);
                // Compare the original and generated arrays across VM contexts.
                for (const [key, value] of Object.entries(expected[publicKeys])) {
                    const name = mapped(key);
                    assert.deepEqual([...actual[publicKeys][name]], [...value], 'PublicKeys.' + name);
                }
                const ids = new Set();
                let total = 0;
                let remapped = 0;
                const mnemonics = new Set();
                for (const [kind, owner, key, descriptor, slot, , id, mnemonic] of rows) {
                    if (kind !== 'cs2') {
                        continue;
                    }
                    const index = sourceNames.indexOf(owner.slice(script.length + 1));
                    const [, , value, flag] = descriptor.split(':');
                    if (!total) {
                        total = Object.values(expected[index]).filter(
                            (entry) => typeof entry?.[value] === 'number' && typeof entry?.[flag] === 'boolean'
                        ).length;
                    }
                    assert.equal(mapped(value), 'opcode');
                    assert.equal(mapped(flag), 'largeOperand');
                    assert.ok(!ids.has(id), 'duplicate opcode ' + id);
                    ids.add(id);
                    if (id !== slot) {
                        remapped++;
                    }
                    if (mnemonic) {
                        assert.ok(!mnemonics.has(mnemonic), 'duplicate mnemonic ' + mnemonic);
                        mnemonics.add(mnemonic);
                        if (properties.has(key)) {
                            assert.equal(mapped(key), '_' + mnemonic);
                        }
                    } else {
                        assert.equal(mapped(key), key);
                    }
                    assert.equal(expected[index][key][value], Number(slot), key);
                    assert.equal(actual[index][mapped(key)][mapped(value)], Number(id), key);
                    assert.equal(actual[index][mapped(key)][mapped(flag)], expected[index][key][flag], key);
                }
                assert.ok(total > 0);
                assert.equal(ids.size, total);
                const coverage = commandCoverage[revision];
                if (coverage) {
                    assert.ok(mnemonics.size >= coverage.named, 'lost mapped CS2 commands');
                    assert.equal(remapped, coverage.remapped, 'unexpected number of changed CS2 slots');
                }
            } else if (file === probe) {
                for (const worker of [original, rebuilt]) {
                    runInContext('self.onmessage({ data: null }); self.onmessage({ data: -1 })', worker.context, { timeout: 1000 });
                    assert.equal(worker.messages.length, 0);
                    runInContext('self.onmessage({ data: 0 })', worker.context, { timeout: 1000 });
                    worker.context.WebSocket = class {
                        get binaryType() {
                            return 'blob';
                        }
                    };
                    runInContext('self.onmessage({ data: 0 })', worker.context, { timeout: 1000 });
                    assert.deepEqual(
                        worker.messages.map((response) => response.supported),
                        [false, true]
                    );
                }
                for (const [i, message] of original.messages.entries()) {
                    const expectedReply = Object.fromEntries(Object.entries(message).map(([k, v]) => [mapped(k), v]));
                    assert.equal(expectedReply.messageType, 0);
                    assert.equal(JSON.stringify(rebuilt.messages[i]), JSON.stringify(expectedReply));
                }
            }
        });
    }
}
