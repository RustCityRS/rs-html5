import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 854 obf: h.bmx.d
// 854 obf: h.bmx
export class Js5Compression {
    // 854 obf: h.bmx.e
    static readonly #field_10004 = false;

    // 854 obf: h.bmx.c
    static readonly #field_10005 = 0;

    // 854 obf: h.bmx.b
    static readonly #field_10006 = 1;

    // 854 obf: h.bmx.a
    static readonly #field_10007 = 2;

    // 854 obf: h.bmx.h
    static readonly #field_10008 = 3;

    private constructor() {}

    // 854 obf: h.bmx._dzu
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_10005;

    // 854 obf: h.bmx._dzv
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_10006;

    // 854 obf: h.bmx._dzw
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_10007;

    // 854 obf: h.bmx._dzy
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_10008;

    // 854 obf: h.bmx._dzz
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_10005) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_10008) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_10006) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_10007) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
