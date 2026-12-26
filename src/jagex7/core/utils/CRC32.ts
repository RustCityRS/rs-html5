import type { Packet } from '../../bytepacking/Packet';

// 854 obf: bootstrap.ni.g
const field_4851 = new Array<number>(256);
// 854 obf: bootstrap.ni.b
const field_4852 = 0xedb88320;
// 854 obf: bootstrap.ni.e
let field_4853 = 0;
let field_4854 = 0;
let field_4855 = 0;
for (field_4854 = 0; field_4854 < 256; field_4854++) {
    field_4853 = field_4854;
    for (field_4855 = 0; field_4855 < 8; field_4855++) {
        if ((field_4853 & 1) === 1) {
            field_4853 = (field_4853 >>> 1) ^ field_4852;
        } else {
            field_4853 >>>= 1;
        }
    }
    field_4851[field_4854] = field_4853;
}
// 854 obf: bootstrap.ni.d
// 854 obf: bootstrap.ni
export class CRC32 {
    private constructor() {}

    // 854 obf: bootstrap.ni.a
    // 854 obf: bootstrap.ni._xoi
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_4851[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
