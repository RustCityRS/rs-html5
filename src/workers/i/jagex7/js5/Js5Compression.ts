import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 855 obf: i.sz.d
// 855 obf: i.sz
export class Js5Compression {
    // 855 obf: i.sz.g
    static readonly #field_10011 = false;

    // 855 obf: i.sz.h
    static readonly #field_10012 = 0;

    // 855 obf: i.sz.e
    static readonly #field_10013 = 1;

    // 855 obf: i.sz.c
    static readonly #field_10014 = 2;

    // 855 obf: i.sz.b
    static readonly #field_10015 = 3;

    private constructor() {}

    // 855 obf: i.sz._dzc
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_10012;

    // 855 obf: i.sz._dze
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_10013;

    // 855 obf: i.sz._dzf
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_10014;

    // 855 obf: i.sz._dzh
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_10015;

    // 855 obf: i.sz._dzj
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_10012) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_10015) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_10013) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_10014) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
