// Wire fixtures from the seven captured bootstrap scripts. Keep these
// independent of the worker generator so a swapped request or reply key
// cannot silently change both sides of the test.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { crc32, gzipSync } from 'node:zlib';

// Initialization, group request, group/index/master replies, checksums.
const fixtures = [
    [780, '_dxd _lxu _ine _qf _sqx _sqy', '_oe _cd _lyg _lyh _lyj _oh _hjg _hje', '_lye _lxz _lxv _lxx _mct'],
    [783, '_dwk _lxd _imu _qe _srt _srv', '_oj _bx _lxn _lxo _lxp _om _his _hir', '_lxl _lxi _lxf _lxg _mbz'],
    [789, '_dyn _mbr _iou _qd _tcd _tcf', '_oi _ca _mcc _mcd _mcf _on _hlh _hlf', '_mcb _mbw _mbt _mbv _mgj'],
    [822, '_eat _ggy _ggz _qg _tqi _tqj', '_ol _by _ghk _ghm _ghn _oo _hoz _hox', '_ghi _ghf _ghc _ghd _mln'],
    [831, '_eay _ghy _ghz _qu _uak _uam', '_ou _bz _gim _gio _gip _ox _hqt _hqs', '_gil _gif _gic _gie _mrv'],
    [854, '_dyd _gfz _gga _qt _ucl _ucm', '_os _by _ggm _ggn _ggp _ow _hpd _hpc', '_ggk _ggf _ggc _gge _mpy'],
    [855, '_dxo _gfs _gft _qm _ucn _uco', '_or _cb _ggg _ggi _ggj _ot _hpr _hpp', '_gge _gga _gfw _gfy _mqj']
];

const read = (file) => readFileSync(file, 'utf8');

function js5Worker(rev) {
    const { scripts } = JSON.parse(read('clients/rs3/' + rev + '/client.json'));
    const root = 'out/rs3/' + rev + '/';
    const order = JSON.parse(read(root + 'tools/order.json'));
    const matches = Object.keys(scripts).filter((file) => {
        if (file === 'bootstrap.js') return false;
        assert.ok(order[file]?.length, 'Missing worker ' + file + ' in tools/order.json');
        return read(root + 'node_modules/.cache/html5/' + file).includes('/ms?m=');
    });
    assert.equal(matches.length, 1, 'Expected one JS5 worker in revision ' + rev);
    const file = matches[0];
    // Only the JS5 worker's own modules determine whether its request takes
    // an EncodeType value or a boolean. Asset workers can use either layout.
    const usesEncodeType = order[file].some((path) => path.endsWith('/EncodeType.ts'));
    return { file, usesEncodeType };
}

function wireKeys(rev) {
    const names = new Map();
    for (const row of read('clients/rs3/' + rev + '/mapping.tsv').split(/\r?\n/)) {
        const [kind, owner, key, , , , name] = row.split('\t');
        if (owner === 'bootstrap' && (kind === 'wire' || kind === 'property')) names.set(key, name);
    }
    return (fields) => fields.split(' ').map((field) => names.get(field) ?? field);
}

function container(bytes, gzip = false) {
    const data = gzip ? gzipSync(bytes) : Buffer.from(bytes);
    const header = Buffer.alloc(gzip ? 9 : 5);
    header[0] = gzip ? 2 : 0;
    header.writeUInt32BE(data.length, 1);
    if (gzip) header.writeUInt32BE(bytes.length, 5);
    return Buffer.concat([header, data]);
}

// Every 512-byte block has its own archive and group header, even if the
// WebSocket transport divides the reply at unrelated boundaries.
function blocks(archive, group, data) {
    const header = Buffer.alloc(5);
    header[0] = archive;
    header.writeUInt32BE(group, 1);
    const pieces = [];
    for (let i = 0; i < data.length; i += 507) pieces.push(header, data.subarray(i, i + 507));
    return Uint8Array.from(Buffer.concat(pieces)).buffer;
}

function load(rev, file, type) {
    const messages = [];
    const writes = [];
    let socket, http, service;
    const scope = {
        postMessage(message, transfer) {
            messages.push([message, transfer]);
        },
        setInterval(fn, delay) {
            if (delay === 5) service = fn;
        },
        WebSocket: class {
            constructor(url, protocol) {
                assert.equal(url, 'ws://fixture');
                assert.equal(protocol, 'jagex');
                socket = this;
            }
            send(data) {
                writes.push([...new Uint8Array(data)]);
            }
            close() {
                assert.fail('Unexpected JS5 socket close');
            }
        },
        XMLHttpRequest: class {
            constructor() {
                http = this;
            }
            open(method, url) {
                assert.equal(method, 'GET');
                this.url = url;
            }
            overrideMimeType() {}
            send() {}
        }
    };
    scope.self = scope;
    runInNewContext(read('out/rs3/' + rev + '/node_modules/.cache/html5/' + file), scope, { filename: file, timeout: 5000 });
    return {
        request(id, data = {}) {
            scope.onmessage({ data: { [type]: id, ...data } });
        },
        receive(id, key) {
            const index = messages.findIndex(([message]) => message[type] === id);
            assert.ok(index !== -1, 'Missing worker reply for message type ' + id);
            const [[reply, transfer]] = messages.splice(index, 1);
            if (key) assert.equal(transfer[0], id === 30 ? reply[key][0] : reply[key]);
            return reply;
        },
        connect(handshake) {
            service();
            socket.onopen();
            service();
            assert.deepEqual(writes.shift(), [...handshake]);
            socket.onmessage({ data: new Uint8Array(9).buffer });
            service();
            service();
            const init = writes.shift();
            assert.equal(init.length, 12);
            assert.equal(init[0], 6);
            assert.equal(init[6], 3);
        },
        expectRequest(bytes) {
            service();
            assert.deepEqual(writes.shift(), bytes);
        },
        socketReply(data) {
            socket.onmessage({ data });
            service();
        },
        httpReply(pattern, payload) {
            assert.match(http.url, pattern);
            http.readyState = 4;
            http.status = 200;
            http.response = Uint8Array.from(payload).buffer;
            http.onreadystatechange();
        }
    };
}

for (const [rev, init, fetch, payload] of fixtures) {
    test(rev + ' JS5 worker exchanges master, archive and group data over WebSocket and HTTP', () => {
        const fields = wireKeys(rev);
        const [type, socket, http, mode, handshake, count] = fields(init);
        const [archive, group, fileCount, encode, useHttp, urgent, crc, version] = fields(fetch);
        const [groupBuffers, archiveBuffer, masterBuffer, checksum, indexCrc] = fields(payload);
        const { file, usesEncodeType } = js5Worker(rev);
        const worker = load(rev, file, type);
        const hello = Uint8Array.of(15, 2, rev >>> 8, rev & 255);
        worker.request(2, {
            [socket]: 'ws://fixture',
            [http]: 'http://fixture',
            [mode]: { id: 0 },
            [handshake]: hello.buffer,
            [count]: 2
        });
        worker.connect(hello);
        worker.request(10);
        worker.expectRequest([1, 255, 0, 0, 0, 255]);
        const master = container([2, 5, 8, 11]);
        worker.socketReply(blocks(255, 255, master));
        assert.deepEqual(Buffer.from(worker.receive(10, masterBuffer)[masterBuffer]), master);

        const index = Buffer.alloc(1300, 9);
        const packed = container(index);
        worker.request(20, { [archive]: 7, [indexCrc]: crc32(packed) | 0 });
        worker.expectRequest([1, 255, 0, 0, 0, 7]);
        const response = blocks(255, 7, packed);
        worker.socketReply(response.slice(0, 17));
        worker.socketReply(response.slice(17));
        const decoded = worker.receive(20, archiveBuffer);
        assert.equal(decoded[archive], 7);
        assert.equal(decoded[checksum], crc32(packed) | 0);
        assert.deepEqual(Buffer.from(decoded[archiveBuffer]), index);

        function request(groupId, files, web) {
            worker.request(30, {
                [archive]: 7,
                [group]: groupId,
                [fileCount]: files,
                [encode]: usesEncodeType ? 0 : false,
                [useHttp]: web,
                [urgent]: true,
                priority: 2,
                [crc]: 123,
                [version]: 7
            });
        }
        request(3, 1, false);
        worker.expectRequest([33, 7, 0, 0, 0, 3]);
        const data = Buffer.from('JS5 group ' + rev);
        const compressed = container(data, true);
        worker.socketReply(blocks(7, 3, compressed));
        const single = worker.receive(30, groupBuffers);
        assert.equal(single[checksum], crc32(compressed) | 0);
        assert.equal(single[archive], 7);
        assert.equal(single[group], 3);
        assert.equal(single[urgent], true);
        assert.deepEqual(Buffer.from(single[groupBuffers][0]), data);

        request(4, 2, false);
        worker.expectRequest([33, 7, 0, 0, 0, 4]);
        const pair = container([10, 11, 12, 13, 14, 0, 0, 0, 2, 0, 0, 0, 1, 1]);
        worker.socketReply(blocks(7, 4, pair));
        const files = worker.receive(30, groupBuffers);
        // Version, three offsets delimiting the files, then the payload.
        assert.deepEqual([...new Uint8Array(files[groupBuffers][0])], [1, 0, 0, 0, 13, 0, 0, 0, 15, 0, 0, 0, 18, 10, 11, 12, 13, 14]);

        worker.request(40);
        worker.httpReply(/\/ms\?m=0&a=255&g=255&cb=/, master);
        assert.deepEqual(Buffer.from(worker.receive(40, masterBuffer)[masterBuffer]), master);
        request(5, 1, true);
        worker.httpReply(/\/ms\?m=0&a=7&g=5&c=123&v=7$/, compressed);
        assert.deepEqual(Buffer.from(worker.receive(30, groupBuffers)[groupBuffers][0]), data);
    });
}
