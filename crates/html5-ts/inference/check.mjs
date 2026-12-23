import { readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { ts, walk } from './compiler.mjs';
import { analyze, emit } from './emit.mjs';
import { link } from './link.mjs';
import { branches } from './branches.mjs';
import { scriptState } from './scripts.mjs';
import { records } from './records.mjs';
import { refine } from './refine.mjs';
import { improve } from './evidence.mjs';
import { zlibReceivers } from './operators.mjs';
import { repairGlobals, recoverGlobals } from './globals.mjs';
import { prototypeHelpers } from './prototype.mjs';

const read = (file) => readFileSync(file, 'utf8');
const canonical = (file) => resolve(file).replaceAll('\\', '/');
export function recoverScripts(order) {
    const input = new Map();
    const recovered = new Map();
    for (const files of Array.isArray(order) ? [order] : Object.values(order)) {
        const names = new Map();
        for (const file of files) {
            const text = read(file);
            const label = text.match(/^(?:export )?(?:let|const|var) ([\w$]+) =/m)?.[1];
            if (label) {
                names.set(label, file);
            }
            if (file.endsWith('.ts')) {
                for (const match of text.matchAll(/^export (?:class|function) ([\w$]+)\b/gm)) names.set(match[1], file);
            }
            input.set(file, text);
        }
        const runtime = input.get(names.get('BrowserRuntime'));
        const helpers = runtime && prototypeHelpers(runtime);
        const modules = [];
        for (const file of files) {
            if (file.endsWith('.ts') || recovered.has(file)) continue;
            if (!file.endsWith('.js')) throw new Error('Unexpected script input ' + file);
            const module = analyze(file, repairGlobals(file, input.get(file), names, input), names, helpers);
            if (!module) throw new Error('Cannot analyze ' + file + ' for TypeScript recovery');
            modules.push(module);
        }
        link(modules, input);
        for (const module of modules) {
            const entry = emit(module);
            if (!entry?.source) throw new Error('Missing TypeScript source for ' + module.file);
            // Retain local constructor names before the declarations are
            // promoted to named classes. Private factories can share a file.
            entry.instances = new Map();
            for (const info of module.prototypes.instances.values()) {
                if (!info.exposed) entry.instances.set(info.name, info.node.name.text);
            }
            entry.source = records(module.file, entry.source);
            if (module.file.endsWith('/Zlib.js')) entry.source = zlibReceivers(entry.source);
            recovered.set(module.file, entry);
        }
        recoverGlobals(files, input, names, recovered);
        scriptState(names, recovered);
    }
    for (const [file, entry] of recovered) entry.source = branches(file, entry.source);
    return recovered;
}

export function inspect(recovered, previous) {
    const options = ts.parseJsonConfigFileContent(JSON.parse(read('tsconfig.json')), ts.sys, process.cwd());
    const host = ts.createCompilerHost(options.options, true);
    const sources = new Map();
    for (const [file, { source }] of recovered) {
        sources.set(canonical(file.slice(0, -3) + '.ts'), { file, source });
    }
    const { fileExists, readFile } = host;
    host.fileExists = (file) => sources.has(canonical(file)) || fileExists(file);
    host.readFile = (file) => sources.get(canonical(file))?.source ?? readFile(file);
    // Versions let TypeScript reuse unchanged files and invalidate their
    // consumers when a public signature changes between inference passes.
    const getSourceFile = host.getSourceFile;
    host.getSourceFile = (file, target, onError, fresh) => {
        const before = !fresh && previous?.getProgram().getSourceFile(file);
        if (before && before.text === host.readFile(file)) return before;
        const current = getSourceFile(file, target, onError, fresh);
        if (current) current.version = host.createHash(current.text);
        return current;
    };
    const builder = ts.createSemanticDiagnosticsBuilderProgram([...options.fileNames, ...sources.keys()], options.options, host, previous);
    previous = undefined;
    const program = builder.getProgram();
    const diagnostics = [
        ...program.getOptionsDiagnostics(),
        ...program.getGlobalDiagnostics(),
        ...builder.getSyntacticDiagnostics(),
        ...builder.getSemanticDiagnostics()
    ];
    const lookup = (file) => sources.get(canonical(file.fileName))?.file;
    return { program, diagnostics, lookup, builder };
}

export function verify(recovered) {
    let result = inspect(recovered);
    for (let pass = 0; pass < 12 && result.diagnostics.length; pass++) {
        if (!refine(recovered, result, pass)) break;
        result = inspect(recovered, result.builder);
    }
    if (!result.diagnostics.length) result = improve(recovered, result, inspect);
    const { diagnostics, lookup } = result;
    if (!diagnostics.length) {
        for (const file of result.program.getSourceFiles()) {
            if (file.isDeclarationFile) continue;
            if (/^\s*\/\/[\/\s]*@ts-(?:ignore|nocheck|expect-error)\b/m.test(file.text)) {
                throw new Error('Type checking disabled in ' + file.fileName);
            }
            if (!/\b(?:any|declare)\b/.test(file.text)) continue;
            walk(file, (node) => {
                if (node.kind === ts.SyntaxKind.AnyKeyword || node.kind === ts.SyntaxKind.DeclareKeyword) {
                    const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1;
                    throw new Error('Unexpected ' + node.getText() + ' in ' + file.fileName + ':' + line);
                }
            });
        }
        return;
    }
    const messages = diagnostics.slice(0, 15).map((d) => {
        const message = ts.flattenDiagnosticMessageText(d.messageText, '\n');
        if (!d.file) return message;
        const file = lookup(d.file) ?? d.file.fileName;
        const line = d.file.getLineAndCharacterOfPosition(d.start).line + 1;
        return file + ':' + line + ' TS' + d.code + ' ' + message;
    });
    throw new Error('Type recovery failed with ' + diagnostics.length + ' diagnostics.\n' + messages.join('\n'));
}

// Check the physical source tree too. A script omitted from order.json
// would otherwise be invisible to both the compiler and the bundler.
export function checkSources(scripts) {
    const files = new Set(scripts.flat().map(canonical));
    for (const entry of readdirSync('src', { recursive: true, withFileTypes: true })) {
        if (entry.isDirectory()) continue;
        const file = join(entry.parentPath, entry.name);
        if (!file.endsWith('.ts') || !files.delete(canonical(file))) throw new Error('Unexpected source file ' + file);
    }
    if (files.size) throw new Error('Missing source files ' + [...files].join(', '));
}
