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
import { descriptorValues } from './descriptor-values.mjs';
import { valueFlow } from './value-flow.mjs';
import { storedInputs, constructorStores } from './stored-inputs.mjs';
import { storedRows } from './stored-rows.mjs';
import { rowConsumers } from './row-consumers.mjs';
import { constructorSources } from './constructor-sources.mjs';
import { constructorOwners, storedArrays } from './constructor-owners.mjs';
import { completedResults } from './completed-results.mjs';
import { providerTypes, guardedReads } from './provider-types.mjs';
import { callbackInputs } from './callback-inputs.mjs';
import { guardedLocals, forwardedStorage } from './guarded-locals.mjs';
import { arrayAlternatives, conditionalRecords, forwardedFactories } from './value-casts.mjs';
import { descriptorStorage } from './descriptor-storage.mjs';
import { numericViews } from './numeric-views.mjs';
import { omittedInputs, installedFlags } from './omitted-inputs.mjs';
import { pooledResults } from './pooled-results.mjs';
import { checkedCasts, checkedNonNull } from './checked-casts.mjs';
import { attachedFactories } from './attached-factories.mjs';
import { bufferConsumers } from './buffer-consumers.mjs';
import { runtimeModules } from './runtime-modules.mjs';
import { stagedClosures } from './staged-closures.mjs';
import { capturedProviders } from './captured-providers.mjs';
import { factoryInputOwners } from './factory-input-owners.mjs';
import { fallbackDestinations, destinationResults } from './fallback-destinations.mjs';
import { forwardedPayloads } from './forwarded-payloads.mjs';
import { serviceProjections } from './service-projections.mjs';
import { declaredInputs, arrayReaders, contextualArguments, literalMethodInputs } from './declared-inputs.mjs';
import { constructorMappings } from './mapping-comments.mjs';
import { plainTypes } from './union-order.mjs';
import { rowOwners } from './row-owners.mjs';
import { forwardedServices, inheritedInputs } from './forwarded-services.mjs';
import { actionRecords } from './action-records.mjs';
import { rowGetters } from './row-getters.mjs';
import { collectionTypes, collectionValues, collectionReads } from './collection-types.mjs';
import { exportedClasses, forwardingClasses, constructorPayloads } from './exported-classes.mjs';
import { sharedContracts, sharedSignatures } from './shared-signatures.mjs';
import { localReceivers } from './local-receivers.mjs';
import { closureClasses } from './closure-classes.mjs';
import { guardedFields } from './guarded-fields.mjs';
import { installedSignatures } from './installed-signatures.mjs';
import { plainStatements } from './plain-statements.mjs';
import { viewReaders, viewStorage } from './view-readers.mjs';
import { literalOverloads } from './literal-overloads.mjs';
import { lateProperties } from './late-properties.mjs';
import { trieResults } from './trie-results.mjs';
import { serviceResults } from './service-results.mjs';
import { nestedOwners } from './nested-owners.mjs';
import { lateResults } from './late-results.mjs';
import { derivedFactories } from './derived-factories.mjs';
import { vectorSources } from './vector-sources.mjs';
import { optionalViews, bufferInputs } from './optional-views.mjs';
import { pushedRecords } from './pushed-records.mjs';
import { scalarResults } from './scalar-results.mjs';
import { sparseStorage } from './sparse-storage.mjs';
import { lateRecords } from './late-records.mjs';
import { forwardedCallbacks } from './forwarded-callbacks.mjs';
import { delegatedFields, peerReaders } from './delegated-fields.mjs';
import { keyedObjects } from './keyed-objects.mjs';
import { sharedState } from './shared-state.mjs';
import { boundMethods, peerCallbacks } from './bound-methods.mjs';
import { serviceContracts, descriptorInputs, receiverInputs } from './service-contracts.mjs';
import { registryLookups } from './registry-lookups.mjs';
import { delegatedGetters } from './delegated-getters.mjs';
import { indexedResults } from './indexed-results.mjs';
import { lookupCallers, lookupStorage } from './lookup-callers.mjs';
import { constructorOverloads } from './constructor-overloads.mjs';
import { receiverMethods } from './receiver-methods.mjs';
import { lookupKeys, lookupResults } from './lookup-results.mjs';
import { recordAccess } from './record-access.mjs';
import { dispatchedInputs, discardedResults } from './dispatched-inputs.mjs';
import { propertyModifiers } from './property-modifiers.mjs';
import { capturedStorage, classState } from './class-state.mjs';
import { cacheCallbacks } from './cache-callbacks.mjs';
import { listenerTypes } from './listener-types.mjs';
import { initializedFields, memberWrites } from './member-writes.mjs';
import { constructorBlocks, constructorGuards } from './constructor-guards.mjs';
import { constructorDefaults, optionalFields } from './constructor-defaults.mjs';
import { staticExports } from './static-exports.mjs';
import { lateExports } from './late-exports.mjs';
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
import { compatibleOrigins, installedValues, memberOwners } from './member-owners.mjs';
import { sharedMembers } from './shared-members.mjs';
import { producerInputs } from './producer-inputs.mjs';
import { boundValues } from './bound-values.mjs';
import { vectorInputs } from './vector-inputs.mjs';
import { optionMembers, resultReferences } from './option-members.mjs';
import { mappedFields } from './mapped-fields.mjs';
import { guardedOptions } from './guarded-options.mjs';
import { resultOwners, observedValues, memberResults, installedMethods } from './observed-values.mjs';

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
export function compiler(sources) {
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
    if (candidate.arguments) type += '<' + candidate.arguments.join(', ') + '>';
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
        for (const dep of group.dependencies ?? [group.dependency]) {
            if (!dep) continue;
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
function collisions(current, compiled, round, trace, individualFields) {
    const checker = current.program.getTypeChecker();
    const conflicts = new Set();
    function mark(n) {
        if (!n) return;
        const file = compiled.get(n.getSourceFile().fileName);
        if (!file) return;
        const end = ts.isFunctionLike(n) && n.body ? n.body.getStart() : n.end;
        for (const [left, right, group] of file.spans) if (left < end && right > n.pos) conflicts.add(group);
    }
    const visited = new Set();
    function refer(n) {
        if (ts.isIdentifier(n)) {
            // When refining individual properties, the access names the
            // affected field. Visiting the receiver's entire annotation can
            // discard every unrelated sibling in the same options object.
            if (!round && individualFields && ts.isPropertyAccessExpression(n.parent) && n.parent.expression === n) return;
            for (const d of checker.getSymbolAtLocation(n)?.declarations ?? []) {
                if (ts.isVariableDeclaration(d)) {
                    mark(d.type);
                    if (d.initializer && ts.isFunctionLike(d.initializer)) mark(d.initializer);
                    else if (trace && round === 1 && d.initializer && !visited.has(d) && d.initializer.getWidth() < 1000) {
                        // A consumer may be several aliases away from the
                        // field whose refined type caused its diagnostic.
                        visited.add(d);
                        walk(d.initializer, refer);
                    }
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
            if (
                trace &&
                round === 1 &&
                ts.isIdentifier(token) &&
                ts.isCallExpression(token.parent) &&
                token.parent.arguments.includes(token)
            ) {
                const expected = checker.getContextualType(token);
                const actual = checker.getTypeAtLocation(token);
                for (const field of expected?.getProperties() ?? []) {
                    const from = checker.getTypeOfPropertyOfType(actual, field.name);
                    const to = checker.getTypeOfPropertyOfType(expected, field.name);
                    if (from && to && !checker.isTypeAssignableTo(from, to)) mark(actual.getProperty(field.name)?.valueDeclaration);
                }
            }
            // A consumer may store an entire object while only a single
            // nested method disagrees. Retain independent sibling fields.
            if (trace && individualFields && round === 1 && ts.isExpressionStatement(statement)) {
                const expr = statement.expression;
                if (ts.isBinaryExpression(expr) && expr.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
                    function mismatch(from, to, depth) {
                        if (depth > 3 || !from || !to || checker.isTypeAssignableTo(from, to)) return;
                        for (const key of to.getProperties()) {
                            const actual = checker.getTypeOfPropertyOfType(from, key.name);
                            const expected = checker.getTypeOfPropertyOfType(to, key.name);
                            if (!actual || !expected || checker.isTypeAssignableTo(actual, expected)) continue;
                            mark(from.getProperty(key.name)?.valueDeclaration);
                            mismatch(actual, expected, depth + 1);
                        }
                    }
                    mismatch(checker.getTypeAtLocation(expr.right), checker.getTypeAtLocation(expr.left), 0);
                }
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

function accept(sources, inspect, base, changes, trace = false) {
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
        const rejected = collisions(current, compiled, round, trace, changes[0].field);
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
    for (const pass of [protocolHandlers, assignedValues, installedValues, sharedMembers])
        base = accept(sources, inspect, base, pass(base.program, base.files), true);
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
            if (!compatibleOrigins(node, candidate)) return false;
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
    // Check signatures and their callers before changing stored values.
    // A conflicting property assignment must not invalidate a valid method.
    for (const signaturesOnly of [true, false])
        base = accept(sources, inspect, base, memberOwners(base.program, base.files, replacement, signaturesOnly), true);
    // Remove exact duplicates before stronger return types can affect other
    // calls in the same file.
    base = accept(sources, inspect, base, directReceivers(base.program, base.files, false));
    for (const pass of [
        producerInputs,
        installedMethods,
        resultOwners,
        memberResults,
        observedValues,
        boundValues,
        vectorInputs,
        mappedFields,
        optionMembers
    ])
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    base = accept(sources, inspect, base, directReceivers(base.program, base.files));
    base = accept(sources, inspect, base, directCalls(base.program, base.files, true));
    base = accept(sources, inspect, base, methodCasts(base.program, base.files, false));
    base = accept(sources, inspect, base, redundantAssertions(base.program, base.files));
    base = accept(sources, inspect, base, resultReferences(base.program, base.files, replacement), true);
    accept(sources, inspect, base, guardedOptions(base.program, base.files), true);
}

// Check input records before narrower locals. An incompatible use of a
// local should not erase the identity of the record used to initialize it.
export function finishFlow(sources, inspect = compiler(sources)) {
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error(
            'Invalid source before module conversion: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n')
        );
    const refine = (pass) => {
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    };
    refine(descriptorValues);
    refine((p, f, r) => valueFlow(p, f, r, true));
    refine(staticExports);
    refine(lateExports);
    refine((p, f) => directCalls(p, f, true));
    return base;
}

export function finishFields(sources, inspect, base, original) {
    const converted = new Set(base.files.filter((f, i) => f.text !== original.files[i].text).map((f) => f.fileName));
    const refine = (pass) => {
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    };
    refine(valueFlow);
    refine(storedInputs);
    refine((program, files) => classState(program, files, converted));
    refine(cacheCallbacks);
    refine(listenerTypes);
    refine(propertyModifiers);
    refine(initializedFields);
    refine(memberWrites);
    refine((p, f) => directReceivers(p, f));
    refine((p, f) => directCalls(p, f, true));
    refine(redundantAssertions);
    return base;
}

// Class lifting and late method installation expose constructors and
// receivers that did not exist during initial type recovery.
export function finishConstruction(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error(
            'Invalid source before constructor cleanup: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n')
        );
    const refine = (pass) => {
        base = accept(sources, inspect, base, pass(base.program, base.files), true);
    };
    refine((p, f) => listenerTypes(p, f, replacement, true));
    refine((p, f) => valueFlow(p, f, replacement, true, true));
    refine(lookupKeys);
    refine(lookupResults);
    refine(constructorGuards);
    refine(constructorDefaults);
    refine(constructorBlocks);
    refine(receiverMethods);
    refine(recordAccess);
    // A provider changes its public getter and every captured lookup in
    // the same class. Check each file independently so a conflicting
    // consumer cannot disqualify the other users of that provider.
    const paths = new Map([...sources.keys()].map((path) => [normalize(path), path]));
    const stores = constructorStores(base.program, base.files, replacement);
    for (const [file, changes] of Map.groupBy(stores, (change) => change.file)) {
        const path = paths.get(file.fileName);
        sources.set(path, render(file, changes).source);
        const next = inspect();
        if (next.diagnostics.length) sources.set(path, file.text);
        else base = next;
    }
    // A refined return can type the argument to the next call.
    for (let i = 0; i < 3; i++) {
        const before = base;
        refine((p, f) => directReceivers(p, f, true, true));
        if (base === before) break;
    }
    refine(discardedResults);
    refine((p, f) => dispatchedInputs(p, f, replacement));
    refine(constructorCasts);
    refine(redundantAssertions);
    finishRows(sources, inspect, base);
}

export function finishRows(sources, inspect = compiler(sources), base = inspect()) {
    base = accept(sources, inspect, base, storedRows(base.program, base.files, replacement), true);
    accept(sources, inspect, base, rowConsumers(base.program, base.files), true);
}

export function finishCasts(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error('Invalid source before cast cleanup: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n'));
    const refine = (pass) => {
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    };
    refine(plainStatements);
    refine(deadStatements);
    refine(arrayAlternatives);
    refine(conditionalRecords);
    refine(forwardedFactories);
    refine(descriptorStorage);
    refine(storedArrays);
    refine(providerTypes);
    refine(completedResults);
    refine(constructorSources);
    refine(constructorCasts);
    refine(constructorOwners);
    refine(constructorOverloads);
    refine(constructorCasts);
    refine(numericViews);
    refine(omittedInputs);
    refine(pooledResults);
    refine(viewReaders);
    refine(viewStorage);
    refine(literalOverloads);
    refine(lateProperties);
    refine(trieResults);
    refine(nestedOwners);
    refine(serviceResults);
    refine((p, f) => directReceivers(p, f, true, true));
    refine(localReceivers);
    refine(lateResults);
    refine(guardedFields);
    refine(installedSignatures);
    refine(redundantAssertions);
    refine((p, f) => directCalls(p, f, true));
    base = checkedCasts(sources, inspect, base);
    // Removing the last asserted call lets us convert a callable factory
    // and all its users together. Retain factories still used as callbacks.
    const previous = base;
    base = closureClasses(sources, inspect, base, true);
    if (base !== previous) {
        const converted = new Set(base.files.filter((f, i) => f.text !== previous.files[i].text).map((f) => f.fileName));
        refine((p, f) => classState(p, f, converted));
        refine(constructorGuards);
        refine(constructorBlocks);
        refine(propertyModifiers);
    }
}

// Rebind callers after the final class conversions. Methods installed on
// those classes now have concrete storage and contextual signatures.
export function finishCallers(sources) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error('Invalid source before caller cleanup: ' + ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n'));
    for (const pass of [
        forwardedStorage,
        guardedLocals,
        guardedReads,
        callbackInputs,
        forwardedInputs,
        redundantAssertions,
        (p, f) => directCalls(p, f, true)
    ]) {
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    }
}

// A batch is checked against one complete script. Reuse the compiler
// between steps so consumers see the newly recovered declarations.
function refinements(sources, stage) {
    const inspect = compiler(sources);
    let base = inspect();
    if (base.diagnostics.length)
        throw new Error(
            'Invalid source before ' +
                stage +
                ' cleanup in ' +
                base.diagnostics[0].file?.fileName +
                ': ' +
                ts.flattenDiagnosticMessageText(base.diagnostics[0].messageText, '\n')
        );
    function refine(pass) {
        base = accept(sources, inspect, base, pass(base.program, base.files, replacement), true);
    }
    function transform(pass) {
        base = pass(sources, inspect, base);
    }
    function clean() {
        refine((p, f) => directReceivers(p, f, true, true));
        refine(redundantAssertions);
        refine((p, f) => directCalls(p, f, true));
        transform(checkedCasts);
    }
    return { refine, transform, clean };
}

export function finishDispatch(sources) {
    const { refine, transform, clean } = refinements(sources, 'dispatch');
    transform(derivedFactories);
    refine(forwardedCallbacks);
    refine(scalarResults);
    refine(sparseStorage);
    refine(lateRecords);
    refine(vectorSources);
    refine(optionalViews);
    refine(bufferInputs);
    refine(pushedRecords);
    refine(peerReaders);
    refine((p, f, r) => {
        const returns = new Map();
        return [...delegatedFields(p, f, r, returns), ...keyedObjects(p, f, returns)];
    });
    clean();
}

export function finishServices(sources) {
    const { refine, transform, clean } = refinements(sources, 'service');
    refine(sharedState);
    refine(peerCallbacks);
    refine(boundMethods);
    refine(registryLookups);
    refine(descriptorInputs);
    refine((p, f, r) => {
        const inputs = receiverInputs(p, f, r);
        const services = serviceContracts(p, f, r).filter(
            (group) =>
                !inputs.some(
                    (other) => other.file === group.file && other.edits.some(([l, r]) => group.edits.some(([a, b]) => a < r && l < b))
                )
        );
        return [...services, ...inputs];
    });
    refine((p, f) => keyedObjects(p, f));
    refine(indexedResults);
    refine(delegatedGetters);
    transform(attachedFactories);
    refine(lookupStorage);
    transform(lookupCallers);
    clean();
}

export function finishSignatures(sources) {
    const { refine, transform, clean } = refinements(sources, 'signature');
    refine(exportedClasses);
    refine(sharedContracts);
    refine(sharedSignatures);
    refine(sharedContracts);
    refine(lateResults);
    clean();
    transform(checkedNonNull);
}

export function finishBindings(sources) {
    const { refine, transform, clean } = refinements(sources, 'binding');
    transform(runtimeModules);
    refine(installedFlags);
    refine(bufferConsumers);
    refine(constructorPayloads);
    refine(forwardingClasses);
    refine(capturedProviders);
    refine(factoryInputOwners);
    refine(fallbackDestinations);
    refine(destinationResults);
    refine(collectionTypes);
    refine(collectionValues);
    refine(collectionReads);
    refine(rowGetters);
    refine(forwardedServices);
    refine(serviceProjections);
    transform(checkedCasts);
    refine(inheritedInputs);
    refine(actionRecords);
    refine(forwardedPayloads);
    transform(stagedClosures);
    const storageFiles = new Set();
    refine((program, files) => {
        const groups = capturedStorage(program, files);
        for (const group of groups) storageFiles.add(group.file.fileName);
        return groups;
    });
    refine((p, f) => classState(p, f, storageFiles));
    refine(constructorGuards);
    refine(constructorBlocks);
    refine(propertyModifiers);
    clean();
    refine(plainTypes);
    transform(checkedNonNull);
}

// Now that callers use the real constructors, trace their input fields
// through setters and forwarding methods, including worker messages.
export function finishInputs(sources) {
    const { refine, transform } = refinements(sources, 'input');
    refine(declaredInputs);
    refine(optionalFields);
    refine(arrayReaders);
    refine(rowOwners);
    refine(contextualArguments);
    refine(literalMethodInputs);
    transform(checkedCasts);
    refine(constructorMappings);
}
