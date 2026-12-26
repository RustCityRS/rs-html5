import type { Packet } from '../../bytepacking/Packet';

// 855 obf: bootstrap.bre.h
const field_5286 = new Array<number>(256);
// 855 obf: bootstrap.bre.c
const field_5287 = 0xedb88320;
// 855 obf: bootstrap.bre.g
let field_5288 = 0;
let field_5289 = 0;
let field_5290 = 0;
for (field_5289 = 0; field_5289 < 256; field_5289++) {
    field_5288 = field_5289;
    for (field_5290 = 0; field_5290 < 8; field_5290++) {
        if ((field_5288 & 1) === 1) {
            field_5288 = (field_5288 >>> 1) ^ field_5287;
        } else {
            field_5288 >>>= 1;
        }
    }
    field_5286[field_5289] = field_5288;
}
// 855 obf: bootstrap.bre.e
// 855 obf: bootstrap.bre
export class CRC32 {
    private constructor() {}

    // 855 obf: bootstrap.bre.a
    // 855 obf: bootstrap.bre._xoq
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_5286[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
