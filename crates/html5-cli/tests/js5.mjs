// Exercise the reconstructed 858 runtime, including the real packet decoder,
// JS5 queues and both copies of the worker. No network or live cache required.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext } from 'node:vm';
import { setImmediate as drain } from 'node:timers/promises';
import { registrationSource, runFixture } from './classic.mjs';

const scripts = 'out/rs3/858/node_modules/.cache/html5/';
const bytes = (...values) => Uint8Array.from(values).buffer;

function load(worker = false, overrides) {
    const messages = [];
    let socket, http;
    const context = createContext({
        location: { href: 'http://localhost/html5/client/', protocol: 'http:' },
        navigator: { userAgent: '', platform: '' },
        postMessage: (message) => messages.push(message),
        performance: { now: () => 42 },
        setTimeout: () => 1,
        setInterval: () => 1,
        document: {
            getElementById: () => null,
            createElement: () => ({ style: {}, getContext: () => null })
        },
        console: { log() {} },
        WebSocket: class {
            constructor() {
                socket = this;
            }
            send() {}
            close() {}
            receive(...data) {
                this.onmessage({ data: bytes(...data) });
            }
        },
        XMLHttpRequest: class {
            constructor() {
                http = this;
            }
            open() {}
            overrideMimeType() {}
            send() {}
            reply(...data) {
                this.readyState = 4;
                this.status = 200;
                this.response = bytes(...data);
                this.onreadystatechange();
            }
        }
    });
    context.self = context;
    if (!worker) {
        context.window = context;
    }
    const source = readFileSync(scripts + (worker ? 'h.js' : 'client.js'), 'utf8');
    assert.ok(source.length > 0);
    const common = 'Packet, Js5Compression, Js5WorkerThread';
    const names = worker
        ? common
        : common +
          ', BigInt, Js5MasterIndex, Js5Index, Js5WorkerFactory, WebGLSupportQuery, Js5ResourceProvider, ' +
          'Js5ArchiveSet, Js5ArchiveSettings, Js5Preloader, Js5DiskCache, Js5CacheStatus';
    return {
        context: runFixture(worker ? source : registrationSource(source), context, names, overrides),
        global: context,
        messages,
        get socket() {
            return socket;
        },
        get http() {
            return http;
        }
    };
}

// Independent OpenSSL fixtures, signed once with a disposable 2048-bit key.
// Each signature covers 0x0a || Whirlpool(archive count and entries), except
// the third fixture, which has a valid digest and an incorrect 0x0b marker.
const modulusHex =
    'aff4a4480b47e21acc72b902fa28e5788a56cfa9eda63af13f677de78cc1208e5f2c685115b615d2982bf6cc1007d5624b43f907' +
    'df019022eb06c5f4d2aca1e3ebaf3c93e2fcf470814d3d7760a5a5847f7febef33fc38b7aa53606b79c8e9e3ed39b132b005690b' +
    'f2f110a95bff23b8bff4d4dbdcf51f0b5f42bf2ebac827e9c6a7c9520fa032d08b9e8c7bb087d2b5c6ec1a2c4a7e12447aa03b83' +
    '637dd2ee04d2e6f088b4f6a258c0d3ab5d94ea716da1635d4c7a5d4b9f7b047a73cc304b86ab3da55c561e5cec341398be9085d9' +
    'efd5c851b99c6ccc0e14b3e424f256d2d8a11e5060e8ec37dcde282ca215e46988a357d422ae193dbceb179dd1e1c49b';
const plain = Buffer.from(
    'AAAAAVEB///kIQAAA1sAAAAgAAAgAL6E8oxziYt3mSxqNnaVhWVCQ2n/WYNMdQZPclYTcMYx5W/htgFaIfc/vsLREZVQNL1Wuc/cZ8lJ' +
        'R49iaTiupRdKzhwDPTP8xQDC6G8AYlw9MTFU59yAz38AdTpnDPPBYO4WR7CY6JQf6z4I0UTlEgf8Vl6tJLRH+5bQsdsDmLYFC9cocAcf' +
        'On/Tt/L3VQgbiiZI+Hb6xuXYcXgtstHxFyRN1wa2eb2Rl1JBaVd6b70Qu6kR6Kps+N+Yoif4lV02oLVGXyThkCIz9bjwN7gc7HJ+1B72' +
        'r5CpVMHspYuWBK/ZzWlEOneYUG09I7+csThXQsyLGINIFGK5Le2fh4b+HfUCRXBC83hmx/Ia0ioZ5lGu/NS8YnTGjlIrNnUkuYcCiWA6' +
        'dw1FuRdxoCMzUBDb7p09Cmu2Kc7FJX4zvRA7Tcmh',
    'base64'
);
const padded = Buffer.from(
    'AAAAAVIB///kIQAAA18AAAAgAAAgAAybJ7sc8NODt7lyuXXjiseaZORh4N0R8d9NAALbAyRAZlnC0uaqrWe3/Pb1J34zPnrQyK7ni2wA' +
        'KPPtgxtBy2cAqRoAMo7YvcaLx2MekwZonuzI6CC9BmJUHqbnniKz1M/IIe4BueqFfu2mNiAuER3lOCHpM4ht+g4d48/uJKX+yPfnn0xp' +
        'ihhF0JY7r+7VJXctKpUHbQv02pHRpk6hUn7rTi8kFalHf8ZQHKLUY9Bk3wWpiwG7Tfg2ER7zROlDGVzE8uTQq8og7xl56o/VWMlnCNnT' +
        '8iAfQ7zsbyY3bbZzQFVpLggdQB9Q7471PKR1NyIF5QEfZQm2vgsvVwdVwBipST/Gh7rLqovFfj/HmeOYiu3xEgT5vdUzRACGeiXN1Szu' +
        'WmUOeuOvnLPRh/y8G47YSYxfyXPu80Sk5jXbN21v5Q==',
    'base64'
);
const wrongMarker = Buffer.from(
    'AAAAAVIB///kIQAAA1oAAAAgAAAgACtbxEjGeixqaMSSBGnC8Xxwew77KE1rYOpW8AwKtUVGR9JjxfdxfE7AOwwG4OAJxA0cRZZ0stT7' +
        'qo7MVcu5VQAArf/VBaTVEYMpkR1aIMjGtimrzsu2nMw+qsXUlOPGlg76YGo/u8L+d2pJfnYfm42px1MCIwitpax/aDathZZGJPp8cUY5' +
        'wzVHDj6o89orU5RHAyLAJGMADBtUKhvP+QCkK5oU1bYJn8EwJnEWvDIps1yWoQu8dac29Yx/vvUT6vxbdaIdeMd+0AE14gcDsVc3elWQ' +
        'ZJPhUmMCJc4OGtSvlhOOQ9fRYCK+MWn0NViPsFNRxx/PROBQl/tOU47Hv2m6FCSyy7/G+JI0pPP3eLH7Bt0lzo9qEH1wuDo1YKYsEjzB' +
        'wgCvtMpX9RW63q6H2FIMyO+Rku+fgUEuaSICgm8/PA==',
    'base64'
);

function publicKey(client) {
    return {
        exponent: client.BigInt.str2bigInt('10001', 16, 0),
        modulus: client.BigInt.str2bigInt(modulusHex, 16, 0)
    };
}

test('858 signed and unsigned master indices preserve metadata and reject invalid input', () => {
    const { context } = load();
    const key = publicKey(context);
    const decode = (data, { exponent, modulus } = key) =>
        new context.Js5MasterIndex({
            _mqd: exponent,
            _mqe: modulus,
            packet: new context.Packet(undefined, Uint8Array.from(data).buffer)
        });
    for (const [data, version] of [
        [plain, 859],
        [padded, 863]
    ]) {
        const index = decode(data);
        assert.equal(index._mpz(), 1);
        const entry = index._mqb(0);
        assert.deepEqual([entry.archiveChecksum, entry._mqh, entry._mqk, entry._mqm], [-7135, version, 32, 8192]);
        assert.deepEqual(Buffer.from(entry._mqi.getArray()), data.subarray(22, 86));
    }
    const unsigned = { exponent: null, modulus: null };
    const data = Buffer.from(plain.subarray(0, 86));
    data.writeUInt32BE(data.length - 5, 1);
    assert.equal(decode(data, unsigned)._mqb(0).archiveChecksum, -7135);
    assert.throws(() => decode(data), /signature/);
    assert.throws(() => decode(data.subarray(0, 85), unsigned), /Truncated/);
    assert.throws(() => decode(wrongMarker), /signature mismatch/);
    assert.throws(() => decode(plain, { ...key, exponent: null }), /public key/);
    assert.throws(() => decode(plain, { ...key, modulus: null }), /public key/);
    const tampered = Buffer.from(plain);
    tampered[17] ^= 1;
    assert.throws(() => decode(tampered), /signature mismatch/);
    tampered[1] ^= 1;
    assert.throws(() => decode(tampered), /length/);
});

for (const worker of [false, true]) {
    const role = worker ? 'dedicated' : 'local';
    test('858 ' + role + ' JS5 LZMA decoding respects transport boundaries and size limits', () => {
        const { context } = load(worker);
        // XZ for Java, known output size and no end marker.
        const payload = Buffer.from('5d0020000000291d49c669219a05bceeed3a8b5152cc51fffafe045c65e401ef9000', 'hex');
        const expected = Buffer.from('RuneTek 858 JS5! '.repeat(48));
        const decode = (length, size) => {
            const header = Buffer.alloc(9);
            header[0] = 3;
            header.writeInt32BE(length, 1);
            header.writeInt32BE(size, 5);
            const packet = new context.Packet(undefined, bytes(...header, ...payload, 3, 90));
            return context.Js5Compression.decompress(packet);
        };
        const result = decode(payload.length, expected.length);
        assert.equal(result.getPos(), 0);
        assert.deepEqual(Buffer.from(result.getArray()), expected);
        assert.throws(() => decode(payload.length + 3, expected.length), /LZMA/);
        assert.throws(() => decode(payload.length - 2, expected.length), /LZMA/);
        assert.throws(() => decode(payload.length, -1), /LZMA/);
    });

    test('858 ' + role + ' JS5 worker checks archive and HTTP/socket group digests', () => {
        const harness = load(worker);
        const { context, messages } = harness;
        const thread = context.Js5WorkerThread;
        if (!worker) {
            thread._ger((message) => messages.push(message));
        }
        const send = (messageType, fields) => thread.onmessage({ data: { messageType, ...fields } });
        const tick = thread.service;
        send(2, {
            socketUrl: 'ws://test/',
            httpBaseUrl: 'http://test',
            modeGame: { id: 3 },
            handshake: bytes(15, 1, 2),
            archiveCount: 2
        });
        tick();
        harness.socket.onopen();
        tick();
        harness.socket.receive(0, 1, 2, 3, 4, 5, 6, 7, 8);
        tick();
        tick();

        // Independent OpenSSL Whirlpool digests over the compressed containers.
        const groupDigest = Buffer.from(
            'b434c802643ae8fe39017333eedf20d577d1b9119686ed95e007fffd6d4d49a2c3a14162a67377f1984353282fe68180c7f49a631b17947ae2a5b9c17a33eef6',
            'hex'
        );
        const archiveDigest = Buffer.from(
            'deacd3d536c04d7827c49b4a220e9b31aab036e943d1c4b7c2121c7e6eb22dd554812ea06e47d88e023a84217233b41550f97fde01150cb925c654b29aec156d',
            'hex'
        );
        const payload = [7, 0, 0, 0, 11, 2, 0, 1, 0, 3, 63, 97, 238, 93, ...groupDigest, 0, 0, 0, 11, 0, 1, 0, 0];
        for (const expectedDigest of [groupDigest, archiveDigest]) {
            send(20, { archiveId: 1, expectedDigest });
            tick();
            harness.socket.receive(255, 0, 0, 0, 1, 0, 0, 0, 0, payload.length, ...payload);
            tick();
            const response = messages.at(-1);
            assert.equal(response.messageType, 20);
            if (expectedDigest === archiveDigest) {
                assert.deepEqual(Buffer.from(response.archiveIndexBuffer), Buffer.from(payload));
            } else {
                assert.equal(response.archiveIndexBuffer, null);
            }
        }
        if (!worker) {
            const index = new context.Js5Index({
                archiveChecksum: messages.at(-1).checksum,
                _mqh: 11,
                _mqi: null,
                packet: new context.Packet(undefined, messages.at(-1).archiveIndexBuffer)
            });
            assert.equal(index._nht(0), null);
            assert.equal(index.getVersion(3), 11);
            assert.deepEqual(Buffer.from(index._nht(3).getArray()), groupDigest);
        }
        for (const useHttp of [true, false]) {
            for (const last of [46, 45]) {
                send(30, {
                    archiveId: 1,
                    groupId: 3,
                    fileCount: 1,
                    encodeType: 1,
                    useHttp,
                    isUrgent: true,
                    priority: 2,
                    groupCrc: 0x3f61ee5d,
                    groupVersion: 11,
                    expectedDigest: groupDigest
                });
                const data = [0, 0, 0, 0, 3, 43, 44, last];
                if (useHttp) {
                    harness.http.reply(...data);
                } else {
                    tick();
                    harness.socket.receive(1, 0, 0, 0, 3, ...data);
                    tick();
                }
                const response = messages.at(-1);
                assert.equal(response.messageType, 30);
                if (last === 46) {
                    assert.equal(response.groupBuffers, null);
                } else {
                    assert.equal(response.checksum, 0x3f61ee5d);
                    assert.deepEqual(Buffer.from(response.groupBuffers[0]), Buffer.from([43, 44, 45]));
                }
            }
        }
    });
}

function providerFixture(signed) {
    const pageEvents = new EventTarget();
    let flushes = 0;
    const requests = [];
    const writes = [];
    const worker = { postMessage: (message) => requests.push(structuredClone(message)) };
    const { context, global } = load(false, {
        IndexedDBFileAPI: class {},
        Js5DiskCache: () => ({
            resetPool() {
                flushes++;
            },
            service() {},
            ready: () => true,
            _lli: () => 2,
            _how: (_archive, group, data, crc) => writes.push({ group, data, crc })
        })
    });
    global.addEventListener = pageEvents.addEventListener.bind(pageEvents);
    context.Js5WorkerFactory._ofr = () => worker;
    context.WebGLSupportQuery.isFileSystemSupported = () => false;
    context.WebGLSupportQuery.isIndexedDBSupported = () => true;
    const provider = context.Js5ResourceProvider;
    const archives = new context.Js5ArchiveSet();
    const archive = archives.add(new context.Js5ArchiveSettings(0, 0, false, 1, signed));
    const reply = (messageType, fields) => {
        worker.onmessage({ data: { messageType, ...fields } });
        provider.service();
    };
    provider._bf(
        'cache',
        'ws://test/',
        signed ? 'http://test' : undefined,
        { id: 2 },
        bytes(15),
        1,
        archives,
        { code: 'en' },
        signed ? publicKey(context) : null
    );
    provider.service();
    return {
        provider,
        archive,
        requests,
        writes,
        reply,
        pageEvents,
        get flushes() {
            return flushes;
        }
    };
}

test('858 provider verifies both socket and HTTP master indices before updating archive state', () => {
    const invalid = Buffer.from(padded);
    invalid[9] ^= 1;
    const bad = { masterIndexBuffer: bytes(...invalid) };
    const good = { masterIndexBuffer: bytes(...padded) };
    const socket = providerFixture(true);
    assert.throws(() => socket.reply(10, bad), /signature mismatch/);
    assert.equal(socket.provider.indexReady(), false);

    const client = providerFixture(true);
    const { reply, provider, archive, requests } = client;
    reply(10, good);
    client.pageEvents.dispatchEvent(new Event('pagehide'));
    assert.equal(client.flushes, 1);
    assert.equal(provider.indexReady(), true);
    assert.equal(archive._njq(), false);
    reply(40, good);
    assert.equal(archive._njq(), true);
    provider.indexReady(archive);
    const request = requests.find((message) => message.messageType === 20);
    assert.deepEqual(Buffer.from(request.expectedDigest), padded.subarray(22, 86));
    provider._ubu();
    provider.service();
    assert.throws(() => reply(40, bad), /signature mismatch/);
});

test('858 provider discards stale groups, retries and caches a valid response', () => {
    const { provider, archive, requests, writes, reply } = providerFixture(false);
    reply(10, { masterIndexBuffer: bytes(0, 0, 0, 0, 81, 1, 0, 0, 0, 77, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 6, ...new Uint8Array(64)) });
    assert.equal(provider.indexReady(archive), false);
    assert.equal(requests.at(-1).expectedDigest, undefined);
    reply(20, { archiveId: 0, checksum: 77, archiveIndexBuffer: bytes(7, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0, 42, 0, 0, 0, 1, 0, 1, 0, 0) });
    assert.equal(writes.length, 1);
    writes.length = 0;
    const group = (checksum, isUrgent, data) =>
        reply(30, {
            archiveId: 0,
            groupId: 0,
            checksum,
            isUrgent,
            groupBuffers: data && [data]
        });
    assert.equal(provider._ubl(archive, 0), null);
    provider.service();
    group(99, false, bytes(9));
    assert.equal(writes.length, 0);
    const fetch = () => provider.getFile(archive, 0, 0, 0);
    for (const data of [bytes(9), null]) {
        assert.equal(fetch(), null);
        provider.service();
        group(99, true, data);
        assert.equal(writes.length, 0);
    }
    assert.equal(fetch(), null);
    provider.service();
    assert.equal(requests.filter(({ messageType }) => messageType === 30).length, 4);
    const valid = bytes(4, 5, 6);
    group(42, true, valid);
    assert.deepEqual(writes, [{ group: 0, data: valid, crc: 42 }]);
    assert.deepEqual(fetch().getData(), valid);
});

test('858 preload counts completed groups across the last archive and pauses in game', () => {
    const { context } = load();
    const archives = new context.Js5ArchiveSet();
    const first = archives.add(new context.Js5ArchiveSettings(1, 0));
    const last = archives.add(new context.Js5ArchiveSettings(2, 1));
    first.setMinDiskSize(100);
    last.setMinDiskSize(300);
    let master = null;
    const ready = new Set([10]);
    const calls = [];
    const preloader = new context.Js5Preloader(
        {
            _ubi: () => master,
            getIndex: (archive) => ({ _nhy: () => (archive === first ? [10] : [21, 22, 23]) }),
            _ubl(_archive, group) {
                calls.push(group);
                return ready.has(group) ? true : null;
            }
        },
        archives
    );
    const progress = (limit) => {
        preloader._jch(limit);
        preloader.service();
        return preloader._dry();
    };
    assert.equal(progress(2), '0%');
    master = {};
    assert.equal(progress(2), '25%');
    ready.add(22);
    assert.equal(progress(0), '25%');
    assert.deepEqual(calls, [10, 21, 22]);
    assert.equal(progress(2), '50%');
    ready.add(21);
    ready.add(23);
    assert.equal(progress(2), '100%');
    preloader._blv();
    assert.equal(preloader._dry(), '0%');
});

test('858 disk index coalesces bursts, retries failures, and survives a reload', async () => {
    const { context, global } = load();
    const { Js5ArchiveSet, Js5ArchiveSettings, Js5DiskCache, Js5CacheStatus } = context;
    const archives = new Js5ArchiveSet();
    const archive = archives.add(new Js5ArchiveSettings(1, 1));
    archive._njh(3);
    let now = 100000;
    let writes = 0;
    let fail = false;
    global.Date = { now: () => now };
    const files = new Map();
    const storage = {
        ready: () => true,
        _dry: () => 'memory',
        _dsb() {},
        reset(ok) {
            files.clear();
            queueMicrotask(ok);
        },
        readFile(name, ok, error) {
            queueMicrotask(() => (files.has(name) ? ok(name, files.get(name).slice(0)) : error(name)));
        },
        writeFile(name, data, append, ok, error) {
            assert.equal(append, false);
            if (name === '1-index') {
                writes++;
                if (fail) {
                    fail = false;
                    queueMicrotask(() => error(name));
                    return;
                }
            }
            const saved = data.slice(0);
            queueMicrotask(() => {
                files.set(name, saved);
                ok(name);
            });
        }
    };
    let cache;
    async function tick(ms = 0) {
        now += ms;
        cache.service();
        await drain();
    }
    async function open() {
        cache = Js5DiskCache({ _llf: storage, _qk: { code: 'en' }, _llh: archives });
        for (let i = 0; i < 10 && !cache.ready(); i++) await tick();
        assert.ok(cache.ready());
    }
    async function write(group) {
        cache._how(archive, group, bytes(group, 2, 3), 1234, 1);
        await drain();
    }
    await open();
    await write(0);
    await tick(1000);
    await write(1);
    assert.equal(writes, 0);
    fail = true;
    await tick(1000);
    assert.equal(writes, 1);
    await tick(2000);
    assert.equal(writes, 2);
    await tick(31000);
    assert.equal(writes, 2);
    await write(2);
    cache.resetPool();
    cache.resetPool();
    await drain();
    assert.equal(writes, 3);
    await open();
    const metadata = { getCRC: () => 1234, getVersion: () => 1 };
    for (let i = 0; i < 3; i++) {
        assert.equal(cache._lli(archive, i, metadata), Js5CacheStatus._qgi);
        const entries = await new Promise((resolve, reject) =>
            cache._czk(
                archive,
                i,
                metadata,
                (_a, _id, records) => resolve(records),
                () => reject(new Error('unreadable group ' + i))
            )
        );
        assert.deepEqual([...new Uint8Array(entries[i].data)], [i, 2, 3]);
    }
});
