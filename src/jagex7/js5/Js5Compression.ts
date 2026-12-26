import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

// 831 obf: bootstrap.byu.e
// 831 obf: bootstrap.byu
export class Js5Compression {
    // 831 obf: bootstrap.byu.g
    static readonly #field_5244 = false;

    // 831 obf: bootstrap.byu.d
    static readonly #field_5245 = 0;

    // 831 obf: bootstrap.byu.c
    static readonly #field_5246 = 1;

    // 831 obf: bootstrap.byu.b
    static readonly #field_5247 = 2;

    // 831 obf: bootstrap.byu.a
    static readonly #field_5248 = 3;

    private constructor() {}

    // 831 obf: bootstrap.byu._ecm
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_5245;

    // 831 obf: bootstrap.byu._ecn
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_5246;

    // 831 obf: bootstrap.byu._ecp
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_5247;

    // 831 obf: bootstrap.byu._ecq
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_5248;

    // 831 obf: bootstrap.byu._ecr
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_5245) {
            const var3: Packet | ArrayBuffer = new Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_5248) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return new Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_5246) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_5247) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return new Packet(undefined, var5);
        }
    }
}
