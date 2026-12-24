// Inspect generated classic scripts after TypeScript erasure, before the network bootstrap.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createContext, runInContext } from 'node:vm';

export function capabilityProbe(rows, { revision, scripts }) {
    const probes = rows.filter(
        ([kind, owner, , , , , path]) => kind === 'class' && !owner.startsWith('bootstrap.') && path.endsWith('/CapabilityQueryType')
    );
    assert.equal(probes.length, 1, 'Expected exactly one capability probe in ' + revision);
    const probe = probes[0][1].split('.')[0] + '.js';
    assert.ok(Object.hasOwn(scripts, probe), 'Missing capability probe ' + probe);
    return probe;
}

export function registrationSource(source, file = 'client.js') {
    // Some original archives are a single line. Reconstructed modules start
    // on separate lines and may use a lexical binding instead of a global var.
    const markers = [...source.matchAll(/(?:^|(?<=;))[ \t]*(?:var|const|let)\s+Bootstrap\s*=/gm)];
    assert.equal(markers.length, 1, 'expected one bootstrap entry in ' + file);
    assert.ok(markers[0].index > 0, file);
    return source.slice(0, markers[0].index);
}

// Read bindings in the script's own scope. A top-level const or let is not
// a property of the VM global. Only explicitly mocked factories are made
// reassignable in this isolated copy, after all real initializers have run.
export function runFixture(source, context, names, overrides = {}, timeout = 10000) {
    const assignments = [];
    for (const key of Object.keys(overrides)) {
        assert.match(key, /^[A-Za-z_]\w*$/);
        const declaration = new RegExp('^(?:var|let|const)\\s+' + key + '(?=\\s*=)', 'gm');
        assert.equal([...source.matchAll(declaration)].length, 1, 'expected one factory for ' + key);
        source = source.replace(declaration, (match) => match.replace(/^const\b/, 'let'));
        assignments.push(key + ' = overrides.' + key + ';');
    }
    const scope = '\n;((overrides) => { ' + assignments.join(' ') + ' return { ' + names + ' }; })';
    const collect = runInContext(source + scope, context, { timeout });
    return collect(overrides);
}

// Native static methods are non-enumerable. Inspect descriptors so this
// also works with the older modules and never invokes a getter.
export function findMethod(owner, marker) {
    const members = Object.values(Object.getOwnPropertyDescriptors(owner));
    return members.find(({ value }) => typeof value === 'function' && value.toString().includes(marker))?.value;
}

export function load(name, exports, revision, project = 'out/rs3/' + revision) {
    const context = createContext({
        location: { href: 'http://localhost/html5/', protocol: 'http:' },
        navigator: { userAgent: '', platform: '' },
        setTimeout() {},
        setInterval() {},
        postMessage() {},
        performance: { now: () => 0 },
        document: { getElementById: () => null, createElement: () => ({ style: {}, getContext: () => null }) }
    });
    context.self = context;
    let source = readFileSync(join(project, 'node_modules/.cache/html5', name + '.js'), 'utf8');
    if (name === 'client') {
        context.window = context;
        source = registrationSource(source);
    }
    return runFixture(source, context, exports);
}
