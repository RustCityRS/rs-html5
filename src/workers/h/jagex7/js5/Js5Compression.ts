import { decompressLzma } from '../../../../jagex7/js5/compression/LzmaDecoder';
import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';

// 783 obf: h.qk.d
// 783 obf: h.qk
export class Js5Compression {
    // 783 obf: h.qk.e
    static readonly #field_9695 = false;

    // 783 obf: h.qk.h
    static readonly #field_9696 = 0;

    // 783 obf: h.qk.g
    static readonly #field_9697 = 1;

    // 783 obf: h.qk.c
    static readonly #field_9698 = 2;

    // 783 obf: h.qk.b
    static readonly #field_9699 = 3;

    private constructor() {}

    // 783 obf: h.qk._ech
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_9696;

    // 783 obf: h.qk._eci
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_9697;

    // 783 obf: h.qk._eck
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_9698;

    // 783 obf: h.qk._ecl
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_9699;

    // 783 obf: h.qk._ecm
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_9696) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_9699) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_9697) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_9698) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
