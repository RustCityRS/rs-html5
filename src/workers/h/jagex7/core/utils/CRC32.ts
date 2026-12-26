import type { Packet } from '../../bytepacking/Packet';

// 783 obf: h.oo.h
const field_9703 = new Array<number>(256);
// 783 obf: h.oo.c
const field_9704 = 0xedb88320;
// 783 obf: h.oo.g
let field_9705 = 0;
let field_9706 = 0;
let field_9707 = 0;
for (field_9706 = 0; field_9706 < 256; field_9706++) {
    field_9705 = field_9706;
    for (field_9707 = 0; field_9707 < 8; field_9707++) {
        if ((field_9705 & 1) === 1) {
            field_9705 = (field_9705 >>> 1) ^ field_9704;
        } else {
            field_9705 >>>= 1;
        }
    }
    field_9703[field_9706] = field_9705;
}
// 783 obf: h.oo.d
// 783 obf: h.oo
export class CRC32 {
    private constructor() {}

    // 783 obf: h.oo.a
    // 783 obf: h.oo._wzu
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_9703[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
