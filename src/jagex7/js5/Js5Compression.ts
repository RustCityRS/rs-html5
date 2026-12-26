import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

// 822 obf: bootstrap.qk.d
// 822 obf: bootstrap.qk
export class Js5Compression {
    // 822 obf: bootstrap.qk.e
    static readonly #field_5251 = false;

    // 822 obf: bootstrap.qk.h
    static readonly #field_5252 = 0;

    // 822 obf: bootstrap.qk.g
    static readonly #field_5253 = 1;

    // 822 obf: bootstrap.qk.c
    static readonly #field_5254 = 2;

    // 822 obf: bootstrap.qk.b
    static readonly #field_5255 = 3;

    private constructor() {}

    // 822 obf: bootstrap.qk._ech
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_5252;

    // 822 obf: bootstrap.qk._eci
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_5253;

    // 822 obf: bootstrap.qk._eck
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_5254;

    // 822 obf: bootstrap.qk._ecl
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_5255;

    // 822 obf: bootstrap.qk._ecm
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_5252) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_5255) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_5253) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_5254) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
