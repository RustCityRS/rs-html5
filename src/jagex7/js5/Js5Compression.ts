import { Packet } from '../bytepacking/Packet';
import { Bz2Decoder } from './compression/Bz2Decoder';
import { Inflater } from './compression/Inflater';
import { decompressLzma } from './compression/LzmaDecoder';

// 855 obf: bootstrap.sz.d
// 855 obf: bootstrap.sz
export class Js5Compression {
    // 855 obf: bootstrap.sz.g
    static readonly #field_5360 = false;

    // 855 obf: bootstrap.sz.h
    static readonly #field_5361 = 0;

    // 855 obf: bootstrap.sz.e
    static readonly #field_5362 = 1;

    // 855 obf: bootstrap.sz.c
    static readonly #field_5363 = 2;

    // 855 obf: bootstrap.sz.b
    static readonly #field_5364 = 3;

    private constructor() {}

    // 855 obf: bootstrap.sz._dzc
    static readonly COMPRESSION_NONE: number = Js5Compression.#field_5361;

    // 855 obf: bootstrap.sz._dze
    static readonly COMPRESSION_BZIP: number = Js5Compression.#field_5362;

    // 855 obf: bootstrap.sz._dzf
    static readonly COMPRESSION_GZIP: number = Js5Compression.#field_5363;

    // 855 obf: bootstrap.sz._dzh
    static readonly COMPRESSION_LZMA: number = Js5Compression.#field_5364;

    // 855 obf: bootstrap.sz._dzj
    static decompress(arg0: Packet): Packet | ArrayBuffer {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = arg0.g4s();
        if (var1 === Js5Compression.#field_5361) {
            const var3: Packet | ArrayBuffer = Packet(var2);
            var3.pArrayBuffer(arg0.getData(), arg0.getPos(), var2);
            return var3;
        } else {
            const var4 = arg0.g4s();
            if (var1 === Js5Compression.#field_5364) {
                if (var2 < 0 || var2 > arg0.getRemaining()) {
                    throw new Error('Invalid LZMA container length');
                }
                const payload = new Uint8Array(arg0.getData(), arg0.getPos(), var2);
                return Packet(undefined, decompressLzma(payload, var4));
            }
            const var5: Packet | ArrayBuffer = new ArrayBuffer(var4);
            if (var1 === Js5Compression.#field_5362) {
                Bz2Decoder.decompress(var5, var4, arg0.getData(), var2, 9);
            } else if (var1 === Js5Compression.#field_5363) {
                Inflater.inflate(var5, arg0.getData(), 9);
            }

            return Packet(undefined, var5);
        }
    }
}
