import type { Packet } from '../../bytepacking/Packet';

// 831 obf: bootstrap.kh.h
const field_5250 = new Array<number>(256);
// 831 obf: bootstrap.kh.g
const field_5251 = 0xedb88320;
// 831 obf: bootstrap.kh.e
let field_5252 = 0;
let field_5253 = 0;
let field_5254 = 0;
for (field_5253 = 0; field_5253 < 256; field_5253++) {
    field_5252 = field_5253;
    for (field_5254 = 0; field_5254 < 8; field_5254++) {
        if ((field_5252 & 1) === 1) {
            field_5252 = (field_5252 >>> 1) ^ field_5251;
        } else {
            field_5252 >>>= 1;
        }
    }
    field_5250[field_5253] = field_5252;
}
// 831 obf: bootstrap.kh.d
// 831 obf: bootstrap.kh
export class CRC32 {
    private constructor() {}

    // 831 obf: bootstrap.kh.c
    // 831 obf: bootstrap.kh._xkg
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_5250[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
