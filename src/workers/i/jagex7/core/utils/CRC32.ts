import type { Packet } from '../../bytepacking/Packet';

// 855 obf: i.bre.h
const field_9946 = new Array<number>(256);
// 855 obf: i.bre.c
const field_9947 = 0xedb88320;
// 855 obf: i.bre.g
let field_9948 = 0;
let field_9949 = 0;
let field_9950 = 0;
for (field_9949 = 0; field_9949 < 256; field_9949++) {
    field_9948 = field_9949;
    for (field_9950 = 0; field_9950 < 8; field_9950++) {
        if ((field_9948 & 1) === 1) {
            field_9948 = (field_9948 >>> 1) ^ field_9947;
        } else {
            field_9948 >>>= 1;
        }
    }
    field_9946[field_9949] = field_9948;
}
// 855 obf: i.bre.e
// 855 obf: i.bre
export class CRC32 {
    private constructor() {}

    // 855 obf: i.bre.a
    // 855 obf: i.bre._xoq
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_9946[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
