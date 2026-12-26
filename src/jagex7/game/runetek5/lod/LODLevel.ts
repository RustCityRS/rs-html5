// 855 obf: bootstrap.mz.a
// 855 obf: bootstrap.mz
export class LODLevel {
    private constructor() {}

    // 855 obf: bootstrap.mz._caj
    static readonly field_821: number = 0;

    // 855 obf: bootstrap.mz._pw
    static readonly HIGH: number = 1;

    // 855 obf: bootstrap.mz._pu
    static readonly field_84: number = 2;

    // 855 obf: bootstrap.mz._ps
    static readonly LOW: number = 3;

    // 855 obf: bootstrap.mz._cak
    static readonly field_1883: number = 4;

    // 855 obf: bootstrap.mz._xji
    static readonly field_2032: number = 5;

    // 855 obf: bootstrap.mz._xjk
    static readonly field_2033: number = 6;

    // 855 obf: bootstrap.mz._xjl
    static readonly field_2034: number = 7;

    // 855 obf: bootstrap.mz._ews
    static readonly field_326: number = 8;

    // 855 obf: bootstrap.mz._xjn
    static readonly field_2035: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 855 obf: bootstrap.mz._xjo
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.field_2032 || arg0 === LODLevel.field_2033 || arg0 === LODLevel.field_2034) {
            return true;
        }
        return false;
    }
}
