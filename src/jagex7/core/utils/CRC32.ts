import type { Packet } from '../../bytepacking/Packet';

// 789 obf: bootstrap.buc.e
const field_4952 = new Array<number>(256);
// 789 obf: bootstrap.buc.f
const field_4953 = 0xedb88320;
// 789 obf: bootstrap.buc.d
let field_4954 = 0;
let field_4955 = 0;
let field_4956 = 0;
for (field_4955 = 0; field_4955 < 256; field_4955++) {
    field_4954 = field_4955;
    for (field_4956 = 0; field_4956 < 8; field_4956++) {
        if ((field_4954 & 1) === 1) {
            field_4954 = (field_4954 >>> 1) ^ field_4953;
        } else {
            field_4954 >>>= 1;
        }
    }
    field_4952[field_4955] = field_4954;
}
// 789 obf: bootstrap.buc.c
// 789 obf: bootstrap.buc
export class CRC32 {
    private constructor() {}

    // 789 obf: bootstrap.buc.b
    // 789 obf: bootstrap.buc._wif
    static crc32(arg0: Packet, arg1: number, arg2: number): number {
        let var1 = 0xffffffff;
        arg0.setPos(arg1);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1 = (var1 >>> 8) ^ field_4952[(var1 ^ arg0.g1()) & 255];
        }
        var1 ^= 0xffffffff;
        return var1;
    }
}
