const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { before, test } = require('node:test');
const { gzipSync } = require('node:zlib');
const { loadClient } = require('./load-client.cjs');
require('./js5-disk.cjs');
require('./js5-network.cjs');
require('./js5-signed.cjs');
require('./js5-lzma.cjs');
require('./runtime.cjs');
require('./audio-stream.cjs');

let client;
before(async () => {
    client = (await loadClient('src', 'boot.ts')).api;
});

// The expected results come from the 858 client with the documented renderer fixes.
// Keep the large registration tables and shader sources as compact fingerprints.
function fingerprint(value) {
    return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

function compare(name, expected, observe) {
    test(name, () => {
        assert.deepEqual(structuredClone(observe(client)), expected);
    });
}

compare(
    'all 1,224 CS2 opcodes, operand widths and handler registrations',
    '7a65eb633f84250786b47cd74af25f4483ff5529727fd93fdf5bccacae858ba0',
    ({ ClientScriptOpCode: ops }) => {
        const byId = ops.byId;
        const names = ops.namesById;
        assert.equal(byId.filter(Boolean).length, 1224);
        assert.equal(byId.filter((op) => op?.execute).length, 1218);
        return fingerprint(
            byId.map((op, id) => {
                assert.equal(op.opcode, id);
                assert.equal(ops[names[id]], op);
                return [names[id], op.largeOperand, typeof op.execute, typeof op.onDecode];
            })
        );
    }
);

compare(
    'script state local sizing, independent array stores and CS2 stack execution',
    [3, 4, 5, 0, 1, 0, 50, [5000, 5000, 5000, 5000, 5000]],
    ({ ClientScriptState, ClientScriptOpCode: ops }) => {
        const state = new ClientScriptState(
            {},
            {
                getIntLocalCount: () => 3,
                getStringLocalCount: () => 4,
                getLongLocalCount: () => 5
            }
        );
        assert.notEqual(state.activeComponent, state.dotActiveComponent);
        assert.equal(new Set(state.arrayData).size, 5);
        state.intStack.set([11, 13, 7]);
        state.intStackPointer = 3;
        ops._multiply.execute(state);
        ops._add.execute(state);
        state.objectStack[state.objectStackPointer++] = 'value=';
        ops._append_num.execute(state);
        assert.equal(state.objectStack[0], 'value=102');
        return [
            state.intLocals.length,
            state.stringLocals.length,
            state.longLocals.length,
            state.intStackPointer,
            state.objectStackPointer,
            state.longStackPointer,
            state.gosubFrames.length,
            state.arrayData.map((array) => array.length)
        ];
    }
);

compare(
    'CS2 binary decoding, typed constants and instruction dispatch',
    [
        't',
        [66, 726, 726, 475, 426, 251, 255],
        Int32Array.of(0, 5, -7, 0, 0, 0, 0),
        Object.assign(new Array(7), { 0: 'x=', 5: { high: 1, low: 2 } })
    ],
    ({ ClientScript, ClientScriptState, Packet }) => {
        // The typed constant command is rewritten by the client to a specialized
        // command for integer and long operands. IDs are revision 858 cache IDs.
        const bytes = Uint8Array.of(
            116,
            0, // script name "t"
            0,
            66,
            2,
            120,
            61,
            0, // string "x="
            2,
            214,
            0,
            0,
            0,
            5, // integer 5
            0,
            66,
            0,
            255,
            255,
            255,
            249, // typed integer -7
            1,
            219,
            0,
            1,
            170,
            0, // add, append_num
            0,
            66,
            1,
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            2, // typed long
            0,
            255,
            0, // return
            0,
            0,
            0,
            7,
            0,
            1,
            0,
            2,
            0,
            3, // instructions and local counts
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1 // parameters and empty switch table
        );
        const script = ClientScript({ scriptID: 1, data: new Packet(undefined, bytes.buffer), configProvider: {} });
        const state = new ClientScriptState({}, script);
        state.intOperands = script.getIntOperands();
        state.objectOperands = script.getObjectOperands();
        const commands = script.getInstructions();
        assert.equal(commands.length, 7);
        for (const command of commands) {
            state.commandPointer++;
            command.execute(state);
        }
        assert.equal(state.objectStack[0], 'x=-2');
        assert.deepEqual(structuredClone(state.longStack[0]), { high: 1, low: 2 });
        return [script.getName(), commands.map((command) => command.opcode), state.intOperands, state.objectOperands];
    }
);

compare(
    'revision 858 client, server and zone protocol tables',
    '0e9dc62a43c2d3d7e6df0515628cbf8d8257a1fc42e086603b593d9882c75c21',
    ({ ClientProt, ServerProt, ZoneProt }) => {
        const outgoing = ClientProt.byId;
        const incoming = ServerProt.byId;
        const names = ServerProt.namesById;
        const zones = ZoneProt.byId;
        const zoneNames = ZoneProt.namesById;
        assert.equal(outgoing.filter(Boolean).length, 122);
        assert.equal(incoming.filter(Boolean).length, 193);
        assert.equal(zones.filter(Boolean).length, 15);
        return fingerprint({
            outgoing: Object.entries(ClientProt)
                .filter(([, op]) => op.protID !== undefined)
                .map(([name, op]) => {
                    assert.equal(outgoing[op.protID], op);
                    return [name, op.protID, op.protSize];
                }),
            incoming: incoming.map((op, id) => {
                assert.equal(ServerProt[names[id]], op);
                return [names[id], op.protID, op.protSize, typeof op.handler];
            }),
            zones: zones.map((op, id) => {
                assert.equal(ZoneProt[zoneNames[id]], op);
                return [zoneNames[id], op.protID, op.protSize, typeof op.handler];
            })
        });
    }
);

compare(
    'packet byte order, alternate encodings, signed reads and cursor positions',
    [
        [Uint8Array.of(152), 152, -104],
        [Uint8Array.of(186, 152), 47768, -17768],
        [Uint8Array.of(220, 186, 152), 14465688, 14465688],
        [Uint8Array.of(254, 220, 186, 152), 4275878552, -19088744],
        [Uint8Array.of(254, 220, 186, 152, 118, 84, 50, 16), { high: 4275878552, low: 1985229328 }, undefined],
        [Uint8Array.of(24), 152, -104],
        [Uint8Array.of(152, 186), 47768, -17768],
        [Uint8Array.of(152, 186, 220), 14465688, 14465688],
        [Uint8Array.of(152, 186, 220, 254), -19088744, -19088744],
        [Uint8Array.of(152, 186, 220, 254, 16, 50, 84, 118), { high: -19088744, low: 1985229328 }, undefined],
        [Uint8Array.of(104), 152, -104],
        [Uint8Array.of(186, 24), 47768, -17768],
        [Uint8Array.of(220, 152, 186), 14465688, 14465688],
        [Uint8Array.of(186, 152, 254, 220), -19088744, -19088744],
        [Uint8Array.of(186, 152, 254, 220, 50, 16, 118, 84), { high: -19088744, low: 1985229328 }, undefined],
        [Uint8Array.of(232), 152, -104],
        [Uint8Array.of(24, 186), 47768, -17768],
        [Uint8Array.of(186, 220, 152), 14465688, 14465688],
        [Uint8Array.of(220, 254, 152, 186), -19088744, -19088744],
        [Uint8Array.of(220, 254, 152, 186, 84, 118, 16, 50), { high: -19088744, low: 1985229328 }, undefined]
    ],
    ({ Packet }) => {
        const matrix = [];
        for (const suffix of ['', '_alt1', '_alt2', '_alt3']) {
            for (const size of [1, 2, 3, 4, 8]) {
                const packet = new Packet(size);
                const number = size === 8 ? { high: 0xfedcba98, low: 0x76543210 } : 0xfedcba98;
                packet['p' + size + suffix](number);
                assert.equal(packet.getRemaining(), 0);
                packet.setPos(0);
                const value = packet['g' + size + suffix]();
                assert.equal(packet.getPos(), size);
                packet.setPos(0);
                const signed = size === 3 ? 'g3' + suffix + 's' : 'g' + size + 's' + suffix;
                matrix.push([packet.getArray(), value, packet[signed]?.()]);
            }
        }
        return matrix;
    }
);

compare(
    'smart values, floating-point arrays, CP1252 and bit reads across bytes',
    {
        bytes: Uint8Array.of(
            0,
            1,
            127,
            128,
            128,
            128,
            255,
            255,
            255,
            191,
            192,
            0,
            0,
            62,
            128,
            0,
            0,
            64,
            73,
            15,
            219,
            128,
            0,
            0,
            0,
            0,
            82,
            117,
            110,
            101,
            84,
            101,
            107,
            0,
            128,
            140,
            154,
            153,
            159,
            223,
            63,
            0,
            222,
            208,
            202,
            254,
            17,
            34
        ),
        floats: Float32Array.of(0.25, 3.1415927410125732, -0),
        string: '€Œš™Ÿß?',
        bits: [6, 1972, 425706020]
    },
    ({ Packet, CP1252 }) => {
        const packet = new Packet(128);
        const values = [0, 1, 127, 128, 255, 32767];
        for (const value of values) packet.pSmart1or2(value);
        assert.throws(() => packet.pSmart1or2(32768));
        packet.pFloat(-1.5);
        packet.pFloatArray([0.25, Math.PI, -0]);
        packet.pjstr('RuneTek', true);
        const encoded = CP1252.encodeString('€Œš™Ÿß?');
        for (const byte of encoded) packet.p1(byte);
        packet.p1(0);
        packet.p4(0xded0cafe);
        packet.p2(0x1122);
        const length = packet.getPos();
        packet.setPos(0);
        assert.deepEqual(
            values.map(() => packet.gSmart1or2()),
            values
        );
        assert.equal(packet.gFloat(), -1.5);
        const floats = new Float32Array(3);
        packet.gFloatArray(floats);
        assert.equal(packet.gjstr(true), 'RuneTek');
        const string = packet.gjstr();
        packet.enterBitMode();
        const bits = [3, 11, 31].map((width) => packet.gBit(width));
        assert.equal(packet.getRemainingBits(length), 3);
        packet.leaveBitMode();
        assert.equal(packet.getPos(), length);
        return { bytes: packet.getArray().slice(0, length), floats, string, bits };
    }
);

test('packed coordinates, tile centers, cached fine positions and CS2 conversions', () => {
    const { CoordGrid, ClientScriptOpCode: ops } = client;
    const packed = [-1];
    const edges = [0, 1, 7, 8, 64, 3200, 16382, 16383];
    for (let level = 0; level < 4; level++) {
        for (const x of edges) {
            for (const z of edges) packed.push((level << 28) | (x << 14) | z);
        }
    }
    for (const value of packed) {
        const grid = new CoordGrid(value);
        const cached = grid.toFine(false);
        for (const center of [false, true]) {
            const fine = grid.toFine(center);
            assert.equal(fine, cached);
            const state = { intStack: [value, Number(center)], intStackPointer: 2, objectStack: [], objectStackPointer: 0 };
            ops._coord_gridtofine.execute(state);
            assert.deepEqual([...state.objectStack[0].position], [...fine.position]);
            ops._coord_finetogrid.execute(state);
            assert.equal(state.intStackPointer, 1);
            assert.equal(state.objectStackPointer, 0);
            assert.equal(state.intStack[0], grid.pack());
            const position = value === -1 ? 0 : value;
            const offset = center ? 256 : 0;
            assert.equal(grid.pack(), value === -1 ? -1 << 28 : value);
            assert.equal(fine.level, value >> 28);
            assert.deepEqual([...fine.position], [((position >> 14) & 16383) * 512 + offset, 0, (position & 16383) * 512 + offset]);
        }
    }
});

compare(
    'fine coordinate copies, packet form, distance and coordinate reuse',
    ['(x: -1, z: 64, level: -1)', '(1,512,123,-1)', '(2,-1,0,-1,0)', 3, -512, 256, 4096, Float32Array.of(0, 0, 0)],
    ({ CoordFine, CoordGrid, BaseVarType, Packet }) => {
        const from = new CoordFine(2, -256, 100, 32768);
        const to = new CoordFine({ level: 2, x: -253, y: 123, z: 32772 });
        const copy = new CoordFine(from);
        assert.ok(copy.equals(from));
        assert.notEqual(copy.position, from.position);
        assert.equal(from.distanceTo(to), 5);
        const grid = new CoordGrid(from);
        grid.init({ bitPacked: -1 });
        copy.set(to);
        copy.init({ level: 1, x: 512, z: -1 });
        const packet = new Packet(13);
        packet.p1(3);
        for (const value of [-512, 256, 4096]) packet.p4(value);
        packet.setPos(0);
        const decoded = BaseVarType.COORDFINE.decode(packet);
        assert.equal(packet.getRemaining(), 0);
        return [grid.toString(), copy.toString(), from.toString(true), decoded.level, decoded.x, decoded.y, decoded.z, decoded.position];
    }
);

compare(
    'inventory stock, location dimensions, recolours, tag termination and truncated data',
    {
        stock: [
            [1, 3],
            [2, 4]
        ],
        size: 10,
        name: 'Tree',
        ops: ['A'],
        widths: [2, 3, 2, 3],
        recolours: [Uint32Array.of(10), Uint32Array.of(17)],
        resize: Int32Array.of(6, 128, 128),
        offset: Int32Array.of(0, 12, 0),
        ambient: 56
    },
    ({ InvType, LocType, Packet }) => {
        const data = (bytes) => new Packet(undefined, Uint8Array.from(bytes).buffer);
        const inv = InvType({ myID: 1, myList: {} });
        inv.decode(data([2, 0, 10, 4, 2, 0, 1, 0, 3, 0, 2, 0, 4, 0]));
        const stock = inv.getStockObjs().map((id, i) => [id, inv.getStockCounts(i)]);
        assert.equal(inv.getStockLength(), 2);
        assert.throws(() => inv.decode(data([2, 0, 10])), /885/);
        const loc = new LocType(1, { getAllowMembers: () => true }, []);
        const packet = data([
            2, 84, 114, 101, 101, 0, 14, 2, 15, 3, 17, 28, 16, 29, 248, 30, 65, 0, 39, 200, 40, 1, 0, 10, 0, 17, 45, 0, 10, 65, 0, 6, 71,
            255, 253, 0, 255
        ]);
        loc.decode(packet);
        assert.equal(packet.getRemaining(), 1);
        return {
            stock,
            size: inv.getSize(),
            name: loc.getName(),
            ops: loc.getOps(),
            widths: [0, 1, 2, 3].map((angle) => loc.getLocWidth(angle)),
            recolours: [loc.getRecolS(), loc.getRecolD()],
            resize: loc.getResize(),
            offset: loc.getOffset(),
            ambient: loc.getAmbient()
        };
    }
);

compare(
    'JS5 raw and gzip containers, including multi-block output',
    [
        [5, 25600, 25600],
        [9, 0, 25600]
    ],
    ({ Packet, Js5Compression }) => {
        const raw = Buffer.from('Revision 858 JS5 sample. '.repeat(1024));
        return [0, 2].map((type) => {
            const compressed = type ? gzipSync(raw) : raw;
            const packet = new Packet(compressed.length + (type ? 9 : 5));
            packet.p1(type);
            packet.p4(compressed.length);
            if (type) packet.p4(raw.length);
            packet.pArrayBuffer(compressed.buffer, compressed.byteOffset, compressed.length);
            const decoded = Js5Compression.decompress(packet);
            assert.ok(raw.equals(decoded.getArray()));
            return [packet.getPos(), decoded.getPos(), decoded.getSize()];
        });
    }
);

compare('Huffman codebook loading and bit-aligned text compression', Uint8Array.of(250, 127, 80), ({ Huffman, Packet }) => {
    const lengths = new Packet(undefined, Uint8Array.of(1, 2, 3, 3).buffer);
    Huffman.init({ indexReady: () => true, getIndex: () => ({ getGroupId: () => 1 }), getFile: () => lengths }, 1, 'huffman');
    assert.ok(Huffman.ready());
    const message = Uint8Array.of(3, 2, 1, 0, 3, 3, 1, 1, 1, 0);
    const bytes = new Uint8Array(16);
    const decoded = new Uint8Array(message.length);
    const written = Huffman.encode$2(message, 0, message.length, bytes, 1);
    assert.equal(Huffman.decode(bytes, 1, decoded, 0, decoded.length), written);
    assert.deepEqual(decoded, message);
    return bytes.slice(1, 1 + written);
});

compare('weighted LRU eviction, recency, expiry and reset', [1, 2, 3, -1, -3, 4, -4, -2], ({ LRUCache }) => {
    const events = [];
    const cache = new LRUCache({
        cacheSize: 3,
        cacheAddListener: (value) => events.push(value.id),
        cacheRemoveListener: (value) => events.push(-value.id)
    });
    for (const id of [1, 2, 3]) cache.put({ id }, 1, id);
    assert.equal(cache.find(2).id, 2);
    cache.put({ id: 4 }, 2, 4);
    assert.equal(cache.getRemaining(), 0);
    cache.clean(1);
    assert.equal(cache.find(2).id, 2);
    cache.clean(1);
    assert.equal(cache.getRemaining(), 2);
    cache.reset();
    assert.equal(cache.getRemaining(), cache.getCacheSize());
    return events;
});

compare(
    'terrain construction and inherited entity state',
    [6, -1, 8, 32, 16, Float32Array.of(100, 200, 300)],
    ({ Terrain, Entity, GraphNode }) => {
        const node = new GraphNode();
        const world = {};
        const terrain = new Terrain(node, null, world, 32, 16, []);
        assert.ok(terrain instanceof Entity);
        assert.equal(terrain.getNode(), node);
        assert.equal(terrain.getWorld(), world);
        node.setPositionXYZ(100, 200, 300);
        return [
            terrain.getEntityType(),
            terrain.getLevel(),
            terrain.getLOD(),
            terrain.squareX,
            terrain.squareZ,
            terrain.getWorldPosition()
        ];
    }
);

compare(
    'RT7 parent transforms, world bounds, visibility and invalidation',
    [
        [
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 11, 22, 33, 1],
            [10, 20, 30],
            [12, 24, 36]
        ],
        [
            [3.422854177870249e-8, 0, -0.9999999403953552, 0, 0, 1, 0, 0, 0.9999999403953552, 0, 3.422854177870249e-8, 0, 13, 22, 29, 1],
            [10, 20, 28],
            [16, 24, 30]
        ],
        [
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 2, 3, 1],
            [0, 0, 0],
            [2, 4, 6]
        ]
    ],
    ({ GraphNode, AABB }) => {
        const root = new GraphNode();
        const child = new GraphNode();
        root.addChild(child);
        root.setPositionXYZ(10, 20, 30);
        child.setPositionXYZ(1, 2, 3);
        child.setAABB(new AABB({ minPoint: Float32Array.of(-1, -2, -3), maxPoint: Float32Array.of(1, 2, 3) }));
        const snapshot = () => {
            const bounds = child.getWorldBoundingBox();
            return [[...child.getWorldTransform()], [...bounds.getMinPoint()], [...bounds.getMaxPoint()]];
        };
        const before = snapshot();
        root.setRotationAngle(Math.PI / 2);
        const after = snapshot();
        assert.notDeepEqual(before, after);
        root.visibilityTest(7, { intersectsBox: () => true }, 0);
        assert.equal(child.getVisibilityTestCycle(0), 7);
        child.removeFromParent();
        assert.equal(child.hasParent(), false);
        return [before, after, snapshot()];
    }
);

compare(
    'all 47 GLSL generators with shader features enabled and disabled',
    '35de93f6f74e4b43b85e3bed953a8b9cd3c45185793d5beb6172432a04b65cd0',
    (api) => {
        const generators = Object.values(api).filter((value) => typeof value?.getSource === 'function');
        assert.equal(generators.length, 47);
        return fingerprint(
            [false, true].map((enabled) => {
                const features = { isEnabled: () => enabled, isDisabled: () => !enabled };
                return generators.map((shader) => shader.getSource(features)).sort();
            })
        );
    }
);

for (const name of ['CapabilitiesWorker', 'AssetWorker', 'AssetWorker2', 'Js5Worker']) {
    test(name + ' initialization and message dispatch', async () => {
        const { context, messages, intervals } = await loadClient('src', 'workers/' + name + '.ts', { worker: true });
        assert.equal(typeof context.onmessage, 'function');
        const send = (data) => context.onmessage({ data });
        switch (name) {
            case 'CapabilitiesWorker':
                send(0);
                context.WebSocket = class {
                    get binaryType() {
                        return 'arraybuffer';
                    }
                };
                send(0);
                break;
            case 'AssetWorker':
                send([{ messageType: 2 }]);
                assert.throws(() => send([{ messageType: -1 }]), /1802/);
                break;
            case 'AssetWorker2':
                send(new ArrayBuffer(4));
                for (const tick of intervals.keys()) tick();
                break;
            case 'Js5Worker':
                assert.throws(() => send({ messageType: -1 }), /1062/);
                break;
        }
        assert.deepEqual(
            messages,
            name === 'CapabilitiesWorker'
                ? [
                      { messageType: 0, supported: false, data: undefined },
                      { messageType: 0, supported: true, data: undefined }
                  ]
                : []
        );
        assert.deepEqual([...intervals.values()], name === 'AssetWorker2' ? [20] : []);
    });
}

test('JS5 worker negotiates the stream and reassembles a fragmented multi-block master index', async () => {
    const { context, messages, intervals } = await loadClient('src', 'workers/Js5Worker.ts', { worker: true });
    const writes = [];
    let socket;
    context.WebSocket = class {
        constructor(url, protocol) {
            assert.equal(protocol, 'jagex');
            socket = this;
        }
        send(buffer) {
            writes.push([...new Uint8Array(buffer)]);
        }
        close() {
            assert.fail('Unexpected socket closure');
        }
    };
    const receive = (bytes) => socket.onmessage({ data: Uint8Array.from(bytes).buffer });
    const handshake = Uint8Array.of(15, 9, 0, 0, 3, 90, 0, 0, 0, 1, 0);
    context.onmessage({
        data: { messageType: 2, member2754: 'ws://localhost/', member2755: handshake.buffer, member2756: 25 }
    });
    const [tick] = intervals.keys();
    tick();
    socket.onopen();
    tick();
    assert.deepEqual(writes[0], [...handshake]);
    receive([0]);
    tick();
    receive(new Uint8Array(25 * 4));
    tick();
    context.onmessage({ data: { messageType: 10 } });
    tick();
    assert.deepEqual(writes[2], [1, 255, 0, 0, 0, 255]);

    // Each 512-byte block repeats the five-byte archive/group header. The
    // first block also carries a compression byte and a four-byte length.
    const header = [255, 0, 0, 0, 255];
    const payload = [0, 0, 0, 2, 0, ...Array.from({ length: 512 }, (_, i) => i & 255)];
    const stream = [...header, ...payload.slice(0, 507), ...header, ...payload.slice(507)];
    let offset = 0;
    for (const end of [3, 8, 284, 515, stream.length]) {
        receive(stream.slice(offset, end));
        tick();
        offset = end;
    }
    assert.deepEqual(writes, [[...handshake], [6, 0, 0, 3, 0, 0, 3, 0, 0, 3, 0, 0], [1, 255, 0, 0, 0, 255]]);
    assert.deepEqual(
        messages.filter((message) => message.messageType !== 3),
        [
            { messageType: 6, member2771: 0 },
            { messageType: 10, member2763: Uint8Array.from(payload).buffer }
        ]
    );
});

test('all 801 revision 858 modules have unique IDs in the TypeScript tree', () => {
    const { readdirSync, readFileSync } = require('node:fs');
    const ids = new Map();
    for (const file of readdirSync('src', { recursive: true })) {
        if (!file.endsWith('.ts')) continue;
        const header = readFileSync('src/' + file, 'utf8').split('\n', 1)[0];
        const id = header.match(/\bmodule (\d+)\b/)?.[1];
        if (id === undefined) continue;
        assert.ok(!ids.has(id), 'Repeated module ID ' + id + ' in ' + file + ' and ' + ids.get(id));
        ids.set(id, file);
    }
    assert.equal(ids.size, 801);
});

test('numeric and named launchers agree on all 52 parameters, including optional values', () => {
    const { ClientParameters: parameters, ClientParameterIDs: ids } = client;
    const values = {
        MODEWHERE: '4',
        MODE_GAME: '0',
        LANG: '0',
        WORLD_ID: '1',
        WORLD_PORT: '18858',
        HAVE_CHROME: 'true',
        UNDER_13: 'false',
        EMAIL: 'undefined',
        USERFLOW_MSB: '-12',
        CREATE_ADDITIONAL_INFO: 'x'.repeat(101),
        HTML5_CODEBASE: 'http://127.0.0.1:18858/html5/',
        JS5REMOTE_SESSION: 'session'
    };
    const numeric = Object.fromEntries(Object.entries(values).map(([key, value]) => [ids[key], value]));
    assert.equal(new Set(Object.values(ids)).size, 52);
    const snapshot = (source) =>
        Object.fromEntries(
            Object.values(source)
                .filter((field) => field.id !== undefined)
                .map((field) => [field.id, structuredClone(field.value)])
        );
    const expected = {
        ...Object.fromEntries(Array.from({ length: 52 }, (_, index) => [index + 1, undefined])),
        2: { id: 4, debugname: '' },
        3: { domain$0: 'runescape', title: 'RuneScape', id: 0 },
        9: 18858,
        17: -12,
        19: { code: 'en', debugname: 'en', member3672: { id: 0, debugname: '' }, id: 0, countryCode: 'GB' },
        20: true,
        22: 'session',
        39: 'http://127.0.0.1:18858/html5/',
        43: 1,
        51: false
    };
    parameters.readParameters(numeric);
    assert.deepEqual(snapshot(parameters), expected);
    parameters.readParameters(values, true);
    assert.deepEqual(snapshot(parameters), expected);
    assert.equal(parameters.CREATE_ADDITIONAL_INFO.value, undefined);
    assert.equal(parameters.MODEWHERE.value, client.ModeWhere.LOCAL);
    assert.equal(parameters.WORLD_PORT.value, 18858);
    assert.equal(parameters.UNDER_13.value, false);
});
