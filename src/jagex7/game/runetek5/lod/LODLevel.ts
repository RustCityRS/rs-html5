// 780 obf: bootstrap.bwc.b
// 780 obf: bootstrap.bwc
export class LODLevel {
    private constructor() {}

    // 780 obf: bootstrap.bwc._car
    static readonly field_537: number = 0;

    // 780 obf: bootstrap.bwc._po
    static readonly HIGH: number = 1;

    // 780 obf: bootstrap.bwc._pk
    static readonly field_538: number = 2;

    // 780 obf: bootstrap.bwc._pi
    static readonly LOW: number = 3;

    // 780 obf: bootstrap.bwc._cav
    static readonly field_539: number = 4;

    // 780 obf: bootstrap.bwc._vom
    static readonly field_540: number = 5;

    // 780 obf: bootstrap.bwc._von
    static readonly field_541: number = 6;

    // 780 obf: bootstrap.bwc._vop
    static readonly field_542: number = 7;

    // 780 obf: bootstrap.bwc._evh
    static readonly field_543: number = 8;

    // 780 obf: bootstrap.bwc._voq
    static readonly field_544: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 780 obf: bootstrap.bwc._vos
    static method_384(arg0: number): boolean {
        if (arg0 === LODLevel.field_540 || arg0 === LODLevel.field_541 || arg0 === LODLevel.field_542) {
            return true;
        }
        return false;
    }
}
