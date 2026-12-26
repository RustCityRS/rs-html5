import type { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.ve.g
const field_3484 = new Array<number>(256);
// 858 obf: bootstrap.ve.b
const field_3485 = 0xedb88320;
// 858 obf: bootstrap.ve.e
let field_3486 = 0;
let field_3487 = 0;
let field_3488 = 0;
for (field_3487 = 0; field_3487 < 256; field_3487++) {
    field_3486 = field_3487;
    for (field_3488 = 0; field_3488 < 8; field_3488++) {
        if ((field_3486 & 1) === 1) {
            field_3486 = (field_3486 >>> 1) ^ field_3485;
        } else {
            field_3486 >>>= 1;
        }
    }
    field_3484[field_3487] = field_3486;
}
// 858 obf: bootstrap.ve.d
// 858 obf: bootstrap.ve
export class CRC32 {
    private constructor() {}

    // 858 obf: bootstrap.ve.h
    // 858 obf: bootstrap.ve._xnt
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_3484[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
