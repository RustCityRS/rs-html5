// 858 bootstrap.bmp (module 350)
import { Packet } from '../../bytepacking/Packet';
import { BigInt as RsaInteger } from '../../math/BigInt';
import { whirlpool } from './Whirlpool';

export interface Js5PublicKey {
    exponent: number[];
    modulus: number[];
}

interface MasterIndexSource {
    exponent: number[] | null;
    modulus: number[] | null;
    packet: Packet;
}

export interface ArchiveMetadata {
    readonly checksum: number;
    readonly version: number;
    readonly groupCount: number;
    readonly diskSize: number;
    readonly digest: Packet;
}

const CONTAINER_HEADER = 5;
const DIGEST_SIZE = 64;
const ENTRY_SIZE = 4 * 4 + DIGEST_SIZE;

function hex(bytes: Uint8Array): string {
    let value = '';
    for (const byte of bytes) {
        value += byte.toString(16).padStart(2, '0');
    }
    return value;
}

/** JS5 signs the count and archive records. The container header and signature are excluded. */
function verifySignature(bytes: Uint8Array, end: number, exponent: number[], modulus: number[]): void {
    if (!exponent.length || !modulus.length || !(exponent[0] & 1) || !(modulus[0] & 1)) {
        throw new Error('Invalid JS5 public key');
    }
    const modulusHex = RsaInteger.bigInt2str(modulus, 16).toLowerCase();
    const exponentHex = RsaInteger.bigInt2str(exponent, 16);
    if (exponentHex === '1' || modulusHex.length <= DIGEST_SIZE * 2) {
        throw new Error('Invalid JS5 public key');
    }

    // Shrine encodes a positive big-endian integer, with a sign byte when needed.
    let signature = bytes.subarray(end);
    if (signature[0] === 0) {
        if (!(signature[1] & 0x80)) {
            throw new Error('Invalid JS5 signature padding');
        }
        signature = signature.subarray(1);
    }
    if (!signature.length || signature.length > Math.ceil(modulusHex.length / 2)) {
        throw new Error('Invalid JS5 signature length');
    }
    const encoded = hex(signature).replace(/^0/, '');
    if (encoded.length > modulusHex.length || (encoded.length === modulusHex.length && encoded >= modulusHex)) {
        throw new Error('Invalid JS5 signature value');
    }
    const value = RsaInteger.str2bigInt(encoded, 16, 0);
    const verified = RsaInteger.powMod(value, exponent, modulus);
    // The protocol's signed block is exactly 0x0a followed by the 64-byte Whirlpool digest.
    const expected = 'a' + hex(whirlpool(bytes.subarray(CONTAINER_HEADER, end)));
    if (RsaInteger.bigInt2str(verified, 16).toLowerCase() !== expected) {
        throw new Error('JS5 master index signature mismatch');
    }
}

/** Both JS5 transports in the HTML5 client read an uncompressed master index. */
export class Js5MasterIndex {
    private readonly archives: ArchiveMetadata[] = [];

    constructor({ exponent, modulus, packet }: MasterIndexSource) {
        if (exponent === undefined || modulus === undefined || packet === undefined) {
            throw new Error('1352 ');
        }
        if (packet.getSize() <= CONTAINER_HEADER) {
            throw new Error('Truncated JS5 master index');
        }
        const bytes = packet.getArray();
        if (bytes[0] !== 0) {
            throw new Error('Expected uncompressed JS5 master index');
        }
        packet.setPos(CONTAINER_HEADER);
        const count = packet.g1();
        const end = packet.getPos() + count * ENTRY_SIZE;
        if (packet.getSize() < end) {
            throw new Error('Truncated JS5 master index');
        }
        if (exponent !== null || modulus !== null) {
            if (!exponent || !modulus) {
                throw new Error('Incomplete JS5 public key');
            }
            if (new DataView(packet.getData()).getUint32(1) !== bytes.length - CONTAINER_HEADER) {
                throw new Error('Invalid signed JS5 master index length');
            }
            verifySignature(bytes, end, exponent, modulus);
        }
        for (let id = 0; id < count; id++) {
            packet.setPos(CONTAINER_HEADER + 1 + id * ENTRY_SIZE);
            const checksum = packet.g4s();
            const version = packet.g4s();
            const groupCount = packet.g4();
            const diskSize = packet.g4();
            const digest = new Packet(DIGEST_SIZE);
            digest.pArrayBuffer(packet.getData(), packet.getPos(), DIGEST_SIZE);
            this.archives.push({ checksum, version, groupCount, diskSize, digest });
        }
    }

    getArchiveCount(): number {
        return this.archives.length;
    }

    getArchive(id: number): ArchiveMetadata | undefined {
        return this.archives[id];
    }
}
