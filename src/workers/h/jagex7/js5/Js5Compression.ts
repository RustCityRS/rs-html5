import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 831 obf: h.byu.e
// 831 obf: h.byu
export class Js5Compression {
    // 831 obf: h.byu.g
    static readonly #field_10068 = false;

    // 831 obf: h.byu.d
    static readonly #field_10069 = 0;

    // 831 obf: h.byu.c
    static readonly #field_10070 = 1;

    // 831 obf: h.byu.b
    static readonly #field_10071 = 2;

    // 831 obf: h.byu.a
    static readonly #field_10072 = 3;

    private constructor() {}

    // 831 obf: h.byu._ecm
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_10069;

    // 831 obf: h.byu._ecn
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_10070;

    // 831 obf: h.byu._ecp
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_10071;

    // 831 obf: h.byu._ecq
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_10072;

    // 831 obf: h.byu._ecr
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_10069) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_10072) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_10070) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_10071) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
