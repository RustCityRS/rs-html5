// 831 obf: bootstrap.bmc.a
// 831 obf: bootstrap.bmc
export class LODLevel {
    private constructor() {}

    // 831 obf: bootstrap.bmc._cbu
    static readonly field_660: number = 0;

    // 831 obf: bootstrap.bmc._qg
    static readonly HIGH: number = 1;

    // 831 obf: bootstrap.bmc._qf
    static readonly field_891: number = 2;

    // 831 obf: bootstrap.bmc._qe
    static readonly LOW: number = 3;

    // 831 obf: bootstrap.bmc._cbw
    static readonly field_1624: number = 4;

    // 831 obf: bootstrap.bmc._xfd
    static readonly field_2093: number = 5;

    // 831 obf: bootstrap.bmc._xff
    static readonly field_2094: number = 6;

    // 831 obf: bootstrap.bmc._xfg
    static readonly field_2095: number = 7;

    // 831 obf: bootstrap.bmc._fao
    static readonly field_288: number = 8;

    // 831 obf: bootstrap.bmc._xfi
    static readonly field_2096: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 831 obf: bootstrap.bmc._xfk
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.field_2093 || arg0 === LODLevel.field_2094 || arg0 === LODLevel.field_2095) {
            return true;
        }
        return false;
    }
}
