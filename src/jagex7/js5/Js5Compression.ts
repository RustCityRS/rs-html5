import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

// 854 obf: bootstrap.bmx.d
// 854 obf: bootstrap.bmx
export class Js5Compression {
    // 854 obf: bootstrap.bmx.e
    static readonly #field_4396 = false;

    // 854 obf: bootstrap.bmx.c
    static readonly #field_4397 = 0;

    // 854 obf: bootstrap.bmx.b
    static readonly #field_4398 = 1;

    // 854 obf: bootstrap.bmx.a
    static readonly #field_4399 = 2;

    // 854 obf: bootstrap.bmx.h
    static readonly #field_4400 = 3;

    private constructor() {}

    // 854 obf: bootstrap.bmx._dzu
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_4397;

    // 854 obf: bootstrap.bmx._dzv
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_4398;

    // 854 obf: bootstrap.bmx._dzw
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_4399;

    // 854 obf: bootstrap.bmx._dzy
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_4400;

    // 854 obf: bootstrap.bmx._dzz
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_4397) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_4400) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_4398) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_4399) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
