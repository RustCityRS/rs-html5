// Run from the repository root after building all clients. Exercise the raw
// and rebuilt worker for each service with the same small asset, offline.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = (path) => readFileSync(path, 'utf8');
const snapshots = [
    { messageType: 6, materialSnapshot: { materialCount: 0, materialArrayLength: 0, materials: [] }, textureFloatSupported: false },
    { messageType: 9, billboardSnapshot: { member1689: 0, billboardCount: 0, billboardTypes: [] } },
    {
        messageType: 13,
        particleSnapshot: { member2050: 0, emitterCount: 0, emitterTemplates: [], effectorCount: 0, effectorTemplates: [] }
    },
    {
        messageType: 14,
        textureAtlasSettings: { atlasConfigMode: 0, textureScale: 0.5, atlasCellSize: 8, atlasWidth: 256, atlasHeight: 128 }
    }
];

function worker(rev, service, raw) {
    const base = 'clients/rs3/' + rev + '/';
    const { scripts, workerSources } = JSON.parse(read(base + 'client.json'));
    const rows = read(base + 'mapping.tsv').split(/\r?\n/).map((line) => line.split('\t'));
    const workers = rows.filter(
        ([kind, owner, , , , , path]) => kind === 'class' && !owner.startsWith('bootstrap.') && path.endsWith('/' + service)
    );
    assert.equal(workers.length, 1, 'Expected exactly one worker for ' + service);
    const script = workers[0][1].split('.')[0];
    const file = script + '.js';
    assert.ok(Object.hasOwn(scripts, file), 'Missing worker ' + file);

    // Adapted workers use the target bootstrap's wire aliases. Archived
    // workers have their own aliases even when the file names match.
    const owner = workerSources?.[file] ? 'bootstrap' : script;
    const keys = new Map();
    const wireFields = new Set();
    for (const [kind, scope, field, , , , name] of rows) {
        if (scope === 'bootstrap' && kind === 'wire') {
            wireFields.add(name);
        }
        if (raw && scope === owner && (kind === 'wire' || kind === 'property')) {
            keys.set(name, field);
        }
    }
    const key = (label) => keys.get(label) ?? label;
    function wire(input) {
        if (Array.isArray(input)) {
            return input.map(wire);
        }
        if (!input || typeof input !== 'object' || Object.getPrototypeOf(input) !== Object.prototype) {
            return input;
        }
        return Object.fromEntries(Object.entries(input).map(([field, val]) => [key(field), wire(val)]));
    }

    const messages = [];
    const timers = new Map();
    const scope = {
        location: { href: 'http://localhost/html5/client/', protocol: 'http:' },
        navigator: { userAgent: '', platform: '' },
        console: {},
        performance: { now: () => 99 },
        setTimeout() {},
        setInterval(fn, delay) {
            timers.set(delay, fn);
            return delay;
        },
        clearInterval(delay) {
            timers.delete(delay);
        },
        postMessage(message, transfer = []) {
            // Preserve the posted state even if the worker immediately reuses its envelope.
            messages.push({ message: structuredClone(message, { transfer }), transfer: transfer.length });
        }
    };
    scope.self = scope;
    const context = createContext(scope);
    // Fix the random gamma offset for reproducible vertex colours.
    runInContext('Math.random = () => 0.5', context);
    const path = raw ? base + 'obf/' + file : 'out/rs3/' + rev + '/node_modules/.cache/html5/' + file;
    runInContext(read(path), context, { timeout: 7000, filename: path });
    return {
        send(input) {
            scope.onmessage({ data: wire(input) });
        },
        tick(delay) {
            timers.get(delay)();
        },
        messages,
        wireFields,
        key
    };
}

function water(rev, raw) {
    const { send, messages, key, wireFields } = worker(rev, 'BuildWaterWorker', raw);
    const patch = {
        patchOrigin: [0, 32, 0],
        rotation: [0, 0, 0, 1],
        width: 128,
        length: 128,
        gridSize: 128,
        flowX: 0,
        flowZ: 0,
        foamRgba: 0,
        baseRgba: 0,
        waveAmplitude: 1,
        heightOffset: 0,
        edgeFadeDistance: 0,
        opacityDepth: 0,
        diffuseMaterialId: -1,
        secondaryDiffuseMaterialId: -1,
        foamMaterialId: -1,
        blendMaskMaterialId: -1
    };
    assert.equal(wireFields.has('normalMaterialId'), wireFields.has('secondaryNormalMaterialId'));
    if (wireFields.has('normalMaterialId')) {
        patch.normalMaterialId = -1;
        patch.secondaryNormalMaterialId = -1;
    }
    const request = {
        requestedLod: 0,
        waterPatches: [patch],
        tilesPerSquare: 1,
        tileHeights: Array.from({ length: 4 }, () => [0, 0, 0, 0])
    };
    send([{ messageType: 2, threadIndex: 3 }, ...snapshots, { messageType: 107, workerId: 17, request }]);
    assert.equal(messages.length, 1);
    const demand = messages.shift();
    assert.equal(demand.transfer, 0);
    assert.equal(demand.message[key('messageType')], 7);
    assert.equal(demand.message[key('threadIndex')], 3);
    assert.equal(demand.message[key('workerId')], 17);
    assert.equal(demand.message[key('buildLevel')], 0);
    assert.deepEqual(demand.message[key('materialIDList')], [-1, patch.normalMaterialId, -1, patch.secondaryNormalMaterialId, -1, -1]);

    send([{ messageType: 7, workerId: 17, buildLevel: 0, textureAtlasesInfo: { empty: true } }]);
    assert.equal(messages.length, 1);
    const done = messages.shift();
    assert.equal(done.transfer, 2);
    assert.equal(done.message[key('messageType')], 5);
    assert.equal(done.message[key('threadIndex')], 3);
    assert.equal(done.message[key('workerId')], 17);
    const result = done.message[key('result')];
    assert.equal(result.length, 1);
    const patchData = result[0][key('patchData')];
    assert.ok(patchData[key('hasVisibleSurface')]);
    const vertices = new Int16Array(patchData[key('arrayBufferData')]);
    const indices = new Uint16Array(patchData[key('indexBufferData')]);
    assert.equal(vertices.length, 9 * 14);
    for (let i = 0; i < 9; i++) {
        assert.deepEqual([...vertices.subarray(i * 14, i * 14 + 4)], [Math.floor(i / 3), 0, i % 3, 32]);
    }
    // The worker reserves extra space beyond the eight triangles.
    assert.deepEqual([...indices.subarray(0, 24)], [0, 3, 1, 3, 4, 1, 1, 4, 2, 4, 5, 2, 3, 6, 4, 6, 7, 4, 4, 7, 5, 7, 8, 5]);
    return { vertices, indices };
}

function modelRequest() {
    // A version 15 mesh with three vertices and one untextured face.
    const model = Buffer.from([
        ...[1, 0, 15],
        ...[0, 1, 5], // vertex delta flags
        ...[1, 64, 65, 65], // face type and signed-smart index deltas
        ...[0x12, 0x34], // face colour
        ...[96, 32, 96], // x deltas (+32, -32), z delta (+32)
        ...[0, 3, 0, 1, 0, 0], // vertex, face, texture counts
        ...[0, 0, 0, 0, 0, 0], // no optional streams
        ...[0, 2, 0, 0, 0, 1, 0, 3, 0, 0, 0, 0, 0, 0] // stream lengths
    ]);
    const body = Buffer.concat([Buffer.from([0, 17, 0, 0, 0, 0, 0, 0, 0, 0, 127, 1, 0, 0, 0, model.length]), model]);
    const header = Buffer.alloc(9);
    header.writeUInt32BE(body.length + 5);
    header[4] = 100; // build model
    header.writeUInt32BE(body.length, 5);
    return Uint8Array.from(Buffer.concat([header, body])).buffer;
}

function model(rev, raw) {
    const { send, tick, messages } = worker(rev, 'BuildModelWorker', raw);
    for (const snap of snapshots) {
        send(snap);
    }
    send(modelRequest());
    tick(20);
    assert.equal(messages.length, 1);
    assert.equal(messages[0].transfer, 1);
    const reply = Buffer.from(messages[0].message);
    assert.equal(reply.readUInt32BE(0), 222);
    assert.equal(reply[4], 5);
    assert.equal(reply.readUInt32BE(5), 217);
    assert.equal(reply.readUInt16BE(9), 17); // worker id
    assert.equal(reply[11], 1); // geometry batch count
    assert.equal(reply.readUInt16BE(12), 1);
    assert.equal(reply.readUInt16BE(14), 3);

    // Big-endian framing surrounds the raw typed-array streams.
    assert.equal(reply.readUInt32BE(30), 144);
    const xyz = [0, 1, 2].map((i) => [0, 1, 2].map((j) => reply.readFloatLE(34 + 48 * i + 4 * j)));
    assert.deepEqual(xyz, [
        [0, 0, 0],
        [32, 0, 0],
        [0, 0, 32]
    ]);
    assert.equal(reply.readUInt32BE(178), 6);
    assert.deepEqual(
        [0, 1, 2].map((i) => reply.readUInt16LE(182 + 2 * i)),
        [0, 1, 2]
    );
    return reply.subarray(0, 226);
}

for (const rev of readdirSync('clients/rs3')) {
    test(rev + ' water worker builds a patch after a texture atlas round trip', () => {
        assert.deepEqual(water(rev, true), water(rev, false));
    });
    test(rev + ' model worker decodes a triangle and serializes a geometry batch', () => {
        assert.deepEqual(model(rev, true), model(rev, false));
    });
}
