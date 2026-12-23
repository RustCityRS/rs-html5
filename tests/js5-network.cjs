const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

const bytes = (...values) => Uint8Array.of(...values).buffer;

test('Shrine preloads both HTML5 routes without changing the font or object loading mode', async () => {
    for (const path of ['/html5', '/html5/', '/html5/?a=1', '/unrelated/']) {
        const { api } = await loadClient('src', 'jagex7/core/platform/BrowserRuntime.ts', {
            worker: true,
            url: 'http://localhost' + path
        });
        assert.equal(api.BrowserRuntime.preloadPage, path.startsWith('/html5'));
        assert.equal(api.BrowserRuntime.clientPage, false);
    }
});

test('preload waits for the master, tracks completed groups through the last archive and pauses in game', async () => {
    const { api } = await loadClient('src', 'boot.ts');
    const archives = new api.Js5ArchiveSet();
    const first = archives.add(new api.Js5ArchiveSettings(1, 0));
    const last = archives.add(new api.Js5ArchiveSettings(2, 1));
    first.setMinDiskSize(100);
    last.setMinDiskSize(300);
    let master = null;
    const ready = new Set([10]);
    const calls = [];
    const loader = new api.Js5Preloader(
        {
            getMasterIndex: () => master,
            getIndex: (archive) => ({ getGroupIds: () => (archive === first ? [10] : [21, 22, 23]) }),
            prefetchGroup(_archive, group) {
                calls.push(group);
                return ready.has(group) ? true : null;
            }
        },
        archives
    );
    assert.equal(loader.getStatus(), '0%');
    loader.member8648(2);
    loader.service();
    assert.equal(loader.member8649(), 0);
    master = {};
    loader.service();
    assert.deepEqual(calls, [10, 21, 22]);
    assert.equal(loader.getStatus(), '25%');
    loader.member8648(0);
    ready.add(22);
    loader.service();
    assert.deepEqual(calls, [10, 21, 22]);
    assert.equal(loader.member8649(), 25);
    loader.member8648(2);
    loader.service();
    assert.equal(loader.member8649(), 50);
    ready.add(21);
    ready.add(23);
    loader.service();
    assert.equal(loader.getStatus(), '100%');
    loader.member4277();
    assert.equal(loader.getStatus(), '0%');
    first.setDiskSize(0);
    last.setDiskSize(0);
    loader.service();
    assert.equal(loader.member8649(), 0);
    last.setDiskSize(300);
    master = {};
    loader.service();
    assert.equal(loader.getStatus(), '100%');
});

test('unsigned master index fields, signed checksums, unsigned sizes and truncation', async () => {
    const data = bytes(
        0,
        0,
        0,
        0,
        161,
        2,
        255,
        255,
        255,
        254,
        0,
        0,
        0,
        7,
        0,
        0,
        0,
        8,
        128,
        0,
        0,
        1,
        ...new Uint8Array(64).fill(12),
        0,
        0,
        0,
        3,
        0,
        0,
        0,
        5,
        0,
        0,
        0,
        2,
        0,
        0,
        0,
        6,
        ...new Uint8Array(64).fill(30),
        ...new Uint8Array(65)
    );

    const {
        api: { Packet, Js5MasterIndex }
    } = await loadClient('src', 'jagex7/js5/index/Js5MasterIndex.ts', { worker: true });
    const packet = new Packet(undefined, data);
    const master = new Js5MasterIndex({ exponent: null, modulus: null, packet });
    assert.equal(master.getArchiveCount(), 2);
    assert.equal(master.getArchive(2), undefined);
    const metadata = (id) => {
        const { checksum, version, groupCount, diskSize, digest } = master.getArchive(id);
        return [checksum, version, groupCount, diskSize, Array.from(new Uint8Array(digest.getData()))];
    };
    assert.deepEqual(metadata(0), [-2, 7, 8, 0x80000001, Array(64).fill(12)]);
    assert.deepEqual(metadata(1), [3, 5, 2, 6, Array(64).fill(30)]);
    assert.throws(() => new Js5MasterIndex({ exponent: [], modulus: [], packet }));
    for (const size of [0, 5, 165]) {
        const short = new Packet(undefined, data.slice(0, size));
        assert.throws(() => new Js5MasterIndex({ exponent: null, modulus: null, packet: short }), /Truncated/);
    }
});

test('protocol 7 names, optional sizes and CRCs, sparse group and file ids and four-byte deltas', async () => {
    const data = bytes(
        7,
        0,
        0,
        0,
        9,
        13,
        0,
        2,
        0,
        1,
        0,
        3, // groups 1 and 4
        0,
        0,
        0,
        97,
        0,
        0,
        0,
        98, // name hashes for a and b
        0,
        0,
        0,
        21,
        0,
        0,
        0,
        22,
        0,
        0,
        0,
        31,
        0,
        0,
        0,
        32,
        0,
        0,
        0,
        41,
        0,
        0,
        0,
        42,
        0,
        0,
        0,
        43,
        0,
        0,
        0,
        44,
        0,
        0,
        0,
        51,
        0,
        0,
        0,
        52,
        0,
        2,
        0,
        2,
        0,
        0,
        0,
        1,
        0,
        2,
        128,
        0,
        128,
        0 // files [0, 1] and [2, 32770]
    );
    const {
        api: { Js5Index }
    } = await loadClient('src', 'jagex7/js5/index/Js5Index.ts', { worker: true });
    const {
        api: { Packet }
    } = await loadClient('src', 'jagex7/bytepacking/Packet.ts', { worker: true });
    function parse(source) {
        const packet = new Packet(undefined, source);
        return new Js5Index({ checksum: 11, digest: new Packet(64), version: 8, packet });
    }
    const index = parse(data);
    assert.equal(index.getGroupId('b'), 4);
    assert.equal(index.doesGroupExist(2), false);
    assert.equal(index.doesFileExist(4, 32770), true);
    assert.equal(index.doesFileExist(4, 0), false);
    assert.equal(index.getGroupFileArrayLength(4), 32771);
    assert.throws(() => index.hasSequentialFileIds(3), /1401/);
    assert.throws(() => parse(bytes(6)), /1398/);
    assert.equal(index.getGroupDigest(4), null);
    assert.throws(() => parse(bytes(7, 0, 0, 0, 1, 2, 0, 1, 0, 3, 0, 0, 0, 1, ...new Uint8Array(63))), /Truncated/);
    assert.throws(() => parse(data.slice(0, -2)), /Truncated/);
    assert.equal(index.version, 9);
    assert.deepEqual(structuredClone(index.groupIds), Uint32Array.of(1, 4));
    assert.deepEqual(structuredClone(index.groupsCompressedCrc), Int32Array.of(0, 21, 0, 0, 22));
    assert.deepEqual(structuredClone(index.groupsDecompressedCrc), Int32Array.of(0, 31, 0, 0, 32));
    assert.deepEqual(structuredClone(index.groupsCompressedSize), Int32Array.of(0, 42, 0, 0, 44));
    assert.deepEqual(structuredClone(index.groupsDecompressedSize), Int32Array.of(0, 41, 0, 0, 43));
    assert.deepEqual(structuredClone(index.groupsVersion), Int32Array.of(-1, 51, -1, -1, 52));
    assert.equal(index.hasSequentialFileIds(1), true);
    assert.equal(index.hasSequentialFileIds(4), false);
    assert.deepEqual(structuredClone(index.getFileIds(1)), Uint32Array.of(0, 1));
    assert.deepEqual(structuredClone(index.getFileIds(4)), Int32Array.of(2, 32770));
    assert.equal(index.getFileIds(3), undefined);
});

// No network access. Make time deterministic for socket statistics, retry delays
// and the cache buster on HTTP master index requests.
async function harness() {
    const client = await loadClient('src', 'workers/Js5Worker.ts', { worker: true });
    const { context } = client;
    let now = 10000;
    const events = [];
    context.Date = { now: () => now };
    context.WebSocket = class {
        constructor(url, protocol) {
            events.push(['connect', url, protocol]);
            this.bufferedAmount = 31;
            client.socket = this;
        }
        send(buffer) {
            events.push(['send', ...new Uint8Array(buffer)]);
            now += 2;
        }
        close() {
            events.push(['close']);
        }
        receive(...data) {
            this.onmessage({ data: bytes(...data) });
        }
    };
    context.XMLHttpRequest = class {
        constructor() {
            client.http = this;
        }
        open(method, url, async) {
            events.push([method, url, async]);
        }
        overrideMimeType() {}
        send() {}
        reply(status, data) {
            this.response = data;
            this.status = status;
            this.readyState = 4;
            this.onreadystatechange();
        }
    };
    return Object.assign(client, {
        events,
        advance(ms) {
            now += ms;
        }
    });
}

test('socket write wraparound, partial reads, unread frames on close and byte totals', async () => {
    const client = await harness();
    const { api, events } = client;
    for (const bufferWrites of [true, false]) {
        events.length = 0;
        const stream = new api.ClientSocket({ url: 'ws://test/', protocol: 'jagex', inBufferSize: 10, outBufferSize: 8, bufferWrites });
        function read(length) {
            const packet = new api.Packet(8);
            const count = stream.read(packet, length);
            events.push(['read', count, ...new Uint8Array(packet.getData()), stream.available(), stream.getStatus()]);
            return count;
        }
        function sample() {
            events.push({ ...stream.getStats() });
        }
        const { socket } = client;
        socket.onopen();
        assert.equal(read(0), 0);
        sample();
        stream.write(bytes(1, 2, 3, 4, 5));
        stream.flush();
        const partial = () => stream.writeBytes(bytes(6, 7, 8, 9, 10), 4);
        if (bufferWrites) {
            partial();
        } else {
            assert.throws(partial, /1779/);
        }
        stream.flush();
        stream.write(bytes(11, 12));
        stream.flush();
        socket.receive(13, 14, 15);
        assert.equal(read(1), 1);
        socket.receive(16, 17);
        socket.receive();
        socket.receive(18, 19, 20);
        assert.equal(read(5), 5);
        socket.onclose();
        sample();
        assert.equal(read(3), 2);
        assert.equal(read(1), -1);
        stream.close();
        sample();
        const totals = {
            available: 2,
            writesFromServer: 4,
            readsFromClient: 3,
            writesFromClient: bufferWrites ? 3 : 0,
            sendTime: bufferWrites ? 6 : 0,
            totalBytesRead: 8,
            totalBytesWritten: bufferWrites ? 11 : 0,
            averageSendTime: bufferWrites ? 2 : NaN,
            bufferedAmount: 0
        };
        assert.deepEqual(events, [
            ['connect', 'ws://test/', 'jagex'],
            ['read', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
            {
                available: 0,
                writesFromServer: 0,
                readsFromClient: 1,
                writesFromClient: 0,
                sendTime: 0,
                totalBytesRead: 0,
                totalBytesWritten: 0,
                averageSendTime: NaN,
                bufferedAmount: 31
            },
            ['send', 1, 2, 3, 4, 5],
            ...(bufferWrites ? [['send', 6, 7, 8, 9]] : []),
            ['send', 11, 12],
            ['read', 1, 13, 0, 0, 0, 0, 0, 0, 0, 2, 2],
            ['read', 5, 14, 15, 16, 17, 18, 0, 0, 0, 2, 2],
            ['close'],
            totals,
            ['read', 2, 19, 20, 0, 0, 0, 0, 0, 0, -1, 3],
            ['read', -1, 0, 0, 0, 0, 0, 0, 0, 0, -1, 3],
            { ...totals, available: -1, readsFromClient: 4 }
        ]);
    }
});

async function workerFixture() {
    const client = await harness();
    const { context, intervals } = client;
    const send = (messageType, fields) => context.onmessage({ data: { messageType, ...fields } });
    send(2, {
        member2754: 'ws://test/',
        member2721: 'http://test',
        member2722: { id: 3 },
        member2755: bytes(15, 1, 2),
        member2756: 2
    });
    const tick = [...intervals.keys()].find((fn) => intervals.get(fn) === 5);
    const request = {
        archiveId: 1,
        groupId: 3,
        member2758: 1,
        encodeType: 1,
        member2760: true,
        isUrgent: false,
        priority: 2,
        member2761: 4,
        member2762: 11
    };
    function connect() {
        tick();
        const { socket } = client;
        socket.onopen();
        tick();
        socket.receive(0, 1, 2, 3, 4, 5, 6, 7, 8);
        tick();
        tick();
        return socket;
    }
    return { client, send, request, tick, connect };
}

test('Whirlpool authenticates an archive index and its HTTP and socket groups before unpacking', async () => {
    // OpenSSL Whirlpool over each full JS5 container, excluding the local version trailer.
    const groupDigest = Buffer.from(
        'b434c802643ae8fe39017333eedf20d577d1b9119686ed95e007fffd6d4d49a2c3a14162a67377f1984353282fe68180c7f49a631b17947ae2a5b9c17a33eef6',
        'hex'
    );
    const archiveDigest = Buffer.from(
        'deacd3d536c04d7827c49b4a220e9b31aab036e943d1c4b7c2121c7e6eb22dd554812ea06e47d88e023a84217233b41550f97fde01150cb925c654b29aec156d',
        'hex'
    );
    // Protocol 7 with one sparse group (3), revision 11 and file 0.
    const payload = [7, 0, 0, 0, 11, 2, 0, 1, 0, 3, 63, 97, 238, 93, ...groupDigest, 0, 0, 0, 11, 0, 1, 0, 0];
    const { client, send, request, tick, connect } = await workerFixture();
    const socket = connect();
    const last = () => client.messages.at(-1);
    for (const expectedDigest of [groupDigest, archiveDigest]) {
        send(20, { archiveId: 1, expectedDigest });
        tick();
        socket.receive(255, 0, 0, 0, 1, 0, 0, 0, 0, payload.length, ...payload);
        tick();
        assert.deepEqual(last().member2765, expectedDigest === archiveDigest ? bytes(...payload) : null);
    }
    const { api } = await loadClient('src', 'jagex7/js5/index/Js5Index.ts', { worker: true });
    const index = new api.Js5Index({
        checksum: last().member2764,
        version: 11,
        digest: new client.api.Packet(undefined, Uint8Array.from(archiveDigest).buffer),
        packet: new client.api.Packet(undefined, last().member2765)
    });
    assert.equal(index.getGroupDigest(0), null);
    assert.equal(index.getVersion(3), 11);
    const expectedDigest = index.getGroupDigest(3).getArray();
    assert.deepEqual(Buffer.from(expectedDigest), groupDigest);
    for (const useHttp of [true, false]) {
        for (const lastByte of [46, 45]) {
            send(30, { ...request, isUrgent: true, member2760: useHttp, member2761: index.getCRC(3), expectedDigest });
            const data = [0, 0, 0, 0, 3, 43, 44, lastByte];
            if (useHttp) {
                client.http.reply(200, bytes(...data));
            } else {
                tick();
                socket.receive(1, 0, 0, 0, 3, ...data);
                tick();
            }
            assert.deepEqual(last().member2766, lastByte === 45 ? [bytes(43, 44, 45)] : null);
        }
    }
});

test('JS5 HTTP and socket group checksums, failed requests, archive transfers and reconnects', async () => {
    const { client, send, request, tick, connect } = await workerFixture();
    const { events, messages } = client;
    send(10);
    send(20, { archiveId: 3 });
    send(30, request);
    send(40);
    client.http.reply(200, bytes(1, 2, 3, 4));
    const socket = connect();

    send(30, request);
    client.http.reply(200, bytes(0, 0, 0, 0, 3, 43, 44, 45));
    send(30, request);
    client.http.reply(404, null);
    send(30, { ...request, member2760: false, isUrgent: true });
    tick();
    socket.receive(1, 0, 0, 0, 3, 0, 0, 0, 0, 3, 43, 44, 45);
    tick();
    const groups = messages.filter((message) => message.member2766);
    assert.equal(groups.length, 2);
    assert.equal(groups[0].member2764, groups[1].member2764);
    assert.deepEqual(groups[1].member2766[0], bytes(43, 44, 45));

    send(20, { archiveId: 7 });
    tick();
    socket.receive(255, 0, 0, 0, 7, 0, 0, 0, 0, 3, 8, 9, 10);
    tick();
    assert.deepEqual(messages.at(-1).member2765, bytes(8, 9, 10));
    send(7, { member2754: 'ws://other/', member2721: 'http://other' });
    tick();
    client.advance(5005);
    send(10);
    tick();
    assert.deepEqual(
        { events, messages },
        {
            events: [
                ['GET', 'http://test/ms?m=3&a=255&g=255&cb=10000', true],
                ['connect', 'ws://test/', 'jagex'],
                ['send', 15, 1, 2],
                ['send', 6, 0, 0, 3, 0, 0, 3, 0, 0, 3, 0, 0],
                ['GET', 'http://test/ms?m=3&a=1&g=3&c=4&v=11', true],
                ['GET', 'http://test/ms?m=3&a=1&g=3&c=4&v=11', true],
                ['send', 33, 1, 0, 0, 0, 3],
                ['send', 1, 255, 0, 0, 0, 7],
                ['close'],
                ['connect', 'ws://other/', 'jagex']
            ],
            messages: [
                { messageType: 10, member2763: null },
                { messageType: 20, archiveId: 3, member2765: null },
                { messageType: 30, archiveId: 1, groupId: 3, isUrgent: false, member2766: null },
                { messageType: 40, member2763: bytes(1, 2, 3, 4) },
                { messageType: 6, member2771: 0 },
                { messageType: 30, archiveId: 1, groupId: 3, member2764: 1063382621, isUrgent: true, member2766: [bytes(43, 44, 45)] },
                { messageType: 30, archiveId: 1, groupId: 3, isUrgent: true, member2766: null },
                { messageType: 30, archiveId: 1, groupId: 3, member2764: 1063382621, isUrgent: true, member2766: [bytes(43, 44, 45)] },
                { messageType: 20, archiveId: 7, member2764: 1217622888, member2765: bytes(8, 9, 10) },
                { messageType: 10, member2763: null }
            ]
        }
    );
});

test('JS5 provider retries, validates indices, and exposes urgent transfers through the memory cache', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    const events = [];
    const worker = {
        postMessage(message) {
            events.push(structuredClone(message));
        }
    };
    const receive = (messageType, fields) => worker.onmessage({ data: { messageType, ...fields } });
    api.Js5WorkerFactory.member3900 = () => worker;
    api.WebGLSupportQuery.isFileSystemSupported = () => false;
    api.WebGLSupportQuery.isIndexedDBSupported = () => true;
    // Keep the disk backend pending.
    context.indexedDB = {
        open(name, version) {
            events.push([name, version]);
            return {};
        }
    };

    const provider = api.Js5ResourceProvider;
    const archives = new api.Js5ArchiveSet();
    const archive = archives.add(new api.Js5ArchiveSettings(0, 0, false, 1, true));
    provider.init('cache', 'ws://test/', 'http://test', { id: 2 }, bytes(11, 12, 13), 1, archives, { code: 'en' }, null);
    events.push(provider.getCacheName());
    provider.service();
    provider.service();
    receive(6, { member2771: 3 });
    events.push(provider.getConnectionFailures());
    receive(10, { member2763: null });
    provider.service();

    // One archive with index CRC 77, version 2, one group and six bytes minimum.
    const master = bytes(0, 0, 0, 0, 81, 1, 0, 0, 0, 77, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 6, ...new Uint8Array(64 + 65));
    receive(10, { member2763: master });
    provider.service();
    assert.equal(provider.indexReady(), true);
    events.push(archive.getMinDiskSize(), provider.getStatus(), provider.archiveChecksum(0));
    receive(40, { member2763: master });
    assert.equal(archive.isHttpReady(), true);

    // Protocol 7, group 0 with CRC 42 and a single file.
    const index = bytes(7, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0, 42, 0, 0, 0, 1, 0, 1, 0, 0);
    receive(20, { archiveId: 0, member2764: 77, member2765: index });
    provider.service();
    assert.equal(provider.indexReady(archive), true);
    assert.equal(provider.getIndex(archive).getCRC(0), 42);
    receive(30, { archiveId: 0, groupId: 0, isUrgent: true, member2764: 42, member2766: [bytes(4, 5, 6)] });
    provider.service();
    assert.equal(provider.fileReady(archive, 0, 0), true);
    assert.equal(provider.groupReady(archive, 0), true);
    assert.deepEqual(provider.getFile(archive, 0, 0, 0).getData(), bytes(4, 5, 6));
    assert.deepEqual(provider.getFile(archive, 0, 0, 1).getData(), bytes(4, 5, 6));
    assert.equal(provider.getFile(archive, 1, 0, 1), undefined);

    provider.setEndpoints(undefined, 'http://other');
    provider.resetHttpMasterIndex();
    provider.service();
    receive(20, { archiveId: 0, member2764: 76, member2765: index });
    assert.throws(() => provider.service(), /1627/);
    assert.deepEqual(events, [
        {
            messageType: 2,
            member2754: 'ws://test/',
            member2721: 'http://test',
            member2722: { id: 2 },
            member2755: bytes(11, 12, 13),
            member2756: 1
        },
        'cache',
        { messageType: 10 },
        3,
        { messageType: 10 },
        ['cache', 13],
        { messageType: 40 },
        6,
        'Disconnected, Wait..., Mem:64M, Mem:4095M',
        77,
        { messageType: 7, member2754: undefined, member2721: 'http://other' },
        { messageType: 40 }
    ]);
});

test('JS5 drops groups with a stale checksum before caching and allows a fresh request', async () => {
    const writes = [];
    const sent = [];
    const worker = { postMessage: (message) => sent.push(structuredClone(message)) };
    const disk = {
        service() {},
        ready: () => true,
        member3965: () => api.Js5CacheStatus.member3960,
        member3228: (_archive, group, data, crc) => writes.push({ group, data, crc })
    };
    const modulePath = 'jagex7/js5/caching/Js5DiskCache.ts';
    class TestDiskCache {
        static member3967 = 0xffffffff;

        constructor() {
            return disk;
        }
    }
    const { api, context } = await loadClient('src', 'boot.ts', {
        overrides: { [modulePath]: { Js5DiskCache: TestDiskCache } }
    });
    api.Js5WorkerFactory.member3900 = () => worker;
    api.WebGLSupportQuery.isFileSystemSupported = () => false;
    api.WebGLSupportQuery.isIndexedDBSupported = () => true;
    context.indexedDB = { open: () => ({}) };
    const { Js5ResourceProvider: provider, Js5WorkerMessageType: message } = api;
    const archives = new api.Js5ArchiveSet();
    const archive = archives.add(new api.Js5ArchiveSettings(0, 0, false, 1, false));
    const deliver = (messageType, fields) => {
        worker.onmessage({ data: { messageType, ...fields } });
        provider.service();
    };
    provider.init('cache', 'ws://test/', undefined, { id: 2 }, bytes(11, 12, 13), 1, archives, { code: 'en' }, null);
    provider.service();
    deliver(message.MASTER_INDEX, {
        member2763: bytes(0, 0, 0, 0, 81, 1, 0, 0, 0, 77, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 6, ...new Uint8Array(129))
    });
    assert.equal(provider.indexReady(archive), false);
    deliver(message.ARCHIVE_INDEX, {
        archiveId: 0,
        member2764: 77,
        member2765: bytes(7, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0, 42, 0, 0, 0, 1, 0, 1, 0, 0)
    });
    assert.equal(writes.length, 1);
    writes.length = 0;
    const groupRequests = () => sent.filter((request) => request.messageType === message.GROUP_FETCH);
    const reply = (crc, isUrgent, data) =>
        deliver(message.GROUP_FETCH, {
            archiveId: 0,
            groupId: 0,
            member2764: crc,
            isUrgent,
            member2766: [data]
        });

    assert.equal(provider.prefetchGroup(archive, 0), null);
    provider.service();
    assert.equal(groupRequests().length, 1);
    reply(99, false, bytes(9));
    assert.equal(writes.length, 0, 'a stale prefetch must never be persisted under the expected checksum');

    assert.equal(provider.getFile(archive, 0, 0, 0), null);
    provider.service();
    assert.equal(groupRequests().length, 2);
    reply(99, true, bytes(9));
    assert.equal(writes.length, 0);
    assert.equal(provider.getFile(archive, 0, 0, 0), null);
    provider.service();
    assert.equal(groupRequests().length, 3);
    const valid = bytes(4, 5, 6);
    reply(42, true, valid);
    assert.deepEqual(writes, [{ group: 0, data: valid, crc: 42 }]);
    assert.deepEqual(provider.getFile(archive, 0, 0, 0).getData(), valid);
});
