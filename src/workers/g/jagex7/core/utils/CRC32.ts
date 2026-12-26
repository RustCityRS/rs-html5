import type { Packet } from '../../bytepacking/Packet';

// 789 obf: g.oo.h
const field_9816 = new Array<number>(256);
// 789 obf: g.oo.c
const field_9817 = 0xedb88320;
// 789 obf: g.oo.g
let field_9818 = 0;
let field_9819 = 0;
let field_9820 = 0;
for (field_9819 = 0; field_9819 < 256; field_9819++) {
    field_9818 = field_9819;
    for (field_9820 = 0; field_9820 < 8; field_9820++) {
        if ((field_9818 & 1) === 1) {
            field_9818 = (field_9818 >>> 1) ^ field_9817;
        } else {
            field_9818 >>>= 1;
        }
    }
    field_9816[field_9819] = field_9818;
}
// 789 obf: g.oo.d
// 789 obf: g.oo
export class CRC32 {
    private constructor() {}

    // 789 obf: g.oo.a
    // 789 obf: g.oo._wzu
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_9816[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
