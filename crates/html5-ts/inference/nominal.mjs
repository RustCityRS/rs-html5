import { dirname, relative, resolve } from 'node:path';
import { ts, walk, applyEdits } from './compiler.mjs';
import { inferContracts } from './contracts.mjs';
import { parameterTables } from './parameter-tables.mjs';
import { lookupParameters } from './lookups.mjs';
import { arrayStores, assignmentInputs } from './assignments.mjs';
import { redundantAssertions } from './assertions.mjs';
import { deadStatements } from './dead-statements.mjs';
import { fallbackReturns } from './fallbacks.mjs';
import { publishedInputs } from './published-inputs.mjs';
import { establishedShapes } from './record-identities.mjs';
import { contextualInputs, declarationStart, recordTypes } from './record-types.mjs';
import { identities } from './identities.mjs';
import { resolveShapes } from './type-flow.mjs';
import { intersections } from './intersections.mjs';
import { constructorArguments } from './constructor-arguments.mjs';
import { resourceContracts, registryEntries, resourceGetters } from './resource-providers.mjs';
import { pairedFields } from './paired-fields.mjs';
import { cacheStorage, cacheResults } from './cache-results.mjs';
import { methodInputs, methodCasts, memberReceivers, classConstructors, memberQueries } from './method-casts.mjs';
import { constructorInputs, constructorCasts } from './constructor-casts.mjs';
import { forwardedInputs, forwardedResults } from './forwarded-results.mjs';
import { directCalls, directReceivers } from './direct-calls.mjs';
import { assignedValues } from './assigned-values.mjs';
import { protocolHandlers } from './protocol-handlers.mjs';

const normalize = (path) => resolve(path).replaceAll('\\', '/');
const options = {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    moduleDetection: ts.ModuleDetectionKind.Force,
    lib: ['lib.esnext.d.ts', 'lib.dom.d.ts'],
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    verbatimModuleSyntax: true,
    noImplicitOverride: true,
    noFallthroughCasesInSwitch: true
};

// Check one script and its imports. Files can still be in memory under
// their original .js paths on disk while we are assembling the project.
function compiler(sources) {
    const paths = new Map([...sources.keys()].map((path) => [normalize(path), path]));
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile, getSourceFile } = host;
    host.fileExists = (path) => paths.has(normalize(path)) || fileExists(path);
    host.readFile = (path) => sources.get(paths.get(normalize(path))) ?? readFile(path);
    let previous;
    host.getSourceFile = (name, target, onError, fresh) => {
        const prior = !fresh && previous?.getProgram().getSourceFile(name);
        if (prior && (prior.isDeclarationFile || prior.text === host.readFile(name))) return prior;
        const file = getSourceFile(name, target, onError, fresh);
        if (file) file.version = host.createHash(file.text);
        return file;
    };
    return () => {
        previous = ts.createSemanticDiagnosticsBuilderProgram([...paths.keys()], options, host, previous);
        const program = previous.getProgram();
        const diagnostics = [...previous.getSyntacticDiagnostics(), ...previous.getSemanticDiagnostics()];
        const files = [...paths.keys()].map((path) => program.getSourceFile(path));
        return { program, files, diagnostics };
    };
}

// A factory and its result can share one public name in the value and
// type namespaces. Only publish the interface actually returned by the
// exported function. Options passed to the factory remain independent.
function publishResults(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const { kind, name, type, file } of identities(checker, files).candidates) {
        if (kind !== 'factory' || type.symbol?.name !== name + 'Api') continue;
        const [decl, extra] = type.symbol.declarations;
        if (extra || !ts.isInterfaceDeclaration(decl) || decl.modifiers || decl.typeParameters || decl.parent !== file) continue;
        if (checker.resolveName(name, decl, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true)) continue;
        const edits = [[decl.getStart(), decl.getStart(), 'export ']];
        walk(file, (n) => {
            if (ts.isIdentifier(n) && n.text === type.symbol.name && checker.getSymbolAtLocation(n) === type.symbol) {
                edits.push([n.getStart(), n.end, name]);
            }
        });
        groups.push({ file, edits, name });
    }
    return groups;
}

function replacement(slot, checker) {
    const { node, candidate, refs } = slot;
    const { kind, name } = candidate;
    const file = node.getSourceFile();
    let dependency;
    if (candidate.file !== file) {
        const existing = checker.resolveName(name, node, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
        if (existing) {
            if (
                !(existing.flags & ts.SymbolFlags.Alias) ||
                !checker.getAliasedSymbol(existing).declarations?.some((d) => d.getSourceFile() === candidate.file)
            )
                return;
        } else {
            let path = relative(dirname(file.fileName), candidate.file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
            if (!path.startsWith('.')) path = './' + path;
            dependency = { path, name };
        }
    }
    let type = kind === 'instance' ? name : kind === 'factory' ? 'ReturnType<typeof ' + name + '>' : 'typeof ' + name;
    // A copy operation can require initialized arrays on its source even
    // when the public instance permits null before loading. Express that
    // precondition on the parameter, without asserting it at the call.
    if (
        candidate.file === file &&
        kind === 'instance' &&
        ts.isInterfaceDeclaration(node) &&
        refs.every((ref) => ts.isParameter(ref.parent))
    ) {
        const required = [];
        for (const member of node.members) {
            if (!member.type || !ts.isTypeLiteralNode(member.type) || member.questionToken) continue;
            const key = member.name.text;
            const property = checker.getTypeOfPropertyOfType(candidate.type, key);
            const defined = property?.getNonNullableType();
            if (!defined || property === defined || !checker.isArrayType(defined)) continue;
            if (!member.type.members.every((m) => m.name && defined.getProperty(m.name.text))) continue;
            required.push(key + ': ' + checker.typeToString(defined, node, ts.TypeFormatFlags.NoTruncation));
        }
        if (required.length) type += ' & { ' + required.join('; ') + ' }';
    }
    const edits = ts.isInterfaceDeclaration(node)
        ? [[declarationStart(node), node.end, ''], ...refs.map((n) => [n.getStart(), n.end, type])]
        : [[node.getStart(), node.end, type]];
    const instance =
        kind === 'instance' &&
        (candidate.type.symbol?.declarations?.some(ts.isClassDeclaration) ||
            candidate.type.getProperties().some((property) => property.declarations?.some(ts.isMethodSignature)));
    return { file, edits, dependency, instance, proven: slot.traced, name: (node.name?.text ?? 'record') + ' -> ' + type };
}

function propose(program, files, filter, contextual = false) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files);
    const changes = resolveShapes(checker, files, index, contextual);
    const result = [];
    const covered = new Map();
    for (const slot of changes.sort((a, b) => a.node.getStart() - b.node.getStart())) {
        if (filter && !filter(slot)) continue;
        const group = replacement(slot, checker);
        if (!group) continue;
        const { file } = group;
        let spans = covered.get(file);
        if (!spans) covered.set(file, (spans = []));
        if (group.edits.some(([start, end]) => spans.some(([l, r]) => l < end && start < r))) continue;
        spans.push(...group.edits);
        result.push(group);
    }
    return result;
}

// When the last use of an inferred shape becomes a concrete type, its
// private declaration should disappear as well. Keep merged declarations
// and anything mentioned elsewhere, including separate export lists.
function unusedInterfaces(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!ts.isExternalModule(file)) continue;
        const candidates = new Map();
        for (const node of file.statements) {
            if (!ts.isInterfaceDeclaration(node) || node.modifiers || node.heritageClauses || node.typeParameters) continue;
            if (checker.getSymbolAtLocation(node.name)?.declarations?.length === 1) candidates.set(node.name.text, node);
        }
        if (!candidates.size) continue;
        walk(file, (node) => {
            if (ts.isIdentifier(node) && candidates.get(node.text)?.name !== node) candidates.delete(node.text);
        });
        for (const node of candidates.values()) {
            groups.push({ file, name: 'unused local interface', edits: [[declarationStart(node), node.end, '']] });
        }
    }
    return groups;
}

function render(file, groups) {
    const imports = new Map();
    const edits = [];
    for (const group of groups) {
        const dep = group.dependency;
        if (dep) {
            if (!imports.has(dep.path)) imports.set(dep.path, new Set());
            imports.get(dep.path).add(dep.name);
        }
        for (const edit of group.edits) edits.push([...edit, group]);
    }
    if (imports.size) {
        const first = file.statements.find((s) => !ts.isPrologueDirective(s));
        const where = first?.pos ?? 0;
        const lines = [...imports]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([path, names]) => 'import type { ' + [...names].sort().join(', ') + " } from '" + path + "';\n");
        edits.push([where, where, lines.join('')]);
    }
    const source = applyEdits(file.text, edits);
    let offset = 0;
    const spans = [];
    for (const [start, end, text, group] of edits) {
        if (group) spans.push([start + offset, start + offset + Math.max(1, text.length), group]);
        offset += text.length - (end - start);
    }
    return { source, spans };
}

// A local declaration and its uses are one change. Reject it if any real
// caller, assignment, return or method body contradicts the proposed type.
function collisions(current, compiled, round) {
    const checker = current.program.getTypeChecker();
    const conflicts = new Set();
    function mark(n) {
        if (!n) return;
        const file = compiled.get(n.getSourceFile().fileName);
        if (!file) return;
        const end = ts.isFunctionLike(n) && n.body ? n.body.getStart() : n.end;
        for (const [left, right, group] of file.spans) if (left < end && right > n.pos) conflicts.add(group);
    }
    function refer(n) {
        if (ts.isIdentifier(n)) {
            for (const d of checker.getSymbolAtLocation(n)?.declarations ?? []) {
                if (ts.isVariableDeclaration(d)) {
                    mark(d.type);
                    if (d.initializer && ts.isFunctionLike(d.initializer)) mark(d.initializer);
                } else if (!ts.isClassDeclaration(d) && !ts.isInterfaceDeclaration(d)) mark(d);
            }
        }
        if (ts.isCallExpression(n) || ts.isNewExpression(n)) mark(checker.getResolvedSignature(n)?.declaration);
    }
    for (const diagnostic of current.diagnostics) {
        for (const d of [diagnostic, ...(diagnostic.relatedInformation ?? [])]) {
            if (!d.file || d.start == null) continue;
            const token = ts.getTokenAtPosition(d.file, d.start);
            const statement = ts.findAncestor(token, (n) => ts.isStatement(n) || ts.isPropertySignature(n) || ts.isParameter(n));
            if (!statement) continue;
            if (round >= 2) {
                const changes = compiled.get(d.file.fileName);
                const before = conflicts.size;
                if (round === 2 && changes)
                    for (const [, , group] of changes.spans) {
                        if (!group.instance) conflicts.add(group);
                    }
                if (round > 2 || before === conflicts.size) mark(d.file);
            }
            if (round >= 1) mark(ts.findAncestor(token, ts.isFunctionLike));
            if (round >= 4) {
                for (const s of d.file.statements)
                    if (ts.isImportDeclaration(s)) mark(checker.getSymbolAtLocation(s.moduleSpecifier)?.declarations?.[0]);
            }
            if (statement.end - statement.pos < 7000) {
                mark(statement);
                walk(statement, refer);
            } else refer(token);
        }
    }
    return conflicts;
}

function accept(sources, inspect, base, changes) {
    if (!changes.length) return base;
    const paths = new Map([...sources.keys()].map((path) => [normalize(path), path]));
    const selected = new Map();
    for (const group of changes) {
        const file = group.file;
        if (!selected.has(file)) selected.set(file, new Set());
        selected.get(file).add(group);
    }
    let current;
    for (let round = 0; round < 10; round++) {
        const compiled = new Map();
        for (const [file, groups] of selected) {
            const result = render(file, groups);
            compiled.set(file.fileName, result);
            sources.set(paths.get(file.fileName), result.source);
        }
        current = inspect();
        if (!current.diagnostics.length) return current;
        const rejected = collisions(current, compiled, round);
        // If both ends changed, first withdraw the speculative consumer.
        // A value traced to a real producer can then be checked on its own.
        if (!round && [...rejected].some((g) => !g.proven)) {
            for (const group of rejected) if (group.proven) rejected.delete(group);
        }
        for (const group of rejected) selected.get(group.file).delete(group);
    }
    for (const file of selected.keys()) sources.set(paths.get(file.fileName), file.text);
    return base;
}

export function recoverTypes(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error(
            'Type resolution failed in ' +
                base.diagnostics[0].file?.fileName +
                ' ' +
                ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n')
        );
    const contracts = [...inferContracts(base.program, base.files), ...publishResults(base.program, base.files)];
    base = accept(sources, inspect, base, contracts);
    const refinements = [
        ...parameterTables(base.program, base.files),
        ...intersections(base.program, base.files),
        ...constructorArguments(base.program, base.files)
    ];
    base = accept(sources, inspect, base, refinements);
    const substitutions = propose(base.program, base.files);
    base = accept(sources, inspect, base, substitutions);
    // Rebind after each stage. A lookup needs the decoded value type, a
    // setter needs its storage type and an assertion needs both endpoints.
    for (const refine of [
        parameterTables,
        lookupParameters,
        arrayStores,
        assignmentInputs,
        redundantAssertions,
        deadStatements,
        fallbackReturns,
        registryEntries,
        resourceContracts,
        resourceGetters,
        cacheStorage,
        // A typed provider exposes the list. Its populated caches then
        // identify concrete models and the callers that consume them.
        propose,
        cacheResults,
        methodInputs,
        // Preserve real overloads until their forwarded inputs are known.
        (program, files) => methodCasts(program, files, false),
        constructorInputs,
        constructorCasts,
        redundantAssertions,
        propose,
        forwardedResults,
        forwardedInputs,
        methodCasts,
        forwardedResults,
        redundantAssertions,
        pairedFields,
        memberReceivers,
        classConstructors,
        memberQueries,
        unusedInterfaces
    ]) {
        base = accept(sources, inspect, base, refine(base.program, base.files));
    }
}

// Give concrete producers a separate strict check. A diagnostic for an
// unrelated speculative match cannot remove a correct method owner here.
export function finishTypes(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error('Invalid source before record recovery: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n'));
    base = accept(sources, inspect, base, publishedInputs(base.program, base.files));
    base = accept(sources, inspect, base, constructorCasts(base.program, base.files));
    const changes = establishedShapes(base.program, base.files, propose);
    base = accept(sources, inspect, base, changes);
    base = accept(sources, inspect, base, contextualInputs(base.program, base.files));
    base = accept(sources, inspect, base, recordTypes(base.program, base.files));
    accept(sources, inspect, base, unusedInterfaces(base.program, base.files));
}

// The final class and factory signatures are available only after lifting.
// Validate each round against callers before using it to simplify assertions.
export function finishValues(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error(
            'Invalid source before instance recovery: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n')
        );
    for (const pass of [protocolHandlers, assignedValues]) base = accept(sources, inspect, base, pass(base.program, base.files));
    const checker = base.program.getTypeChecker();
    const changes = propose(
        base.program,
        base.files,
        (slot) => {
            const { candidate, sources, requirements, node } = slot;
            if (candidate.kind !== 'instance' || !ts.isTypeLiteralNode(node)) return false;
            if ((sources.size && !sources.has(candidate)) || (requirements.size && !requirements.has(candidate))) return false;
            if (sources.size > 1 || requirements.size > 1) return false;
            if (sources.size || requirements.size) return true;
            return (
                slot.candidates.length === 1 &&
                node.members.length >= 2 &&
                node.members.every((m) => m.type && ts.isFunctionTypeNode(m.type)) &&
                checker.isTypeAssignableTo(candidate.type, slot.type)
            );
        },
        true
    );
    base = accept(sources, inspect, base, changes);
    base = accept(sources, inspect, base, directReceivers(base.program, base.files));
    base = accept(sources, inspect, base, directCalls(base.program, base.files));
    base = accept(sources, inspect, base, methodCasts(base.program, base.files, false));
    accept(sources, inspect, base, redundantAssertions(base.program, base.files));
}
