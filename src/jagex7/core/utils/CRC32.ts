import type { Packet } from '../../bytepacking/Packet';

// 783 obf: bootstrap.hp.g
const field_4405 = new Array<number>(256);
// 783 obf: bootstrap.hp.f
const field_4406 = 0xedb88320;
// 783 obf: bootstrap.hp.e
let field_4407 = 0;
let field_4408 = 0;
let field_4409 = 0;
for (field_4408 = 0; field_4408 < 256; field_4408++) {
    field_4407 = field_4408;
    for (field_4409 = 0; field_4409 < 8; field_4409++) {
        if ((field_4407 & 1) === 1) {
            field_4407 = (field_4407 >>> 1) ^ field_4406;
        } else {
            field_4407 >>>= 1;
        }
    }
    field_4405[field_4408] = field_4407;
}
// 783 obf: bootstrap.hp.d
// 783 obf: bootstrap.hp
export class CRC32 {
    private constructor() {}

    // 783 obf: bootstrap.hp.b
    // 783 obf: bootstrap.hp._vum
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_4405[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
