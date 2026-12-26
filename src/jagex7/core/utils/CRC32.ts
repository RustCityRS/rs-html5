import type { Packet } from '../../bytepacking/Packet';

// 822 obf: bootstrap.oo.h
const field_5261 = new Array<number>(256);
// 822 obf: bootstrap.oo.c
const field_5262 = 0xedb88320;
// 822 obf: bootstrap.oo.g
let field_5263 = 0;
let field_5264 = 0;
let field_5265 = 0;
for (field_5264 = 0; field_5264 < 256; field_5264++) {
    field_5263 = field_5264;
    for (field_5265 = 0; field_5265 < 8; field_5265++) {
        if ((field_5263 & 1) === 1) {
            field_5263 = (field_5263 >>> 1) ^ field_5262;
        } else {
            field_5263 >>>= 1;
        }
    }
    field_5261[field_5264] = field_5263;
}
// 822 obf: bootstrap.oo.d
// 822 obf: bootstrap.oo
export class CRC32 {
    private constructor() {}

    // 822 obf: bootstrap.oo.a
    // 822 obf: bootstrap.oo._wzu
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_5261[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
