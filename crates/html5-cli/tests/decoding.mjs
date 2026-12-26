// Exercise the generated modules with real protocol bytes and no game server.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { load, registrationSource, runFixture } from './classic.mjs';

const client = load(
    'client',
    'Packet, WordPack, SkyBoxType, SkillDefaults, QuestType, PlayerSkillXPTable, PlayerGroupMember, PlayerStat, ' +
        'VarBitTypeEncodingKey, VarBitTypeList, VarDomainType, ConfigTypeList, Js5Archive, ObjType, ObjTypeList, ObjTypeCustomisation',
    858
);
const packet = (...bytes) => new client.Packet(undefined, Uint8Array.from(bytes).buffer);

test('858 config factories decode only present packets and cache by the original ID', () => {
    const archive = client.Js5Archive.JS5_CONFIG_STRUCT;
    assert.equal(typeof client.Js5Archive.getByID(0).getMinDiskSize, 'function');
    assert.equal(client.Js5Archive.getByID(99999), undefined);
    for (const fileBits of [undefined, 5]) {
        const calls = [];
        const list = client.ConfigTypeList({
            modeGame: {},
            _qk: 0,
            _dsf: archive,
            configGroup: { groupId: 26, fileBits, priority: 1 },
            js5ResourceProvider: {
                getIndex: () => ({ getHighestGroupId: () => 2, getGroupFileArrayLength: () => 8 }),
                getFile(source, group, file) {
                    assert.equal(source, archive);
                    calls.push([group, file]);
                    if (calls.length === 1) return null;
                    if (calls.length === 2) return packet(42);
                    return undefined;
                }
            },
            configTypeConstructor({ myID, myList }) {
                return {
                    myID,
                    myList,
                    decode(data) {
                        this.value = data.g1();
                    }
                };
            }
        });
        assert.equal(list.list(65), null);
        const record = list.list(65);
        assert.equal(record.value, 42);
        assert.equal(record.myID, 65);
        assert.equal(record.myList, list);
        assert.equal(list.list(65), record);
        assert.equal(list.list(66).value, undefined);
        assert.deepEqual(
            calls,
            fileBits === undefined
                ? [
                      [26, 65],
                      [26, 65],
                      [26, 66]
                  ]
                : [
                      [2, 1],
                      [2, 1],
                      [2, 2]
                  ]
        );
    }
});

test('858 object lists cache decoded items and customisations keep separate equipment', () => {
    const data = packet(0);
    const list = new client.ObjTypeList({
        modeGame: {},
        _qk: { id: 0 },
        _lvq: true,
        configProvider: {},
        js5ResourceProvider: {
            getIndex: () => ({ getHighestGroupId: () => 0, getGroupFileArrayLength: () => 8 }),
            getFile: () => data
        }
    });
    const item = list.list(1);
    assert.ok(item instanceof client.ObjType);
    assert.equal(data.getRemaining(), 0);
    assert.equal(list.list(1), item);
    const one = new client.ObjTypeCustomisation({ _vnd: item, packet: packet(0) });
    const two = new client.ObjTypeCustomisation({ _vnd: item, packet: packet(0) });
    assert.equal(one.equals(two), true);
    assert.notEqual(one.getManWear(), two.getManWear());
    assert.notEqual(one.getWomanWear(), two.getWomanWear());
});

test('858 skybox constructors keep decoded state separate and enforce config requirements', () => {
    const one = new client.SkyBoxType({ myID: 0, myList: {} });
    const two = new client.SkyBoxType({ myID: 1, myList: {} });
    assert.equal(one.decode, client.SkyBoxType.prototype.decode);
    const data = packet(1, 0, 12, 2, 2, 0, 8, 0, 15, 6, 0, 42, 0);
    one.decode(data);
    assert.equal(data.getRemaining(), 0);
    assert.equal(one._iib(), 42);
    assert.equal(two._iib(), undefined);
    assert.throws(() => new client.SkyBoxType({ myID: 2 }), { message: '1147 ' });
});

test('858 quest opcode 10 reads unsigned IDs and consumes the entire record', () => {
    const quest = new client.QuestType(4, {});
    const data = packet(10, 2, 0, 0, 0, 42, 255, 255, 255, 254, 0);
    quest.decode(data);
    assert.deepEqual(Array.from(quest._bhx), [42, 0xfffffffe]);
    assert.equal(data.getRemaining(), 0);
});

test('858 WordPack encodes directly into a packet and consumes exactly the encoded bytes', () => {
    // A complete fixed-length codebook makes each encoded byte independently verifiable.
    const lengths = new Uint8Array(256).fill(8);
    client.WordPack._bf(
        {
            indexReady: () => true,
            getIndex: () => ({ getGroupId: () => 0 }),
            getFile: () => new client.Packet(undefined, lengths.buffer)
        },
        {},
        'huffman'
    );
    for (const repeat of [0, 128]) {
        const body = 'Caf\u00e9 \u20ac' + 'x'.repeat(repeat);
        const bytes = new Uint8Array(180).fill(255);
        const buffer = new client.Packet(undefined, bytes.buffer);
        buffer.setPos(5);
        const written = client.WordPack.encode$1(buffer, body);
        const prefix = body.length < 128 ? [body.length] : [128, body.length];
        assert.equal(written, prefix.length + body.length);
        assert.equal(buffer.getPos(), 5 + written);
        assert.deepEqual(
            [...bytes.slice(4, 6 + written)],
            [255, ...prefix, 67, 97, 102, 233, 32, 128, ...new Array(repeat).fill(120), 255]
        );
        buffer.setPos(5);
        assert.equal(client.WordPack._xyy(buffer), body);
        assert.equal(buffer.getPos(), 5 + written);
    }
});

const skillPacket = () => packet(2, 1, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 8, 255, 1, 2, 0, 0, 99, 0, 1, 1, 0, 99, 5, 0, 1, 0);

test('858 skill defaults select either the shared XP table or a decoded table', () => {
    const data = skillPacket();
    const defaults = new client.SkillDefaults({ data });
    assert.equal(defaults.getSkillCount(), 2);
    assert.equal(defaults.getSkill(0).getFineXPFromLevel(2), 830);
    assert.equal(defaults.getSkill(1).getFineXPFromLevel(2), 20);
    assert.equal(defaults.getSkill(0).membersOnly(), false);
    assert.equal(defaults.getSkill(1).membersOnly(), true);
    assert.equal(data.getRemaining(), 0);
});

test('858 group updates copy decoded stats, membership and sparse variables into the existing member', () => {
    const defaults = new client.SkillDefaults({ data: skillPacket() });
    const source = { getSkillDefaults: () => defaults };
    function decode(name, flags, firstXP, secondXP) {
        const data = packet(name, 0, flags, 2, 0, 0, firstXP >>> 8, firstXP, 0, 0, 0, secondXP, 0, 0, 255, 255, 5, 1, 3);
        const member = new client.PlayerGroupMember(data, source);
        assert.equal(data.getRemaining(), 0);
        return member;
    }
    const current = decode(65, 2, 0, 0);
    const update = decode(66, 1, 830, 80);
    const stats = [current._qjs(0), current._qjs(1)];
    assert.ok(stats.every((stat) => stat instanceof client.PlayerStat));
    const variables = current._qkb();
    variables._mpt(7, 5);
    update._qkb()._mpt(14, 42);
    update._qkb()._mpt(101, 'ready');
    assert.equal(current._qju(), false);
    assert.equal(update._qju(), true);

    current._qkh(update);

    assert.equal(current.getDisplayName(), 'A');
    assert.equal(current._qju(), true);
    assert.equal(current._qjz(), true);
    assert.deepEqual(
        stats.map((stat) => stat.getXP()),
        [830, 80]
    );
    assert.deepEqual(
        stats.map((stat) => stat.getCurrentLevel()),
        [2, 3]
    );
    assert.deepEqual({ ...variables._mpq() }, { 14: 42, 101: 'ready' });
    update._qkb().clear();
    assert.equal(current._qkb()._mpr(14), 42);
});

test('858 fine XP conversions cross a level at the exact threshold', () => {
    const xp = new client.PlayerSkillXPTable();
    assert.equal(xp.getFineXPFromLevel(1), 830);
    assert.equal(xp.getLevelFromFineXP(829), 0);
    assert.equal(xp.getLevelFromFineXP(830), 1);
    const custom = new client.PlayerSkillXPTable({ xpTable: [2, 8] });
    assert.equal(custom.getFineXPFromLevel(2), 80);
    assert.equal(custom.getLevelFromFineXP(79), 1);
    assert.equal(custom.getLevelFromFineXP(80), 2);
});

test('858 varbits wait for their base variable and change only the selected bits', () => {
    const key = client.VarBitTypeEncodingKey;
    assert.equal(key.getByID(1), key.BASEVAR);
    assert.equal(key.getByID(2), key.BITS);
    assert.equal(key.getByID(3), null);
    let reads = 0;
    const base = { getID: () => 23 };
    const list = new client.VarBitTypeList({
        modeGame: {},
        _qk: {},
        js5ResourceProvider: {
            getIndex: () => ({ getGroupFileArrayLength: () => 10 }),
            getFile() {
                reads++;
                return packet(1, 0, 0, 23, 2, 4, 6, 0);
            }
        },
        configProvider: {
            getVarType(domain, id) {
                assert.equal(domain, client.VarDomainType.PLAYER);
                assert.equal(id, 23);
                return reads === 1 ? null : base;
            }
        }
    });
    assert.equal(list.list(4), null);
    const variable = list.list(4);
    assert.equal(variable.getBaseVar(), base);
    assert.equal(variable.getVarbitValue(0xd3), 5);
    assert.equal(variable.setVarbitValue(0xd3, 2), 0xa3);
    assert.throws(() => variable.setVarbitValue(0, 8), /864/);
    assert.equal(list.list(4), variable);
    assert.equal(reads, 2);
});

// Most revisions still have an obfuscated name for decodeNext. Observe its
// arguments without replacing the decoder or the packet's byte reader.
function truncated(item, data, getPos) {
    const calls = [];
    const receiver = new Proxy(item, {
        get(target, key) {
            const value = target[key];
            if (key === 'decode' || typeof value !== 'function') return value;
            return (packet, opcode, previous) => {
                if (calls.length === 2) throw new Error('unexpected extra opcode');
                calls.push([opcode, previous]);
                return value.call(target, packet, opcode, previous);
            };
        }
    });
    try {
        // Also bound a broken decoder that keeps reading past EOF without dispatching.
        runInContext('item.decode(data)', createContext({ item: receiver, data }), { timeout: 1000 });
    } catch (error) {
        return { name: error.name, message: error.message, position: data[getPos](), calls };
    }
    assert.fail('decoded a record without a terminator');
}

function parameterRecords(types, createStruct) {
    // The object carries the revision's own ID and list keys for the two
    // factories that accept an options object instead of positional arguments.
    const item = new types.ObjType(1, {}, [], [], 0);
    return {
        ObjType: item,
        LocType: new types.LocType(1, {}, []),
        NPCType: new types.NPCType(1, {}, []),
        SeqType: new types.SeqType(1, {}),
        QuestType: new types.QuestType(1, {}),
        MapElementType: new types.MapElementType(item),
        StructType: createStruct(item)
    };
}

for (const revision of readdirSync('clients/rs3')) {
    const bindings = ['Packet', 'ObjType', 'SeqType', 'LocType', 'NPCType', 'QuestType', 'MapElementType', 'Component'];
    // The struct decoder is still unnamed in the 822 mapping.
    const struct = revision === '822' ? 'Class707' : 'StructType';
    const client = load(
        'client',
        [...bindings, 'StructType: ' + struct, 'SeqGroupType', 'AnimBase', 'AnimFrame', 'QuickChatCatType'].join(', '),
        revision
    );
    const packet = (...bytes) => new client.Packet(undefined, Uint8Array.from(bytes).buffer);
    const root = 'clients/rs3/' + revision;
    const rows = readFileSync(root + '/mapping.tsv', 'utf8')
        .split(/\r?\n/)
        .map((line) => line.split('\t'));
    const module = (name) =>
        rows.find(([kind, owner, , , , , path]) => kind === 'class' && owner.startsWith('bootstrap.') && path.endsWith('/' + name));
    const objType = module('ObjType');
    const fields = new Map(
        rows.filter(([kind, owner]) => owner === 'bootstrap' && (kind === 'wire' || kind === 'property')).map((r) => [r[2], r[6]])
    );
    const context = createContext({ location: { href: 'http://localhost/' }, document: { getElementById: () => null } });
    context.self = context.window = context;
    const source = registrationSource(readFileSync(root + '/obf/bootstrap.js', 'utf8'));
    const symbol = (row) => row[1].slice('bootstrap.'.length);
    const originals = bindings.map((name) => name + ': ' + symbol(module(name)));
    originals.push('StructType: ' + symbol(module(struct)));
    const archive = runFixture(source, context, originals.join(', '));

    test(revision + ' ObjType validates before writing each field once in archive order', () => {
        // The fifth argument was added later and is never part of the guard.
        const valid = [0, {}, ['Take', null], ['Use'], 7];
        for (let i = 0; i < 4; i++) {
            const args = valid.with(i, undefined);
            assert.throws(
                () => archive.ObjType(...args),
                (error) => {
                    assert.equal(error.name, 'Error');
                    assert.throws(() => new client.ObjType(...args), { name: error.name, message: error.message });
                    return true;
                }
            );
        }

        const emitted = readFileSync('out/rs3/' + revision + '/src/' + objType[6] + '.ts', 'utf8');
        const body = emitted.match(/\n    constructor\([^;]*?\)\s*\{([\s\S]*?)\n    \}/)[1];
        const names = JSON.parse(readFileSync('out/rs3/' + revision + '/tools/names.json', 'utf8'))['client.js'];
        const writes = Array.from(body.matchAll(/\bthis\.([\w$]+)\s*=(?!=)/g), ([, key]) => names[key] ?? key);
        for (const args of [valid, [19, {}, null, null]]) {
            const expected = archive.ObjType(...args);
            const actual = new client.ObjType(...args);
            const keys = Object.keys(expected).map((key) => fields.get(key) ?? key);
            assert.deepEqual(Object.keys(actual), keys);
            for (const [key, value] of Object.entries(expected)) {
                const field = actual[fields.get(key) ?? key];
                if (ArrayBuffer.isView(value)) {
                    assert.equal(field.constructor.name, value.constructor.name);
                    assert.deepEqual(Array.from(field), Array.from(value));
                } else {
                    // The op arrays and list must retain the caller's references.
                    assert.equal(field, value, key);
                }
            }
            assert.deepEqual(writes, keys);
        }
        assert.match(body, /^\s*if \([^{}]+\) \{\s*throw new Error\(/);
    });

    test(revision + ' exhausted byte reads and truncated object records preserve the archive error and cursor', () => {
        const keys = new Map(Array.from(fields, ([key, name]) => [name, key]));
        const pos = keys.get('getPos');
        const empty = archive.Packet(undefined, new ArrayBuffer(0));
        const data = packet();
        assert.equal(empty[keys.get('g1')](), undefined);
        assert.equal(empty[pos](), 1);
        assert.equal(data.g1(), undefined);
        assert.equal(data.getPos(), 1);

        // Stackable and members have no operands. Deliberately omit the terminating zero.
        for (const bytes of [[], [11, 16]]) {
            const original = archive.Packet(undefined, Uint8Array.from(bytes).buffer);
            const expected = truncated(archive.ObjType(1, {}, [], [], 0), original, pos);
            assert.equal(expected.name, 'Error');
            assert.match(expected.message, bytes.length ? /^\d+ 16$/ : /^\d+ -1$/);
            assert.equal(expected.position, bytes.length + 1);
            assert.deepEqual(
                expected.calls,
                bytes.length
                    ? [
                          [11, -1],
                          [16, 11]
                      ]
                    : []
            );
            assert.deepEqual(truncated(new client.ObjType(1, {}, [], [], 0), packet(...bytes), 'getPos'), expected);
        }
    });

    test(revision + ' opcode 249 preserves zero, empty strings and missing defaults through every parameter reader', () => {
        const before = parameterRecords(archive, (item) => archive.StructType(item));
        const after = parameterRecords(client, (item) => new client.StructType(item));
        // Key 7 holds an empty string and key 8 holds the signed integer zero.
        const bytes = [249, 2, 1, 0, 0, 7, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0];
        for (const [name, original] of Object.entries(before)) {
            const emitted = after[name];
            // The same lookup body is registered under getParam and, for
            // five record types, a second name that varies between scripts.
            const readers = [];
            for (const key in original) {
                if (typeof original[key] === 'function' && original[key].toString() === original.getParam.toString()) readers.push(key);
            }
            assert.equal(readers.length, ['QuestType', 'MapElementType'].includes(name) ? 1 : 2, name);
            function check(id, fallback, expected) {
                for (const key of readers) {
                    const alias = fields.get(key) ?? key;
                    assert.equal(original[key](id, fallback), expected, name + '.' + key);
                    assert.equal(emitted[alias](id, fallback), expected, name + '.' + alias);
                }
                // Components have a different wire format but read the same
                // params table. Exercise their lookup against the decoded object.
                if (name === 'ObjType') {
                    assert.equal(archive.Component.prototype.getParam.call(original, id, fallback), expected);
                    assert.equal(client.Component.prototype.getParam.call(emitted, id, fallback), expected);
                }
            }
            check(7, 'unset', 'unset');
            original.decode(archive.Packet(undefined, Uint8Array.from(bytes).buffer));
            emitted.decode(packet(...bytes));
            check(7, 'fallback', '');
            check(8, 99, 0);
            check(9, 'absent', 'absent');
            check(10, -1, -1);
        }
    });

    test(revision + ' object decoders reset independent counters and preserve both kinds of parameter', () => {
        const item = new client.ObjType(1, {}, [], [], 0);
        assert.equal(item.getParam(7, 'missing'), 'missing');
        const masks = [44, 0, 5, 45, 0, 10];
        const cursors = [142, 0, 123, 151, 0, 67];
        const params = [249, 2, 1, 0, 0, 7, 111, 107, 0, 0, 0, 0, 8, 255, 255, 255, 254];
        const data = packet(...masks, ...cursors, ...params, 0);
        item.decode(data);
        assert.equal(data.getPos(), 30);
        assert.equal(item.getParam(7, 0), 'ok');
        assert.equal(item.getParam(8, ''), -2);
        assert.equal(item.getParam(9, 42), 42);
        const arrays = Object.values(item)
            .filter(Array.isArray)
            .map((a) => Array.from(a));
        assert.ok(arrays.some((a) => a.join() === '0,-1,1'));
        assert.ok(arrays.some((a) => a.join() === '-1,0,-1,1'));
        assert.deepEqual(
            arrays.find((a) => a[0] === 123),
            [123, -1, -1, -1, -1, -1]
        );
        assert.deepEqual(
            arrays.find((a) => a[1] === 67),
            [-1, 67, -1, -1, -1]
        );
    });

    test(revision + ' animation masks come from the optional sequence group', () => {
        const group = new client.SeqGroupType(7, {});
        group.decode(packet(3, 51, 0, 0));
        const prototype = Object.getPrototypeOf(group);
        const getter = Object.keys(prototype).find((key) => prototype[key].length === 0 && ArrayBuffer.isView(group[key]()));
        assert.ok(getter, 'missing sequence group mask');
        const list = { list: (id) => (id === 7 ? group : null) };
        const sequence = new client.SeqType(2, new Proxy({}, { get: () => () => list }));
        assert.equal(sequence[getter](), undefined);
        sequence.decode(packet(24, 0, 7, 0));
        const mask = sequence[getter]();
        assert.equal(mask, group[getter]());
        assert.equal(mask[0], Math.fround(0.2));
    });

    test(revision + ' animation transforms and flags survive main/worker transfers in both directions', () => {
        const order = JSON.parse(readFileSync('out/rs3/' + revision + '/tools/order.json', 'utf8'));
        const workers = Object.keys(order).filter(
            (name) => name !== 'client.js' && order[name].some((path) => path.endsWith('/AnimFrame.ts'))
        );
        assert.equal(workers.length, 1);
        const worker = load(workers[0].slice(0, -3), 'AnimFrame', revision);
        const types = [5, 7, 10]; // transparency, colour, billboard scale
        const base = new client.AnimBase(7, packet(0, 3, ...types, ...Array(9).fill(0), 1, 1, 1, 1, 2, 3));
        for (let mask = 0; mask < 8; mask++) {
            const flags = types.map((_, i) => (mask >> i) & 1);
            const values = flags.flatMap((flag, i) => (flag ? [65 + i] : []));
            let frame = new client.AnimFrame(base, packet(1, 0, 7, 0, 3, ...flags, ...values));
            const expected = Array.from(frame.transformData);
            for (const receiver of [worker, client]) {
                const transfer = [];
                const wire = frame.serialize(transfer);
                const data = structuredClone(wire, { transfer });
                assert.equal(wire.transformData.byteLength, 0);
                frame = new receiver.AnimFrame(undefined, undefined, data);
                assert.equal(frame.modifiesAlpha, Boolean(mask & 1));
                assert.equal(frame.modifiesColour, Boolean(mask & 2));
                assert.equal(frame.modifiesBillboard, Boolean(mask & 4));
                assert.deepEqual(Array.from(frame.transformData), expected);
                assert.equal(frame.getTransformCount(), values.length);
            }
        }
    });

    test(revision + ' quick-chat IDs include the category offset only when required', () => {
        for (const [id, offset] of [
            [4, 0],
            [16, 10]
        ]) {
            const category = new client.QuickChatCatType(id, new Proxy({}, { get: () => () => 10 }));
            category.decode(packet(2, 2, 0, 3, 0, 0, 1, 0, 3, 2, 0, 6, 0, 0, 4, 0, 0));
            category.postDecode();
            const ids = Object.values(category)
                .filter(ArrayBuffer.isView)
                .map((array) => Array.from(array));
            assert.deepEqual(ids, [
                [3 + offset, 1 + offset],
                [0, 0],
                [6 + offset, 4 + offset],
                [0, 0]
            ]);
        }
    });
}
