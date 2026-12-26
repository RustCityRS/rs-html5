import type { Packet } from '../../bytepacking/Packet';

// 854 obf: h.ni.g
const field_10011 = new Array<number>(256);
// 854 obf: h.ni.b
const field_10012 = 0xedb88320;
// 854 obf: h.ni.e
let field_10013 = 0;
let field_10014 = 0;
let field_10015 = 0;
for (field_10014 = 0; field_10014 < 256; field_10014++) {
    field_10013 = field_10014;
    for (field_10015 = 0; field_10015 < 8; field_10015++) {
        if ((field_10013 & 1) === 1) {
            field_10013 = (field_10013 >>> 1) ^ field_10012;
        } else {
            field_10013 >>>= 1;
        }
    }
    field_10011[field_10014] = field_10013;
}
// 854 obf: h.ni.d
// 854 obf: h.ni
export class CRC32 {
    private constructor() {}

    // 854 obf: h.ni.a
    // 854 obf: h.ni._xoi
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_10011[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
