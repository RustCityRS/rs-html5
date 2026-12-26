import type { Packet } from '../../bytepacking/Packet';

// 831 obf: h.kh.h
const field_10074 = new Array<number>(256);
// 831 obf: h.kh.g
const field_10075 = 0xedb88320;
// 831 obf: h.kh.e
let field_10076 = 0;
let field_10077 = 0;
let field_10078 = 0;
for (field_10077 = 0; field_10077 < 256; field_10077++) {
    field_10076 = field_10077;
    for (field_10078 = 0; field_10078 < 8; field_10078++) {
        if ((field_10076 & 1) === 1) {
            field_10076 = (field_10076 >>> 1) ^ field_10075;
        } else {
            field_10076 >>>= 1;
        }
    }
    field_10074[field_10077] = field_10076;
}
// 831 obf: h.kh.d
// 831 obf: h.kh
export class CRC32 {
    private constructor() {}

    // 831 obf: h.kh.c
    // 831 obf: h.kh._xkg
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_10074[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
