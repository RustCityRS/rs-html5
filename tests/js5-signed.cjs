const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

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

const signatureStart = 5 + 1 + 80; // container header, archive count, one archive
function replaceSignature(original, signature) {
    const result = Buffer.concat([original.subarray(0, signatureStart), signature]);
    result.writeUInt32BE(result.length - 5, 1);
    return result;
}

describe('signed revision 858 JS5 master index', () => {
    let api, key;
    before(async () => {
        ({ api } = await loadClient('src', 'jagex7/js5/index/Js5MasterIndex.ts', { worker: true }));
        key = {
            exponent: api.BigInt.str2bigInt('10001', 16, 0),
            modulus: api.BigInt.str2bigInt(modulusHex, 16, 0)
        };
    });

    function read(data, overrides = {}) {
        const packet = new api.Packet(undefined, Uint8Array.from(data).buffer);
        return new api.Js5MasterIndex({ ...key, ...overrides, packet });
    }

    test('accepts both positive RSA encodings and preserves the archive metadata', () => {
        for (const [data, version] of [
            [plain, 859],
            [padded, 863]
        ]) {
            const index = read(data);
            assert.equal(index.getArchiveCount(), 1);
            const entry = index.getArchive(0);
            assert.deepEqual([entry.checksum, entry.version, entry.groupCount, entry.diskSize], [-7135, version, 32, 8192]);
            assert.deepEqual(Buffer.from(entry.digest.getData()), data.subarray(22, signatureStart));
        }
    });

    test('rejects the wrong verification key or a partial key', () => {
        assert.throws(() => read(plain, { exponent: api.BigInt.str2bigInt('03', 16, 0) }));
        assert.throws(() => read(plain, { exponent: null }));
        assert.throws(() => read(plain, { modulus: null }));
    });

    test('the provider verifies socket and HTTP master indexes before updating archive state', async () => {
        // Failed worker messages surface on service() and stop that provider instance.
        for (const http of [false, true]) {
            const { api, context } = await loadClient('src', 'boot.ts');
            const { Js5ResourceProvider: provider, Js5WorkerMessageType: message } = api;
            const worker = { postMessage() {} };
            api.Js5WorkerFactory.member3900 = () => worker;
            api.WebGLSupportQuery.isFileSystemSupported = () => false;
            api.WebGLSupportQuery.isIndexedDBSupported = () => true;
            context.indexedDB = { open: () => ({}) };
            const archives = new api.Js5ArchiveSet();
            const archive = archives.add(new api.Js5ArchiveSettings(0, 0, false, 1, true));
            provider.init('cache', 'ws://test/', 'http://test', { id: 2 }, new ArrayBuffer(0), 1, archives, { code: 'en' }, key);
            const deliver = (messageType, bytes) => worker.onmessage({ data: { messageType, member2763: Uint8Array.from(bytes).buffer } });
            provider.service();
            if (http) {
                deliver(message.MASTER_INDEX, padded);
                provider.service();
                assert.equal(provider.archiveChecksum(0), -7135);
                assert.equal(archive.isHttpReady(), false);
                deliver(message.HTTP_MASTER_INDEX, padded);
                provider.service();
                assert.equal(archive.isHttpReady(), true);
                provider.resetHttpMasterIndex();
                provider.service();
            }
            const edited = Buffer.from(padded);
            edited[6] ^= 1; // changing the checksum would disable HTTP or install a bad socket index
            deliver(http ? message.HTTP_MASTER_INDEX : message.MASTER_INDEX, edited);
            assert.throws(() => provider.service(), /signature/i);
            assert.equal(provider.indexReady(), http);
            assert.equal(archive.isHttpReady(), http);
        }
    });

    test('rejects changes to archive metadata, digest or signature, and a signed wrong marker', () => {
        for (const offset of [6, 10, 14, 18, signatureStart - 1, plain.length - 1]) {
            const edited = Buffer.from(plain);
            edited[offset] ^= 1;
            assert.throws(() => read(edited), 'Changed byte ' + offset);
        }
        assert.throws(() => read(wrongMarker));
    });

    test('requires the signature and rejects malformed leading sign bytes', () => {
        assert.throws(() => read(replaceSignature(plain, Buffer.alloc(0))));
        assert.throws(() => read(replaceSignature(plain, plain.subarray(signatureStart + 1))));
        const redundantZero = Buffer.concat([Buffer.of(0), plain.subarray(signatureStart)]);
        assert.throws(() => read(replaceSignature(plain, redundantZero)));
        const doubledZero = Buffer.concat([Buffer.of(0), padded.subarray(signatureStart)]);
        assert.throws(() => read(replaceSignature(padded, doubledZero)));
    });

    test('requires a complete uncompressed container and an exact declared length', () => {
        for (const size of [0, 4, 5, signatureStart - 1, plain.length - 1]) {
            assert.throws(() => read(plain.subarray(0, size)));
        }
        for (const offset of [0, 4, 5]) {
            const edited = Buffer.from(plain);
            edited[offset] ^= 1;
            assert.throws(() => read(edited), 'Changed header byte ' + offset);
        }
        assert.throws(() => read(Buffer.concat([plain, Buffer.of(0)])));
    });
});
