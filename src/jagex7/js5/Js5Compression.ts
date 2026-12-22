// 858 h.gij, bootstrap.byv (module 219)
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

const COMPRESSION_NONE = 0;
const COMPRESSION_BZIP = 1;
const COMPRESSION_GZIP = 2;
const COMPRESSION_LZMA = 3;

/** Read a JS5 container from its first byte, ignoring any local version trailer. */
function decompress(container: Packet): Packet {
    container.setPos(0);
    const type = container.g1();
    const compressedSize = container.g4s();
    if (type === COMPRESSION_NONE) {
        const result = new Packet(compressedSize);
        result.pArrayBuffer(container.getData(), container.getPos(), compressedSize);
        return result;
    }

    const size = container.g4s();
    const offset = container.getPos();
    if (type === COMPRESSION_LZMA) {
        if (compressedSize < 0 || compressedSize > container.getRemaining()) throw new Error('Invalid LZMA container length');
        const payload = new Uint8Array(container.getData(), offset, compressedSize);
        return new Packet(undefined, decompressLzma(payload, size));
    }
    const output = new ArrayBuffer(size);
    switch (type) {
        case COMPRESSION_BZIP:
            Bz2Decoder.decompress(output, size, container.getData(), compressedSize, offset);
            break;
        case COMPRESSION_GZIP:
            Inflater.inflate(output, container.getData(), offset);
            break;
    }
    return new Packet(undefined, output);
}

export const Js5Compression = {
    COMPRESSION_NONE,
    COMPRESSION_BZIP,
    COMPRESSION_GZIP,
    COMPRESSION_LZMA,
    decompress
} as const;
