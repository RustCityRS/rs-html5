import type { Packet } from '../../bytepacking/Packet';

// 822 obf: i.oo.h
const field_10037 = new Array<number>(256);
// 822 obf: i.oo.c
const field_10038 = 0xedb88320;
// 822 obf: i.oo.g
let field_10039 = 0;
let field_10040 = 0;
let field_10041 = 0;
for (field_10040 = 0; field_10040 < 256; field_10040++) {
    field_10039 = field_10040;
    for (field_10041 = 0; field_10041 < 8; field_10041++) {
        if ((field_10039 & 1) === 1) {
            field_10039 = (field_10039 >>> 1) ^ field_10038;
        } else {
            field_10039 >>>= 1;
        }
    }
    field_10037[field_10040] = field_10039;
}
// 822 obf: i.oo.d
// 822 obf: i.oo
export class CRC32 {
    private constructor() {}

    // 822 obf: i.oo.a
    // 822 obf: i.oo._wzu
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_10037[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
