// Adapted from rs-lazarus revision 858 for the HTML5 client and its four classic workers.
import { mkdir } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { minify } from 'terser';
import { clientPropertyMangling } from './bundleProperties';
import { nth_identifier } from './identifier.js';

const { positionals, values } = parseArgs({
    args: Bun.argv.slice(2),
    allowPositionals: true,
    options: { development: { type: 'boolean' }, serve: { type: 'boolean' } }
});
const root = resolve(positionals[0] ?? '.');
const dist = join(root, 'dist');
const production = !(values.development || values.serve || positionals[1] === 'dev');
const workers = ['CapabilitiesWorker', 'AssetWorker', 'AssetWorker2', 'Js5Worker'];

async function compile(entries: string[], define?: Record<string, string>): Promise<Map<string, string>> {
    const result = await Bun.build({
        entrypoints: entries.map((name) => join(root, 'src', name + '.ts')),
        target: 'browser',
        format: 'iife',
        splitting: false,
        minify: production,
        sourcemap: production ? 'none' : 'inline',
        define
    });
    if (!result.success) {
        throw new AggregateError(result.logs, 'Client build failed');
    }
    const scripts = new Map<string, string>();
    for (const file of result.outputs) {
        if (file.kind !== 'entry-point') {
            continue;
        }
        const name = basename(file.path, '.js');
        let source = await file.text();
        if (production) {
            const compressed = await minify(source, {
                format: { ascii_only: true, comments: false },
                toplevel: true,
                compress: { ecma: 2020, pure_getters: 'strict' },
                mangle: { nth_identifier, properties: name === 'boot' ? clientPropertyMangling(root) : false }
            });
            if (!compressed.code) {
                throw new Error('Missing minified code for ' + name);
            }
            source = compressed.code;
        }
        scripts.set(name, source);
    }
    for (const entry of entries) {
        if (!scripts.has(basename(entry))) {
            throw new Error('Missing bundle for ' + entry);
        }
    }
    return scripts;
}

async function bundleClient(): Promise<void> {
    // A worker runs only when requested and has its own module registrations and globals.
    const scripts = await compile(workers.map((name) => 'workers/' + name));
    const images: Record<string, string> = {};
    const staticDir = join(root, 'static');
    for (const path of new Bun.Glob('**/*').scanSync({ cwd: staticDir, onlyFiles: true })) {
        const file = Bun.file(join(staticDir, path));
        if (!file.type.startsWith('image/')) {
            continue;
        }
        images[path.replaceAll('\\', '/')] = `data:${file.type};base64,${Buffer.from(await file.arrayBuffer()).toString('base64')}`;
    }
    if (!images['img/game/splash6.gif']) {
        throw new Error('Missing loading screen image');
    }
    const main = await compile(['boot'], {
        'import.meta.clientWorkers': JSON.stringify(Object.fromEntries(scripts)),
        'import.meta.clientImages': JSON.stringify(images)
    });
    const notice = await Bun.file(join(root, 'LICENSE.txt')).text();
    await mkdir(dist, { recursive: true });
    const size = await Bun.write(join(dist, 'client.js'), notice + '\n' + main.get('boot')!);
    for (const path of ['client.html', 'clientjsdebug.html']) {
        await Bun.write(join(dist, path), Bun.file(join(staticDir, path)));
    }
    console.log(`Built dist/client.js (${size.toLocaleString()} bytes, ${production ? 'minified' : 'development'})`);
}

await bundleClient();
if (values.serve) {
    const files = new Map<string, Bun.BunFile>();
    for (const file of new Bun.Glob('**/*').scanSync({ cwd: dist, onlyFiles: true })) {
        files.set('/' + file.replaceAll('\\', '/'), Bun.file(join(dist, file)));
    }
    const server = Bun.serve({
        hostname: '127.0.0.1',
        port: Number(process.env.PORT ?? 4000),
        async fetch(request) {
            const path = new URL(request.url).pathname;
            if (path === '/') {
                return Response.redirect(new URL('/client.html', request.url));
            }
            if (path === '/clientstats.html') {
                return new Response(null, { status: 204 });
            }
            if (path === '/client.html') {
                await bundleClient();
            }
            const file = files.get(path);
            if (!file) {
                return new Response('Not found', { status: 404 });
            }
            return new Response(file, { headers: { 'Cache-Control': 'no-store' } });
        }
    });
    console.log(`Local preview at ${server.url}client.html`);
}
