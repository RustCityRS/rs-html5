import type { Packet } from '../../bytepacking/Packet';

// 780 obf: bootstrap.byp.f
const field_4453 = new Array<number>(256);
// 780 obf: bootstrap.byp.c
const field_4454 = 0xedb88320;
// 780 obf: bootstrap.byp.e
let field_4455 = 0;
let field_4456 = 0;
let field_4457 = 0;
for (field_4456 = 0; field_4456 < 256; field_4456++) {
    field_4455 = field_4456;
    for (field_4457 = 0; field_4457 < 8; field_4457++) {
        if ((field_4455 & 1) === 1) {
            field_4455 = (field_4455 >>> 1) ^ field_4454;
        } else {
            field_4455 >>>= 1;
        }
    }
    field_4453[field_4456] = field_4455;
}
// 780 obf: bootstrap.byp.d
// 780 obf: bootstrap.byp
export class CRC32 {
    private constructor() {}

    // 780 obf: bootstrap.byp.a
    // 780 obf: bootstrap.byp._vtn
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_4453[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
