// 854 obf: bootstrap.hu.a
// 854 obf: bootstrap.hu
export class LODLevel {
    private constructor() {}

    // 854 obf: bootstrap.hu._cax
    static readonly field_729: number = 0;

    // 854 obf: bootstrap.hu._qe
    static readonly HIGH: number = 1;

    // 854 obf: bootstrap.hu._qd
    static readonly field_458: number = 2;

    // 854 obf: bootstrap.hu._qb
    static readonly LOW: number = 3;

    // 854 obf: bootstrap.hu._cay
    static readonly field_975: number = 4;

    // 854 obf: bootstrap.hu._xjj
    static readonly field_976: number = 5;

    // 854 obf: bootstrap.hu._xjk
    static readonly field_977: number = 6;

    // 854 obf: bootstrap.hu._xjl
    static readonly field_978: number = 7;

    // 854 obf: bootstrap.hu._exp
    static readonly field_648: number = 8;

    // 854 obf: bootstrap.hu._xjm
    static readonly field_979: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 854 obf: bootstrap.hu._xjo
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.field_976 || arg0 === LODLevel.field_977 || arg0 === LODLevel.field_978) {
            return true;
        }
        return false;
    }
}
