import type { Packet } from '../../bytepacking/Packet';

// 858 obf: h.gjh.g
const field_8309 = new Array<number>(256);
// 858 obf: h.gjh.c
const field_8310 = 0xedb88320;
// 858 obf: h.gjh.f
let field_8311 = 0;
let field_8312 = 0;
let field_8313 = 0;
for (field_8312 = 0; field_8312 < 256; field_8312++) {
    field_8311 = field_8312;
    for (field_8313 = 0; field_8313 < 8; field_8313++) {
        if ((field_8311 & 1) === 1) {
            field_8311 = (field_8311 >>> 1) ^ field_8310;
        } else {
            field_8311 >>>= 1;
        }
    }
    field_8309[field_8312] = field_8311;
}
// 858 obf: h.gjh.e
// 858 obf: h.gjh
export class CRC32 {
    private constructor() {}

    // 858 obf: h.gjh.a
    // 858 obf: h.gjh._sdr
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_8309[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
