// Run after decompiling the clients. Only serve the three deployment files. No cache,
// accounts or game server are required to observe the initial JS5 handshake.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { capabilityProbe } from './classic.mjs';

// Accept just the first short, masked binary frame sent by Chrome. Leave the
// connection open so the client waits for the cache while we inspect the page.
function firstPacket(server) {
    const packet = Promise.withResolvers();
    server.once('upgrade', (request, socket, head) => {
        if (request.url !== '/' || request.headers['sec-websocket-protocol'] !== 'jagex') {
            packet.reject(new Error('Unexpected JS5 path or WebSocket protocol'));
            socket.destroy();
            return;
        }
        const accept = createHash('sha1')
            .update(request.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
            .digest('base64');
        socket.write(
            [
                'HTTP/1.1 101 Switching Protocols',
                'Upgrade: websocket',
                'Connection: Upgrade',
                'Sec-WebSocket-Accept: ' + accept,
                'Sec-WebSocket-Protocol: jagex',
                '',
                ''
            ].join('\r\n')
        );
        let buffer = head;
        function read(chunk) {
            buffer = Buffer.concat([buffer, chunk]);
            if (buffer.length < 6) {
                return;
            }
            const size = buffer[1] & 127;
            if (buffer[0] !== 0x82 || !(buffer[1] & 128) || size >= 126) {
                packet.reject(new Error('Expected the client handshake in a short binary frame'));
                return;
            }
            if (buffer.length >= size + 6) {
                socket.off('data', read);
                packet.resolve(buffer.subarray(6, size + 6).map((byte, i) => byte ^ buffer[2 + (i % 4)]));
            }
        }
        socket.on('error', packet.reject);
        socket.on('data', read);
        read(Buffer.alloc(0));
    });
    return packet.promise;
}

async function checkLaunch(t, build, { revision, minor, browserParameters }, expectedWorkers) {
    const { chromium } = createRequire(new URL('package.json', build))('playwright-core');
    const path = '/html5/';
    const files = new Map();
    for (const [name, type] of [
        ['client.html', 'text/html'],
        ['client.js', 'text/javascript'],
        ['jav_config.ws', 'text/plain']
    ]) {
        files.set(path + name, { type, data: readFileSync(new URL('dist/' + name, build)) });
    }
    const requested = [];
    const server = createServer((req, res) => {
        requested.push(req.url);
        const file = files.get(req.url);
        if (file) {
            res.writeHead(200, { 'Content-Type': file.type }).end(file.data);
        } else {
            res.writeHead(404).end();
        }
    });
    const sockets = new Set();
    server.on('connection', (socket) => sockets.add(socket));
    t.after(() => {
        for (const socket of sockets) {
            socket.destroy();
        }
        server.close();
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const browser = await chromium.launch({
        channel: 'chrome',
        args: ['--mute-audio', '--enable-unsafe-swiftshader', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
    });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const origin = 'http://127.0.0.1:' + server.address().port;
    const errors = [];
    const workers = [];
    const assets = new Set(expectedWorkers);
    const started = Promise.withResolvers();
    page.on('worker', (worker) => {
        workers.push(worker.url());
        // Chrome may terminate the initial capability probe before evaluation.
        worker
            .evaluate(() => self.name)
            .then(
                (name) => {
                    assets.delete(name);
                    if (assets.size === 0) {
                        started.resolve();
                    }
                },
                () => {}
            );
    });
    page.on('pageerror', (error) => {
        errors.push(error.message);
        started.reject(error);
    });
    const handshake = firstPacket(server);
    const timeout = Promise.withResolvers();
    const timer = setTimeout(
        () =>
            timeout.reject(
                new Error('Timed out waiting for JS5 and workers. Missing workers ' + [...assets].join(', ') + '. ' + errors.join('\n'))
            ),
        15000
    );
    t.after(() => clearTimeout(timer));
    const [packet] = await Promise.race([
        Promise.all([handshake, started.promise, page.goto(origin + path + 'client.html')]),
        timeout.promise
    ]);
    assert.equal(packet[0], 15);
    assert.equal(packet[1], packet.length - 2);
    assert.equal(packet.readUInt32BE(2), revision);
    assert.equal(packet.readUInt32BE(6), minor);
    assert.equal(await page.evaluate((id) => window.clientParametersObfuscated[id], browserParameters.codebase), origin);
    // The game shell catches input errors and renders its own crash page. Let
    // normal frame processing poll the empty gamepad slots after JS5 starts.
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    assert.doesNotMatch(await page.locator('body').innerText(), /didn't quite go to plan/i);
    await page.waitForFunction(() => document.querySelector('#loadingImage img')?.naturalWidth > 0);
    assert.ok(await page.locator('#client').isVisible());
    assert.ok(requested.includes(path + 'jav_config.ws'));
    assert.deepEqual(
        requested.filter((url) => url.endsWith('.js')),
        [path + 'client.js']
    );
    assert.ok(workers.length >= 4 && workers.every((url) => url.startsWith('blob:')));
    assert.deepEqual(errors, []);
}

const archives = new URL('../../../clients/rs3/', import.meta.url);
let selected = 0;
for (const revision of readdirSync(archives)) {
    const build = new URL('../../../out/rs3/' + revision + '/', import.meta.url);
    if (existsSync(new URL('dist/client.js', build))) {
        selected++;
        test(revision + ' launches embedded workers and sends the JS5 version', { timeout: 30000 }, (t) => {
            const archive = new URL(revision + '/', archives);
            const manifest = JSON.parse(readFileSync(new URL('client.json', archive), 'utf8'));
            // Chrome can stop the capability probe before evaluation. All other
            // workers must stay alive to build assets and fetch JS5 data.
            const rows = readFileSync(new URL('mapping.tsv', archive), 'utf8').split(/\r?\n/).map((line) => line.split('\t'));
            const probe = capabilityProbe(rows, manifest);
            const workers = Object.keys(manifest.scripts).filter((name) => name !== 'bootstrap.js' && name !== probe);
            assert.equal(workers.length, 3);
            return checkLaunch(t, build, manifest, workers);
        });
    }
}
assert.ok(selected, 'Decompile a revision before running the browser tests');
