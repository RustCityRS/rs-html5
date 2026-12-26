import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 822 obf: i.qk.d
// 822 obf: i.qk
export class Js5Compression {
    // 822 obf: i.qk.e
    static readonly #field_10029 = false;

    // 822 obf: i.qk.h
    static readonly #field_10030 = 0;

    // 822 obf: i.qk.g
    static readonly #field_10031 = 1;

    // 822 obf: i.qk.c
    static readonly #field_10032 = 2;

    // 822 obf: i.qk.b
    static readonly #field_10033 = 3;

    private constructor() {}

    // 822 obf: i.qk._ech
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_10030;

    // 822 obf: i.qk._eci
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_10031;

    // 822 obf: i.qk._eck
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_10032;

    // 822 obf: i.qk._ecl
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_10033;

    // 822 obf: i.qk._ecm
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_10030) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_10033) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_10031) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_10032) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
