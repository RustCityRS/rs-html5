import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 789 obf: g.qk.d
// 789 obf: g.qk
export class Js5Compression {
    // 789 obf: g.qk.e
    static readonly #field_9808 = false;

    // 789 obf: g.qk.h
    static readonly #field_9809 = 0;

    // 789 obf: g.qk.g
    static readonly #field_9810 = 1;

    // 789 obf: g.qk.c
    static readonly #field_9811 = 2;

    // 789 obf: g.qk.b
    static readonly #field_9812 = 3;

    private constructor() {}

    // 789 obf: g.qk._ech
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_9809;

    // 789 obf: g.qk._eci
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_9810;

    // 789 obf: g.qk._eck
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_9811;

    // 789 obf: g.qk._ecl
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_9812;

    // 789 obf: g.qk._ecm
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_9809) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_9812) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_9810) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_9811) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
