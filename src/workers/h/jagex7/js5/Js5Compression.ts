import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 858 obf: h.gij.c
// 858 obf: h.gij
export class Js5Compression {
    // 858 obf: h.gij.d
    static readonly #field_8303 = false;

    // 858 obf: h.gij.b
    static readonly #field_8304 = 0;

    // 858 obf: h.gij.a
    static readonly #field_8305 = 1;

    // 858 obf: h.gij.g
    static readonly #field_8306 = 2;

    // 858 obf: h.gij.f
    static readonly #field_8307 = 3;

    private constructor() {}

    // 858 obf: h.gij._fqe
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_8304;

    // 858 obf: h.gij._fqg
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_8305;

    // 858 obf: h.gij._fqi
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_8306;

    // 858 obf: h.gij._fqj
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_8307;

    // 858 obf: h.gij._fqk
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_8304) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_8307) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_8305) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_8306) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
