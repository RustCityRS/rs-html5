import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

// 858 obf: bootstrap.byv.d
// 858 obf: bootstrap.byv
export class Js5Compression {
    // 858 obf: bootstrap.byv.e
    static readonly #field_3420 = false;

    // 858 obf: bootstrap.byv.c
    static readonly #field_3421 = 0;

    // 858 obf: bootstrap.byv.a
    static readonly #field_3422 = 1;

    // 858 obf: bootstrap.byv.h
    static readonly #field_3423 = 2;

    // 858 obf: bootstrap.byv.g
    static readonly #field_3424 = 3;

    private constructor() {}

    // 858 obf: bootstrap.byv._dzu
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_3421;

    // 858 obf: bootstrap.byv._dzw
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_3422;

    // 858 obf: bootstrap.byv._dzx
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_3423;

    // 858 obf: bootstrap.byv._dzz
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_3424;

    // 858 obf: bootstrap.byv._eaa
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_3421) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_3424) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_3422) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_3423) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
