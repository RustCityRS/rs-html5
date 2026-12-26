import type { Packet } from '../../bytepacking/Packet';

// 780 obf: i.oo.h
const field_9676 = new Array<number>(256);
// 780 obf: i.oo.c
const field_9677 = 0xedb88320;
// 780 obf: i.oo.g
let field_9678 = 0;
let field_9679 = 0;
let field_9680 = 0;
for (field_9679 = 0; field_9679 < 256; field_9679++) {
    field_9678 = field_9679;
    for (field_9680 = 0; field_9680 < 8; field_9680++) {
        if ((field_9678 & 1) === 1) {
            field_9678 = (field_9678 >>> 1) ^ field_9677;
        } else {
            field_9678 >>>= 1;
        }
    }
    field_9676[field_9679] = field_9678;
}
// 780 obf: i.oo.d
// 780 obf: i.oo
export class CRC32 {
    private constructor() {}

    // 780 obf: i.oo.a
    // 780 obf: i.oo._wzu
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_9676[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
