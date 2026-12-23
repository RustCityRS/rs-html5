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
require('./combined-location-audio.cjs');
require('./anim-frame.cjs');
require('./model-raw.cjs');
require('./priority-list.cjs');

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

test('858 water records decode all 30 opcodes and stop at the terminator', () => {
    const { WaterType, Packet } = client;
    const water = new WaterType(42);
    assert.equal(water.baseRgba, 1365822685);
    assert.equal(water.foamRgba, 0xffffff03);
    assert.equal(water.specularFactor, 800);
    assert.equal(water.normalMaterialId, -1);
    const bytes = Uint8Array.of(
        1,
        0,
        1,
        2,
        1,
        128,
        3,
        0,
        2,
        4,
        0,
        128,
        5,
        0,
        192,
        6,
        18,
        52,
        86,
        7,
        0,
        90,
        0,
        30,
        8,
        0,
        8,
        9,
        0,
        9,
        10,
        2,
        0,
        11,
        0,
        11,
        12,
        254,
        220,
        186,
        152,
        13,
        0,
        13,
        14,
        0,
        14,
        15,
        128,
        0,
        0,
        1,
        16,
        0,
        16,
        17,
        0,
        17,
        18,
        8,
        19,
        16,
        20,
        0,
        32,
        21,
        0,
        21,
        22,
        0,
        22,
        23,
        23,
        24,
        75,
        25,
        3,
        0,
        26,
        0,
        64,
        0,
        128,
        1,
        0,
        27,
        0,
        27,
        28,
        255,
        254,
        29,
        0,
        29,
        30,
        0,
        30,
        0,
        99
    );
    const packet = new Packet(undefined, bytes.buffer);
    water.decode(packet);
    assert.equal(packet.g1(), 99);
    assert.deepEqual(structuredClone(water), {
        id: 42,
        diffuseMaterialId: 1,
        normalMaterialId: 29,
        materialScale: 1.5,
        secondaryDiffuseMaterialId: 2,
        secondaryNormalMaterialId: 30,
        secondaryMaterialScale: 0.5,
        blendDuration: 21,
        blendMaskMaterialId: 22,
        blendMaskScale: 23,
        blendMaskSpeed: 0.75,
        foamMaterialId: 9,
        foamMaterialScale: 2,
        foamDepth: 14,
        foamRgba: 0x80000001,
        reflectionStrength: 0.75,
        secondaryNormalStrength: 0.25,
        normalStrength: 0.5,
        fresnelBias: 0.125,
        specularShininess: 3,
        sunColour: [0.25, 0.5, 1],
        specularFactor: 27,
        waterColour: 0x123456,
        colourEndDistance: 90,
        colourStartDistance: 30,
        baseRgba: 0xfedcba98,
        opacityDepth: 13,
        edgeFadeDistance: 11,
        waveAmplitude: 8,
        wavelength: 16,
        waveDepth: 17,
        heightOffset: -2
    });
    assert.throws(() => water.decode(new Packet(undefined, Uint8Array.of(1, 0, 1).buffer)), /1707/);
});

test('water patches wait for every material and preserve signed positions across the worker boundary', () => {
    const { WaterLoader, WaterType, Packet } = client;
    const loader = new WaterLoader({ squareX: 1, squareZ: 2 });
    const records = new Packet(57);
    records.p1(2);
    for (const id of [5, 7]) {
        records.p1(-1);
        records.p1(3);
        records.p1(2);
        records.p1(4);
        records.p2(-12);
        records.pFloatArray([0, 1, 0, 0]);
        records.p2(10);
        records.p1(-25);
        records.p1(50);
        records.p2(id);
    }
    const resources = {
        fileReady: () => true,
        getFile: () => new Packet(undefined, records.getData())
    };
    const calls = [];
    let ready = false;
    const configs = {
        getConfigType(group, id) {
            calls.push(id);
            return ready || id === 7 ? new WaterType(id) : null;
        }
    };
    assert.equal(loader.load(resources, configs), false);
    assert.equal(loader.getWaterPatches(), null);
    assert.deepEqual(calls, [5, 7]);
    ready = true;
    assert.equal(loader.load(resources, configs), true);
    const [first, second] = structuredClone(loader.getWaterPatches());
    assert.deepEqual(Array.from(first.origin), [-256, -12, 1792]);
    assert.deepEqual([first.width, first.length, first.gridSize, first.depth], [1024, 2048, 150, 10]);
    assert.deepEqual([first.flowX, first.flowZ], [-0.5, 1]);
    assert.deepEqual([first.material.id, second.material.id], [5, 7]);
    assert.equal(first.flowRotation.length, 9);
    loader.destroy();
    assert.equal(loader.isLoaded(), false);
    assert.equal(loader.load({ fileReady: () => false }, configs), false);
    assert.equal(loader.load({ fileReady: () => undefined }, configs), true);
    assert.equal(loader.getWaterPatches().length, 0);
});

test('varbits wait for the base variable and update only the selected bits', () => {
    const { VarBitTypeList, VarDomainType, Packet } = client;
    const bytes = Uint8Array.of(1, 0, 0, 23, 2, 4, 6, 0);
    let reads = 0;
    const resources = {
        getIndex: () => ({ getGroupFileArrayLength: () => 10 }),
        getFile() {
            reads++;
            return new Packet(undefined, bytes.buffer);
        }
    };
    const base = { getID: () => 23 };
    const list = new VarBitTypeList(resources, {
        getVarType(domain, id) {
            assert.equal(domain, VarDomainType.PLAYER);
            assert.equal(id, 23);
            return reads === 1 ? null : base;
        }
    });

    assert.equal(list.list(4), null);
    const variable = list.list(4);
    assert.equal(variable.getID(), 4);
    assert.equal(variable.getBaseVar(), base);
    assert.equal(variable.getVarbitValue(0xd3), 5);
    assert.equal(variable.setVarbitValue(0xd3, 2), 0xa3);
    assert.throws(() => variable.setVarbitValue(0, 8), /864/);
    assert.equal(list.list(4), variable);
    assert.equal(reads, 2);
});

test('script triggers waiting for data are retried once per tick in their original order', async () => {
    const { ScriptRunner, ClientTriggerType } = (await loadClient('src', 'boot.ts')).api;
    const calls = [];
    let pending = true;
    ScriptRunner.init({
        interfaceManager: { getInterfaceList: () => ({}) },
        clientScriptHelpers: {
            service() {},
            getByTrigger(trigger, id) {
                calls.push(id);
                return pending ? null : undefined;
            }
        }
    });
    ScriptRunner.runTrigger(ClientTriggerType.JCOINS_UPDATED, 1, -1);
    ScriptRunner.runMouseTrigger(ClientTriggerType.WORLDMAPELEMENTMOUSEOVER, 2, -1, 10, 20);
    ScriptRunner.mainLogic();
    assert.deepEqual(calls, [1, 2, 1, 2]);
    pending = false;
    ScriptRunner.mainLogic();
    ScriptRunner.mainLogic();
    assert.deepEqual(calls, [1, 2, 1, 2, 1, 2]);
});

test('858 item decoding preserves signed offsets, palette slots, cursors and repeated params', () => {
    const { ObjType, Packet } = client;
    const item = new ObjType(42, {}, [], [], 0);
    const bytes = Uint8Array.of(
        2,
        65,
        0,
        7,
        255,
        254,
        8,
        0,
        9,
        12,
        0,
        0,
        1,
        0,
        16,
        18,
        0,
        10,
        42,
        3,
        128,
        0,
        255,
        44,
        0,
        13,
        45,
        0,
        2,
        142,
        0,
        8,
        154,
        0,
        9,
        165,
        249,
        2,
        0,
        1,
        0,
        1,
        0,
        0,
        0,
        4,
        1,
        0,
        0,
        2,
        65,
        0,
        249,
        1,
        0,
        1,
        0,
        1,
        255,
        255,
        255,
        253,
        0
    );
    const packet = new Packet(undefined, bytes.buffer);
    item.decode(packet);
    assert.equal(packet.getPos(), bytes.length);
    assert.equal(item.getName(), 'A');
    assert.deepEqual([...item.offset2d], [-2, 9, 0]);
    assert.equal(item.cost, 256);
    assert.equal(item.members, true);
    assert.equal(item.multiStackSize, 10);
    assert.equal(item.getStackable(), 2);
    assert.deepEqual([...item.recolourPalette], [-128, 0, -1]);
    assert.deepEqual([...item.recolourIndices], [0, -1, 1, 2]);
    assert.deepEqual([...item.retextureIndices], [-1, 0]);
    assert.deepEqual([...item.groundCursors], [8, -1, -1, -1, -1, -1]);
    assert.deepEqual([...item.inventoryCursors], [-1, -1, -1, -1, 9]);
    assert.equal(item.getParam(65537, 0), -3);
    assert.equal(item.getStringParam(2, ''), 'A');
});

test('CS2 leaves unused operand arrays and switch tables null', () => {
    function decode(...instruction) {
        const bytes = Uint8Array.of(0, ...instruction, 0, 0, 0, 1, ...new Uint8Array(13), 0, 1);
        return client.ClientScript.decode({ scriptID: 2, data: new client.Packet(undefined, bytes.buffer), configProvider: {} });
    }
    const text = decode(0, 66, 2, 65, 0);
    assert.equal(text.getIntOperands(), null);
    assert.equal(text.getObjectOperands()[0], 'A');
    assert.equal(text.getSwitchTables(), null);
    const integer = decode(2, 214, 0, 0, 0, 5);
    assert.equal(integer.getObjectOperands(), null);
    assert.equal(integer.getIntOperands()[0], 5);
    assert.equal(integer.getSwitchTables(), null);
});

test('input bindings match buffered presses with exact modifiers and all currently held keys', async () => {
    const { api, context } = await loadClient('src', 'jagex7/game/runetek5/config/defaults/MiniMenuDefaults.ts');
    const { Keyboard, InputEventFactory } = api;
    function decode(...bytes) {
        const packet = new client.Packet(undefined, Uint8Array.of(...bytes).buffer);
        const binding = InputEventFactory.member3116(packet);
        assert.equal(packet.getPos(), bytes.length);
        return binding;
    }
    Keyboard.init(undefined, false, false);
    const { onkeydown, onkeypress, onkeyup } = context.document;
    const press = decode(1, 65, 5);
    const held = decode(2, 2, 16, 65);
    const mouse = decode(0, 2, 0, 1, 16);
    onkeydown({ keyCode: 16 });
    onkeydown({ keyCode: 17 });
    onkeydown({ keyCode: 65 });
    onkeypress({ charCode: 65 });
    const keys = [null, Keyboard.peekKeyPress()];
    assert.equal(press.eventOccurred(undefined, keys, 1), false);
    assert.equal(press.eventOccurred(undefined, keys, 2), true);
    assert.equal(decode(1, 65, 3).eventOccurred(undefined, keys, 2), false);
    assert.equal(held.eventOccurred(undefined, [], 0), true);
    assert.equal(mouse.eventOccurred({ button: 2 }, keys, 2), true);
    onkeyup({ keyCode: 16 });
    assert.equal(held.eventOccurred(undefined, keys, 2), false);
    assert.equal(mouse.eventOccurred({ button: 2 }, keys, 2), false);
    assert.equal(press.eventOccurred(undefined, keys, 2), true);
});

test('group updates replace join XP, membership and sparse variable values', () => {
    const { PlayerGroupMember, Packet } = client;
    const types = {
        getSkillDefaults: () => ({ skills: [{ getLevelFromFineXP: (xp) => xp / 10 }] }),
        getVarPlayerTypeList: () => ({ decodeValue: (packet) => ({ id: packet.g2(), value: packet.g4() }) })
    };
    function decode(flags, xp, id, value) {
        const bytes = Uint8Array.of(65, 0, flags, 1, 0, 0, 0, xp, 0, 1, 0, id, 0, 0, 0, value, 0, 5, 0, 0, 0);
        const packet = new Packet(undefined, bytes.buffer);
        const member = new PlayerGroupMember(packet, types);
        assert.equal(packet.getPos(), bytes.length);
        return member;
    }
    const member = decode(0, 10, 3, 97);
    assert.equal(member.getKnownVariables().getVariable('3'), 97);
    member.updateFrom(decode(1, 80, 4, 23));
    assert.equal(member.getStat(0).member2974(), 80);
    assert.equal(member.getStat(0).getLevel(), 8);
    assert.equal(member.isMember(), true);
    assert.equal(member.getKnownVariables().getVariable('3'), undefined);
    assert.equal(member.getKnownVariables().getVariable('4'), 23);
});

test('delayed model changes keep separate recolour and retexture slots on the same component', async () => {
    const { IfModel, ComponentType } = client;
    const model = new IfModel(undefined, 42, 7, 7, -1, ComponentType.MODEL);
    const { api } = await loadClient('src', 'jagex7/client/logic/DelayedStateChange.ts', { worker: true });
    const changes = api.DelayedStateChange;
    const id = model.getCombinedID();
    const interfaces = {
        getStaticComponent(componentId) {
            assert.equal(componentId, id);
            return model;
        }
    };
    changes.init({ interfaceManager: { getInterfaceList: () => interfaces } });
    changes.setComponentRecolour(true, id, 1, 101, 102);
    changes.setComponentRecolour(true, id, 3, 201, 202);
    changes.setComponentRecolour(true, id, 1, 301, 302);
    changes.setComponentRetexture(true, id, 1, 401, 402);
    changes.mainLogic();
    assert.deepEqual([model.recolourSource[1], model.recolourDestination[1]], [301, 302]);
    assert.deepEqual([model.recolourSource[3], model.recolourDestination[3]], [201, 202]);
    assert.deepEqual([model.retextureSource[1], model.retextureDestination[1]], [401, 402]);
});

test('cc_triggerop consumes an operation number and targets the active component', () => {
    const calls = [];
    const component = { getInterfaceID: () => 123, getStaticID: () => 4 };
    const state = { activeComponent: { getComponent: () => component }, intStack: [7], intStackPointer: 1 };
    client.ScriptRunner.init({ interfaceManager: { getInterfaceList: () => ({}), member7521: (...args) => calls.push(args) } });
    client.ClientScriptOpCode._cc_triggerop.execute(state);
    assert.equal(state.intStackPointer, 0);
    assert.deepEqual(calls, [[component, 123, 4, 7, '']]);
});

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
        const script = ClientScript.decode({ scriptID: 1, data: new Packet(undefined, bytes.buffer), configProvider: {} });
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
        for (const value of values) {
            packet.pSmart1or2(value);
        }
        assert.throws(() => packet.pSmart1or2(32768));
        packet.pFloat(-1.5);
        packet.pFloatArray([0.25, Math.PI, -0]);
        packet.pjstr('RuneTek', true);
        const encoded = CP1252.encodeString('€Œš™Ÿß?');
        for (const byte of encoded) {
            packet.p1(byte);
        }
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
    const state = new client.ClientScriptState(
        {},
        {
            getIntLocalCount: () => 0,
            getStringLocalCount: () => 0,
            getLongLocalCount: () => 0
        }
    );
    const packed = [-1];
    const edges = [0, 1, 7, 8, 64, 3200, 16382, 16383];
    for (let level = 0; level < 4; level++) {
        for (const x of edges) {
            for (const z of edges) {
                packed.push((level << 28) | (x << 14) | z);
            }
        }
    }
    for (const value of packed) {
        const grid = new CoordGrid(value);
        const cached = grid.toFine(false);
        for (const center of [false, true]) {
            const fine = grid.toFine(center);
            assert.equal(fine, cached);
            state.intStack.set([value, Number(center)]);
            state.intStackPointer = 2;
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
        for (const value of [-512, 256, 4096]) {
            packet.p4(value);
        }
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
        const inv = new InvType();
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
            if (type) {
                packet.p4(raw.length);
            }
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
    for (const id of [1, 2, 3]) {
        cache.put({ id }, 1, id);
    }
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
        child.setAABB(AABB.acquire({ minPoint: Float32Array.of(-1, -2, -3), maxPoint: Float32Array.of(1, 2, 3) }));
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
                for (const tick of intervals.keys()) {
                    tick();
                }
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
        if (!file.endsWith('.ts')) {
            continue;
        }
        const header = readFileSync('src/' + file, 'utf8').split('\n', 1)[0];
        const id = header.match(/\bmodule (\d+)\b/)?.[1];
        if (id === undefined) {
            continue;
        }
        assert.ok(!ids.has(id), 'Repeated module ID ' + id + ' in ' + file + ' and ' + ids.get(id));
        ids.set(id, file);
    }
    assert.equal(ids.size, 801);
});

test('858 login landscape covers large windows without gaps and returns to its original crop on resize', () => {
    const { ClientLayer, ClientSprite, ComponentType, InterfaceDefinition, fitLoginBackground } = client;
    const landscape = new ClientLayer(undefined, 744, 12, 18, -1, ComponentType.LAYER);
    landscape.setDataWidth(1920);
    landscape.setDataHeight(1080);
    const tiles = Array.from({ length: 25 }, (_, index) => {
        const tile = new ClientSprite(undefined, 744, 134 + index, 12, -1, ComponentType.SPRITE);
        tile.setDataX((index % 5) * 384);
        tile.setDataY(Math.floor(index / 5) * 216);
        tile.setDataWidth(384);
        tile.setDataHeight(216);
        return tile;
    });
    landscape.member7458(tiles);
    const login = new InterfaceDefinition({
        itf: 744,
        member8675: { 12: landscape },
        member8677: [],
        disableClientPredictionsRollback: false
    });

    for (const [width, height, expectedWidth, expectedHeight] of [
        [2560, 1440, 2560, 1440],
        [3440, 1440, 3440, 1935],
        [2001, 1237, 2199, 1237],
        [3840, 2160, 3840, 2160],
        [1200, 700, 1920, 1080]
    ]) {
        fitLoginBackground(login, width, height);
        assert.equal(landscape.getCurrentWidth(), expectedWidth);
        assert.equal(landscape.getCurrentHeight(), expectedHeight);
        assert.equal(landscape.getCurrentX(), Math.floor((width - expectedWidth) / 2));
        assert.equal(landscape.getCurrentY(), 0);
        for (const [index, tile] of tiles.entries()) {
            const col = index % 5;
            const row = Math.floor(index / 5);
            assert.equal(tile.getCurrentX(), col === 0 ? 0 : tiles[index - 1].getCurrentX() + tiles[index - 1].getCurrentWidth());
            assert.equal(tile.getCurrentY(), row === 0 ? 0 : tiles[index - 5].getCurrentY() + tiles[index - 5].getCurrentHeight());
            if (col === 4) {
                assert.equal(tile.getCurrentX() + tile.getCurrentWidth(), expectedWidth);
            }
            if (row === 4) {
                assert.equal(tile.getCurrentY() + tile.getCurrentHeight(), expectedHeight);
            }
        }
    }
});

test('858 login border survives the 2000px script cutoff and keeps both corners anchored', () => {
    const { ClientLayer, ClientSprite, ComponentType, InterfaceDefinition, fitLoginBackground, isWideLoginFooter } = client;
    const landscape = new ClientLayer(undefined, 744, 12, 18, -1, ComponentType.LAYER);
    landscape.setDataWidth(1920);
    landscape.setDataHeight(1080);
    landscape.member7458([]);
    const footer = new ClientLayer(undefined, 744, 173, -1, -1, ComponentType.LAYER);
    const strip = new ClientSprite(undefined, 744, 15, 173, -1, ComponentType.SPRITE);
    strip.setDataWidth(1574);
    const login = new InterfaceDefinition({
        itf: 744,
        member8675: { 12: landscape, 15: strip, 173: footer },
        member8677: [],
        disableClientPredictionsRollback: false
    });

    for (const width of [2000, 2001, 2560, 3840, 1920, 1200]) {
        footer.setCurrentWidth(width);
        fitLoginBackground(login, width, 1440);
        footer.setHidden(width > 2000);
        assert.equal(isWideLoginFooter(footer, 744), width > 2000);
        assert.equal(isWideLoginFooter(footer, 746), false);
        assert.equal(isWideLoginFooter(strip, 744), false);
        assert.equal(footer.isHidden(), width > 2000);
        const inset = width >= 1920 ? 173 : -187;
        assert.equal(strip.getCurrentX(), inset);
        assert.equal(strip.getCurrentX() + strip.getCurrentWidth(), width - inset);
    }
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

function createOverlays() {
    let cycle = 0;
    const types = new Map();
    const defaults = { maxHeadbarsSimultaneous: 2, maxHeadbarsQueued: 2, maxHitmarks: 2 };
    const bars = new client.HitmarksAndHeadbars({
        gameStateManager: { getGameCycle: () => cycle, getGraphicsDefaults: () => defaults },
        configProvider: { getConfigType: (_group, id) => types.get(id) ?? null }
    });
    return {
        bars,
        types,
        advance: (value) => {
            cycle = value;
        }
    };
}

test('headbar updates replace matching cycles, preserve future events and release expired queues', () => {
    const { bars, types, advance } = createOverlays();
    const type = new client.HeadbarType(3, {});
    types.set(3, type);
    const add = (startCycle, endHealth) => bars.addHeadbar({ id: 3, startCycle, startHealth: 255, endHealth, duration: 4 });
    add(1, 50);
    const first = bars.getHeadbars()[0].getFirst();
    assert.ok(first instanceof client.Headbar);
    add(1, 80);
    assert.equal(first.endHealth, 80);
    assert.equal(bars.getHeadbars()[0].getFirst(), first);
    const expires = 1 + 4 + type.stickTime;
    add(expires + 7, 120);
    advance(expires - 1);
    assert.equal(bars.getHeadbars()[0].getLength(), 2);
    advance(expires);
    assert.equal(bars.getHeadbars()[0].getFirst().endHealth, 120);
    advance(expires + 7 + 4 + type.stickTime);
    assert.equal(bars.getHeadbars().length, 0);
    assert.equal(bars.hasHeadbars(), false);
});

test('headbars order by display priority and evict only a lower-priority bar at capacity', () => {
    const { bars, types } = createOverlays();
    function add(id, display, priority) {
        types.set(id, { myID: id, showPriority: display, hidePriority: priority, stickTime: 10 });
        bars.addHeadbar({ id, startCycle: 0, startHealth: 255, endHealth: 10, duration: 1 });
    }
    const ids = () => Array.from(bars.getHeadbars(), (q) => q.getFirst().type.myID);
    add(1, 5, 9);
    add(2, 2, 4);
    assert.deepEqual(ids(), [2, 1]);
    add(3, 1, 10);
    assert.deepEqual(ids(), [2, 1]);
    add(4, 3, 5);
    assert.deepEqual(ids(), [2, 4]);
    bars.removeHeadbar(2);
    assert.deepEqual(ids(), [4]);
});

test('hitmarks cycle through slots, respect replacement rules and carry secondary damage', () => {
    const { bars, types } = createOverlays();
    types.set(1, { replaceMode: 1, duration: 30 });
    const add = (value, cycle) => bars.addHitmark(1, value, 2, 17, cycle, 1);
    add(5, 0);
    add(10, 1);
    add(4, 2);
    assert.equal(bars.hitmarks[0].value, 5);
    add(8, 3);
    assert.ok(bars.hitmarks[0] instanceof client.Hitmark);
    assert.equal(bars.hitmarks[0].secondaryValue, 17);
    assert.equal(bars.hitmarks[0].expiryCycle, 34);
    add(1, 32);
    assert.deepEqual(
        Array.from(bars.hitmarks, (mark) => mark.value),
        [8, 1]
    );
});

test('CS2 transmit hooks preserve argument and trigger order and support clearing', (t) => {
    let hooks;
    const requested = t.mock.method(client.ClientScriptHelpers, 'requestScript', () => {});
    const state = new client.ClientScriptState({}, { getIntLocalCount: () => 0, getLongLocalCount: () => 0, getStringLocalCount: () => 0 });
    state.activeComponent.setComponent({
        getHooks: () => hooks,
        setHooks: (value) => {
            hooks = value;
        }
    });
    const op = client.ClientScriptOpCode._cc_setonvartransmit;
    state.intStack.set([77, 23, 100, 150, 2]);
    state.intStackPointer = 5;
    state.objectStack[0] = 'message';
    state.objectStack[1] = 'isY';
    state.objectStackPointer = 2;
    op.execute(state);
    assert.equal(state.intStackPointer, 0);
    assert.equal(state.objectStackPointer, 0);
    assert.deepEqual(Array.from(requested.mock.calls[0].arguments), [77]);
    assert.deepEqual(
        Array.from(hooks.getOnVarTransmit().hookArguments, (arg) => arg.value),
        [23, 'message']
    );
    assert.deepEqual(Array.from(hooks.getOnVarTransmitList()), [100, 150]);
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    op.execute(state);
    assert.equal(hooks.getOnVarTransmit(), null);
    assert.equal(requested.mock.callCount(), 1);
});
