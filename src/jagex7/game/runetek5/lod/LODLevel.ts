// 789 obf: bootstrap.ce.a
// 789 obf: bootstrap.ce
export class LODLevel {
    private constructor() {}

    // 789 obf: bootstrap.ce._cay
    static readonly field_741: number = 0;

    // 789 obf: bootstrap.ce._po
    static readonly HIGH: number = 1;

    // 789 obf: bootstrap.ce._pn
    static readonly field_213: number = 2;

    // 789 obf: bootstrap.ce._pl
    static readonly LOW: number = 3;

    // 789 obf: bootstrap.ce._cba
    static readonly field_1100: number = 4;

    // 789 obf: bootstrap.ce._wdg
    static readonly field_1402: number = 5;

    // 789 obf: bootstrap.ce._wdi
    static readonly field_1403: number = 6;

    // 789 obf: bootstrap.ce._wdj
    static readonly field_1404: number = 7;

    // 789 obf: bootstrap.ce._ewr
    static readonly field_1405: number = 8;

    // 789 obf: bootstrap.ce._wdk
    static readonly field_1406: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 789 obf: bootstrap.ce._wdm
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.field_1402 || arg0 === LODLevel.field_1403 || arg0 === LODLevel.field_1404) {
            return true;
        }
        return false;
    }
}
