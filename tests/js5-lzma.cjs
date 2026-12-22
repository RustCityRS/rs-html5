const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

// Independent encoder fixtures. JS5 stores the output length in its own header,
// so these payloads omit bytes 5–12 of the standalone .lzma stream.
// XZ for Java 1.10, LZMAOutputStream with a known size and no end marker.
const knownSize = Buffer.from('5d0020000000291d49c669219a05bceeed3a8b5152cc51fffafe045c65e401ef9000', 'hex');
const text = Buffer.from('RuneTek 858 JS5! '.repeat(48));
// Python lzma.FORMAT_ALONE, lc=2, lp=1, pb=1, 4 KiB dictionary and an end marker.
const endMarked = Buffer.from(
    '380010000000003fcf683f7b4f96f064d5d069e3a48665e92f056b9c92cb09e83fd17b4b545376ea92678b9a88c41596e1834cd5ffffdb490000',
    'hex'
);

describe('JS5 LZMA containers', () => {
    let api;
    before(async () => {
        ({ api } = await loadClient('src', 'jagex7/js5/Js5Compression.ts', { worker: true }));
    });

    function decode(payload, size, compressedSize = payload.length) {
        const packet = new api.Packet(9 + payload.length);
        packet.p1(3);
        packet.p4(compressedSize);
        packet.p4(size);
        packet.pArrayBuffer(payload.buffer, payload.byteOffset, payload.length);
        const result = api.Js5Compression.decompress(packet);
        assert.equal(result.getPos(), 0);
        return Buffer.from(result.getArray());
    }

    test('decodes known-size streams without consuming a local group version', () => {
        const cached = Buffer.concat([knownSize, Buffer.from([0x03, 0x5a])]);
        assert.deepEqual(decode(cached, text.length, knownSize.length), text);
        assert.deepEqual(decode(Buffer.from('5d002000000000000000', 'hex'), 0), Buffer.alloc(0));
    });

    test('decodes binary data past the dictionary size with and without a standalone length field', () => {
        const binary = Buffer.alloc(8192, Buffer.from([0, 255, 127, 128, 42, 0, 0, 3]));
        assert.deepEqual(decode(endMarked, binary.length), binary);
        const standalone = Buffer.concat([endMarked.subarray(0, 5), Buffer.alloc(8, 0xff), endMarked.subarray(5)]);
        assert.deepEqual(decode(standalone, binary.length), binary);
    });

    test('rejects invalid properties and truncated data, even when missing bytes follow the declared payload', () => {
        const invalid = Buffer.from(knownSize);
        invalid[0] = 0xff;
        assert.throws(() => decode(invalid, text.length), /LZMA/);
        assert.throws(() => decode(knownSize.subarray(0, -2), text.length, knownSize.length), /LZMA/);
        assert.throws(() => decode(knownSize, text.length, knownSize.length - 2), /LZMA/);
    });

    test('rejects inconsistent and oversized output lengths', () => {
        assert.throws(() => decode(knownSize, text.length - 1), /LZMA/);
        assert.throws(() => decode(endMarked, 8193), /LZMA/);
        assert.throws(() => decode(knownSize, 64 * 1024 * 1024 + 1), /LZMA/);
    });
});
