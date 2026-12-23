const { readFileSync } = require('node:fs');
const { stripTypeScriptTypes } = require('node:module');
const { join, posix } = require('node:path');
const { createContext, SourceTextModule, SyntheticModule } = require('node:vm');

// Each bundle has its own globals, prototypes and module singletons in the browser.
// Only the host facilities observed during module initialization are supplied.
async function loadClient(root, entry, { worker = false, overrides = {}, url = 'http://localhost/client' } = {}) {
    const messages = [];
    const intervals = new Map();
    const context = createContext({
        location: new URL(url),
        postMessage(message) {
            messages.push(structuredClone(message));
        },
        setInterval(callback, ms) {
            intervals.set(callback, ms);
            return callback;
        },
        clearInterval(callback) {
            intervals.delete(callback);
        }
    });
    context.self = context;
    if (!worker) {
        context.window = context;
        context.document = { getElementById: () => null };
        context.navigator = { userAgent: 'test' };
    }

    const modules = new Map();
    function load(id) {
        if (!modules.has(id) && Object.hasOwn(overrides, id)) {
            const exports = overrides[id];
            modules.set(
                id,
                new SyntheticModule(
                    Object.keys(exports),
                    function () {
                        for (const [key, value] of Object.entries(exports)) {
                            this.setExport(key, value);
                        }
                    },
                    { context, identifier: id }
                )
            );
        }
        if (!modules.has(id)) {
            const source = readFileSync(join(root, id), 'utf8');
            const js = stripTypeScriptTypes(source, { mode: 'transform' });
            modules.set(id, new SourceTextModule(js, { context, identifier: id }));
        }
        return modules.get(id);
    }

    function link(specifier, parent) {
        const id = posix.join(posix.dirname(parent.identifier), specifier);
        return load(id.replace(/(?:\.js|\.ts)?$/, '.ts'));
    }

    const main = load(entry);
    await main.link(link);
    if (worker) {
        await main.evaluate({ timeout: 5000 });
    } else {
        // Run all imports in bootstrap order, including side-effect registrations,
        // but stop before the browser entry point starts a live game session.
        for (const { specifier } of main.moduleRequests) {
            const dependency = link(specifier, main);
            if (dependency.status !== 'evaluated') {
                await dependency.evaluate({ timeout: 5000 });
            }
        }
    }
    const api = {};
    for (const mod of modules.values()) {
        if (mod.status === 'evaluated') {
            Object.assign(api, mod.namespace);
        }
    }
    return { api, context, messages, intervals };
}

module.exports = { loadClient };
