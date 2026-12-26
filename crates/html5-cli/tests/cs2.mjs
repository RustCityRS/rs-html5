// Run the generated 858 decoder and interpreter with synthetic cache 1240 scripts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load } from './classic.mjs';

const {
    BaseVarType,
    ClientScript,
    ClientScriptHelpers,
    ClientScriptOpCode: ops,
    Packet,
    ScriptRunner,
    SoundSystem,
    VarDomainType
} = load('client', 'BaseVarType, ClientScript, ClientScriptHelpers, ClientScriptOpCode, Packet, ScriptRunner, SoundSystem, VarDomainType', 858);

test('858 cache command names, dispatch and operand flags survive remapping', () => {
    const rows = readFileSync('clients/rs3/858/mapping.tsv', 'utf8')
        .trimEnd()
        .split(/\r?\n/)
        .map((row) => row.split('\t'));
    const commands = rows.filter((row) => row[0] === 'cs2');
    assert.equal(commands.length, 1224);
    assert.equal(ops.byId.length, commands.length);
    assert.equal(ops.namesById.length, commands.length);
    assert.equal(ops.maxOpcode, commands.length - 1);
    assert.equal(ops.byId.filter((command) => command.largeOperand).length, 38);
    const unimplemented = [];
    for (const [, , , , original, , cache, mnemonic] of commands) {
        const id = Number(cache);
        const name = '_' + mnemonic;
        assert.equal(ops.namesById[id], name, mnemonic);
        assert.equal(ops.byId[id], ops[name], name);
        assert.equal(ops[name].opcode, id, name);
        assert.notEqual(ops.byId[Number(original)], ops[name], name);
        if (typeof ops[name].execute !== 'function') {
            unimplemented.push(mnemonic);
        }
    }
    // These registrations in the archived client have no handler.
    assert.deepEqual(unimplemented.sort(), [
        'cc_invalidate',
        'lastlogin',
        'os_islinux',
        'os_ismac',
        'os_iswindows',
        'os_physicalmemorysize'
    ]);
});

test('858 three-argument synth uses full volume even when a stale stack slot follows the delay', (t) => {
    const play = t.mock.method(SoundSystem, 'playSound', () => {});
    const state = { intStack: [99, 42, 2, 8, 17], intStackPointer: 4 };
    ops.byId[1091].execute(state);
    assert.equal(state.intStackPointer, 1);
    assert.equal(play.mock.callCount(), 1);
    const args = Array.from(play.mock.calls[0].arguments);
    assert.deepEqual(args.slice(1, 4), [42, 2, 255]);
    assert.equal(args[10], 8);
});

test('858 synth volume and rate commands dispatch to the corresponding Vorbis handlers', (t) => {
    const play = t.mock.method(SoundSystem, 'playSound', () => {});
    const volume = t.mock.method(ops._sound_vorbis_volume, 'execute');
    const rate = t.mock.method(ops._sound_vorbis_rate, 'execute');
    for (const [opcode, stack, delegate] of [
        [1111, [42, 2, 8, 120], volume],
        [1096, [42, 2, 8, 120, 256], rate]
    ]) {
        const state = { intStack: [99, ...stack], intStackPointer: stack.length + 1 };
        ops.byId[opcode].execute(state);
        assert.equal(delegate.mock.callCount(), 1);
        assert.equal(delegate.mock.calls[0].arguments[0], state);
        assert.equal(state.intStackPointer, 1);
        const args = Array.from(play.mock.calls.at(-1).arguments);
        assert.deepEqual(args.slice(1, 4), [42, 2, 120]);
        assert.equal(args[9], stack[4]);
        assert.equal(args[10], 8);
    }
    assert.equal(play.mock.callCount(), 2);
});

test('858 grouped Vorbis command reads delay relative to the integer stack pointer', (t) => {
    const sound = {};
    const create = t.mock.method(SoundSystem, 'createSound', () => sound);
    const group = t.mock.method(SoundSystem, '_knf', () => {});
    const state = { intStack: [99, 42, 2, 8, 120, 256, 7], intStackPointer: 7 };
    ops.byId[584].execute(state);
    assert.equal(state.intStackPointer, 1);
    assert.equal(create.mock.callCount(), 1);
    assert.equal(group.mock.callCount(), 1);
    assert.deepEqual(Array.from(group.mock.calls[0].arguments), [7, sound, 8]);
});

// Cache opcodes are deliberately literal so that using the obfuscated IDs cannot pass.
const u16 = (n) => [(n >>> 8) & 255, n & 255];
const i32 = (n) => [...u16(n >>> 16), ...u16(n)];
const wide = (id, value) => [...u16(id), ...i32(value)];
const byte = (id, value = 0) => [...u16(id), value];

function packet(instructions, counts = [1, 0, 0, 0, 0, 0], tables = [0]) {
    const bytes = Uint8Array.from([
        99,
        115,
        50,
        0, // "cs2"
        ...instructions.flat(),
        ...i32(instructions.length),
        ...counts.flatMap(u16),
        ...tables,
        ...u16(tables.length)
    ]);
    return new Packet(undefined, bytes.buffer);
}

test('858 decodes signed constants, tagged literals, variable references and the switch footer', () => {
    const variable = {};
    const varbit = {};
    const configProvider = {
        getVarType(domain, id) {
            assert.equal(domain, VarDomainType.PLAYER);
            assert.equal(id, 0x3456);
            return variable;
        },
        getVarBitType(id) {
            assert.equal(id, 0x9876);
            return varbit;
        }
    };
    const data = packet(
        [
            wide(726, -2147483648),
            [...u16(66), 0, ...i32(-123456)],
            [...u16(66), 1, ...i32(0x12345678), ...i32(0xabcdef01)],
            [...u16(66), 2, 65, 128, 0],
            [...u16(684), 0, ...u16(0x3456), 1],
            [...u16(378), ...u16(0x9876), 0],
            byte(475, 255),
            byte(255)
        ],
        [4, 5, 6, 1, 2, 3],
        [1, ...u16(1), ...i32(-17), ...i32(-476)]
    );
    const script = ClientScript({ scriptID: 17, data, configProvider });
    assert.equal(script.getScriptID(), 17);
    assert.equal(script._ww(), 'cs2');
    assert.deepEqual(
        Array.from(script.getInstructions(), (command) => ops.namesById[command.opcode]),
        [
            '_push_constant_int',
            '_push_constant_int',
            '_push_long_constant',
            '_push_constant_string',
            '_push_var',
            '_push_varbit',
            '_add',
            '_return'
        ]
    );
    assert.deepEqual(Array.from(script.getIntOperands()), [-2147483648, -123456, 0, 0, 1, 0, 255, 0]);
    const objects = script.getObjectOperands();
    assert.deepEqual({ ...objects[2] }, { high: 0x12345678, low: 0xabcdef01 });
    assert.equal(objects[3], 'A\u20ac');
    assert.equal(objects[4], variable);
    assert.equal(objects[5], varbit);
    assert.equal(script.getSwitchTables()[0][-17], -476);
    assert.deepEqual(
        [
            script.getIntLocalCount(),
            script.getStringLocalCount(),
            script.getLongLocalCount(),
            script.getIntParameterCount(),
            script.getStringParameterCount(),
            script.getLongParameterCount()
        ],
        [4, 5, 6, 1, 2, 3]
    );
});

test('858 leaves scripts pending on missing config and rejects invalid opcodes and tags', () => {
    const configProvider = { getVarType: () => null };
    const decode = (op) => ClientScript({ scriptID: 17, configProvider, data: packet([op]) });
    assert.equal(decode([...u16(684), 0, ...u16(7), 0]), null);
    assert.throws(() => decode(u16(65535)), /873 65535/);
    assert.throws(() => decode(byte(66, 255)), /875 /);
});

test('858 runs a loop, switch hit and miss, parameterised call and return through the script cache', () => {
    const main = (key) =>
        packet(
            [
                wide(726, 0),
                wide(388, 0), // local 0 = 0
                wide(522, 0),
                wide(726, 1),
                byte(475),
                wide(388, 0), // ++local 0
                wide(522, 0),
                wide(726, 3),
                wide(1214, -7), // back to index 2 while less than 3
                wide(522, 0),
                wide(876, 0), // switch table 0, case 3 jumps to index 13
                wide(726, -999),
                wide(637, 1), // default
                wide(522, 0),
                wide(136, 23), // call script 23 with local 0
                [...u16(877), 0, ...u16(0x1234), 0],
                byte(255) // write varp, return
            ],
            undefined,
            [1, ...u16(1), ...i32(key), ...i32(2)]
        );
    const child = () => packet([wide(522, 0), wide(726, 7), byte(578), byte(255)], [1, 0, 0, 1, 0, 0]);
    const writes = [];
    const requests = [];
    const init = {
        clientParameters: { LANG: { value: { id: 0 } } },
        interfaceManager: {
            _oqy() {
                return {};
            },
            _oqz() {}
        },
        getOptions() {
            return {};
        },
        _bxu: { _cbh() {}, _cbj() {} },
        debugTopBar: {
            _vxw() {
                return false;
            }
        },
        playerGroupManager: { _mns() {} },
        _cqf(error) {
            throw error;
        },
        clientScriptHelpers: ClientScriptHelpers,
        configProvider: {
            getVarType(domain, id) {
                return { id, getDomain: () => domain, getScriptVarType: () => ({ baseVarType: BaseVarType.INTEGER }) };
            }
        },
        getVarValueProvider() {
            return {
                setVarValue(type, value) {
                    writes.push([type.id, value]);
                }
            };
        },
        js5ResourceProvider: {
            getIndex() {
                return { getGroupNamesLookup: (key) => (key === ((42 << 10) | 1) ? 22 : 24) };
            },
            getFile(archive, id, file) {
                requests.push([id, file]);
                return id === 23 ? child() : main(id === 22 ? 3 : -1);
            }
        }
    };
    ClientScriptHelpers._bf(init);
    ScriptRunner._bf(init);
    ScriptRunner.runTriggerPathingEntity({ id: 1 }, 42, 0, undefined, 0);
    assert.equal(ScriptRunner._sd(), 33);
    ScriptRunner.runTriggerPathingEntity({ id: 1 }, 43, 0, undefined, 0);
    assert.equal(ScriptRunner._sd(), 34);
    ScriptRunner.runTriggerPathingEntity({ id: 1 }, 42, 0, undefined, 0);
    assert.deepEqual(writes, [
        [0x1234, 21],
        [0x1234, -6993],
        [0x1234, 21]
    ]);
    assert.deepEqual(requests, [
        [22, 0],
        [23, 0],
        [24, 0]
    ]);
});
