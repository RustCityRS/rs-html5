// Whirlpool 3.0 (Barreto and Rijmen), as used by the JS5 cache protocol.
// Each 64-bit word is stored as a pair of big-endian 32-bit halves.
// prettier-ignore
const S_BOX = Uint8Array.of(
    0x18, 0x23, 0xc6, 0xe8, 0x87, 0xb8, 0x01, 0x4f, 0x36, 0xa6, 0xd2, 0xf5, 0x79, 0x6f, 0x91, 0x52,
    0x60, 0xbc, 0x9b, 0x8e, 0xa3, 0x0c, 0x7b, 0x35, 0x1d, 0xe0, 0xd7, 0xc2, 0x2e, 0x4b, 0xfe, 0x57,
    0x15, 0x77, 0x37, 0xe5, 0x9f, 0xf0, 0x4a, 0xda, 0x58, 0xc9, 0x29, 0x0a, 0xb1, 0xa0, 0x6b, 0x85,
    0xbd, 0x5d, 0x10, 0xf4, 0xcb, 0x3e, 0x05, 0x67, 0xe4, 0x27, 0x41, 0x8b, 0xa7, 0x7d, 0x95, 0xd8,
    0xfb, 0xee, 0x7c, 0x66, 0xdd, 0x17, 0x47, 0x9e, 0xca, 0x2d, 0xbf, 0x07, 0xad, 0x5a, 0x83, 0x33,
    0x63, 0x02, 0xaa, 0x71, 0xc8, 0x19, 0x49, 0xd9, 0xf2, 0xe3, 0x5b, 0x88, 0x9a, 0x26, 0x32, 0xb0,
    0xe9, 0x0f, 0xd5, 0x80, 0xbe, 0xcd, 0x34, 0x48, 0xff, 0x7a, 0x90, 0x5f, 0x20, 0x68, 0x1a, 0xae,
    0xb4, 0x54, 0x93, 0x22, 0x64, 0xf1, 0x73, 0x12, 0x40, 0x08, 0xc3, 0xec, 0xdb, 0xa1, 0x8d, 0x3d,
    0x97, 0x00, 0xcf, 0x2b, 0x76, 0x82, 0xd6, 0x1b, 0xb5, 0xaf, 0x6a, 0x50, 0x45, 0xf3, 0x30, 0xef,
    0x3f, 0x55, 0xa2, 0xea, 0x65, 0xba, 0x2f, 0xc0, 0xde, 0x1c, 0xfd, 0x4d, 0x92, 0x75, 0x06, 0x8a,
    0xb2, 0xe6, 0x0e, 0x1f, 0x62, 0xd4, 0xa8, 0x96, 0xf9, 0xc5, 0x25, 0x59, 0x84, 0x72, 0x39, 0x4c,
    0x5e, 0x78, 0x38, 0x8c, 0xd1, 0xa5, 0xe2, 0x61, 0xb3, 0x21, 0x9c, 0x1e, 0x43, 0xc7, 0xfc, 0x04,
    0x51, 0x99, 0x6d, 0x0d, 0xfa, 0xdf, 0x7e, 0x24, 0x3b, 0xab, 0xce, 0x11, 0x8f, 0x4e, 0xb7, 0xeb,
    0x3c, 0x81, 0x94, 0xf7, 0xb9, 0x13, 0x2c, 0xd3, 0xe7, 0x6e, 0xc4, 0x03, 0x56, 0x44, 0x7f, 0xa9,
    0x2a, 0xbb, 0xc1, 0x53, 0xdc, 0x0b, 0x9d, 0x6c, 0x31, 0x74, 0xf6, 0x46, 0xac, 0x89, 0x14, 0xe1,
    0x16, 0x3a, 0x69, 0x09, 0x70, 0xb6, 0xd0, 0xed, 0xcc, 0x42, 0x98, 0xa4, 0x28, 0x5c, 0xf8, 0x86
);

const BLOCK_SIZE = 64;
const ROUNDS = 10;
const roundConstants = new DataView(S_BOX.buffer);
const high = new Uint32Array(8 * 256);
const low = new Uint32Array(8 * 256);

function double(value: number): number {
    return (value << 1) ^ (value & 0x80 ? 0x11d : 0);
}

// The eight columns of the diffusion matrix are byte rotations of the first.
for (let var1 = 0; var1 < 256; var1++) {
    const var2 = S_BOX[var1];
    const x2 = double(var2);
    const x4 = double(x2);
    const x8 = double(x4);
    let hi = (var2 << 24) | (var2 << 16) | (x4 << 8) | var2;
    let lo = (x8 << 24) | ((x4 ^ var2) << 16) | (x2 << 8) | (x8 ^ var2);
    for (let row = 0; row < 8; row++) {
        const index = row * 256 + var1;
        high[index] = hi;
        low[index] = lo;
        const nextHi = (hi >>> 8) | (lo << 24);
        lo = (lo >>> 8) | (hi << 24);
        hi = nextHi;
    }
}

function transform(input: Uint32Array, output: Uint32Array): void {
    for (let column = 0; column < 8; column++) {
        let hi = 0;
        let lo = 0;
        for (let row = 0; row < 8; row++) {
            const word = input[((column - row) & 7) * 2 + (row >>> 2)];
            const index = row * 256 + ((word >>> (24 - (row & 3) * 8)) & 255);
            hi ^= high[index];
            lo ^= low[index];
        }
        output[2 * column] = hi;
        output[2 * column + 1] = lo;
    }
}

/** Hash the provided byte range, excluding any JS5 transport framing. */
export function whirlpool(bytes: Uint8Array): Uint8Array {
    // Whirlpool reserves the last 256 bits for the bit count.
    const padded = new Uint8Array(Math.ceil((bytes.length + 33) / BLOCK_SIZE) * BLOCK_SIZE);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    // In the classic script, BigInt is the client's RSA library. Write the
    // bit count as two big-endian words without calling the native BigInt.
    const bits = bytes.length * 8;
    view.setUint32(padded.length - 8, Math.floor(bits / 0x100000000));
    view.setUint32(padded.length - 4, bits);

    const hash = new Uint32Array(16);
    const block = new Uint32Array(16);
    let key = new Uint32Array(16);
    const state = new Uint32Array(16);
    let temp = new Uint32Array(16);
    for (let offset = 0; offset < padded.length; offset += BLOCK_SIZE) {
        key.set(hash);
        for (let i = 0; i < block.length; i++) {
            block[i] = view.getUint32(offset + i * 4);
            state[i] = block[i] ^ key[i];
        }
        for (let round = 0; round < ROUNDS; round++) {
            transform(key, temp);
            temp[0] ^= roundConstants.getUint32(round * 8);
            temp[1] ^= roundConstants.getUint32(round * 8 + 4);
            [key, temp] = [temp, key];

            transform(state, temp);
            for (let i = 0; i < state.length; i++) {
                state[i] = temp[i] ^ key[i];
            }
        }
        for (let i = 0; i < hash.length; i++) {
            hash[i] ^= state[i] ^ block[i];
        }
    }

    const digest = new Uint8Array(BLOCK_SIZE);
    const output = new DataView(digest.buffer);
    for (let i = 0; i < hash.length; i++) {
        output.setUint32(i * 4, hash[i]);
    }
    return digest;
}

/** Only archives with a digest column carry a per-group hash. */
export function verifyJs5Digest(bytes: Uint8Array, expected?: Uint8Array): boolean {
    if (expected === undefined) {
        return true;
    }
    return expected.length === BLOCK_SIZE && whirlpool(bytes).every((byte, index) => byte === expected[index]);
}

interface Js5Rsa {
    str2bigInt(value: string, radix: number, minSize: number): number[];

    bigInt2str(value: number[], radix: number): string;

    powMod(value: number[], exponent: number[], modulus: number[]): number[];
}

function js5Hex(bytes: Uint8Array): string {
    let hex = '';
    for (const byte of bytes) {
        hex += byte.toString(16).padStart(2, '0');
    }
    return hex;
}

/** Verify the signed JS5 container before it can update any archive state. */
export function verifyJs5MasterSignature(bytes: Uint8Array, end: number, exponent: number[], modulus: number[], rsa: Js5Rsa): void {
    const header = 5;
    if (new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(1) !== bytes.length - header) {
        throw new Error('Invalid signed JS5 master index length');
    }
    if (!exponent?.length || !modulus?.length || !(exponent[0] & 1) || !(modulus[0] & 1)) {
        throw new Error('Invalid JS5 public key');
    }
    const limit = rsa.bigInt2str(modulus, 16).toLowerCase();
    if (limit.length <= BLOCK_SIZE * 2 || rsa.bigInt2str(exponent, 16) === '1') {
        throw new Error('Invalid JS5 public key');
    }

    // A leading zero may encode the sign of a positive integer with bit 7 set.
    let signature = bytes.subarray(end);
    if (signature[0] === 0) {
        if (!(signature[1] & 0x80)) {
            throw new Error('Invalid JS5 signature padding');
        }
        signature = signature.subarray(1);
    }
    if (!signature.length || signature.length > Math.ceil(limit.length / 2)) {
        throw new Error('Invalid JS5 signature length');
    }
    const value = js5Hex(signature).replace(/^0/, '');
    if (value.length > limit.length || (value.length === limit.length && value >= limit)) {
        throw new Error('Invalid JS5 signature value');
    }
    const verified = rsa.powMod(rsa.str2bigInt(value, 16, 0), exponent, modulus);
    // BigInt prints 0x0a without its leading zero. Only the count and archive
    // records are covered by the Whirlpool digest after the marker.
    const expected = 'a' + js5Hex(whirlpool(bytes.subarray(header, end)));
    if (rsa.bigInt2str(verified, 16).toLowerCase() !== expected) {
        throw new Error('JS5 master index signature mismatch');
    }
}
