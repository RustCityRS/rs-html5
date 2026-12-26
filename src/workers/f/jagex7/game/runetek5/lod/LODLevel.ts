// 831 obf: f.fpq.a
// 831 obf: f.fpq
export class LODLevel {
    private constructor() {}

    // 831 obf: f.fpq._evf
    static readonly MAX: number = 0;

    // 831 obf: f.fpq._qn
    static readonly HIGH: number = 1;

    // 831 obf: f.fpq._ql
    static readonly MEDIUM: number = 2;

    // 831 obf: f.fpq._qk
    static readonly LOW: number = 3;

    // 831 obf: f.fpq._dgp
    static readonly MIN: number = 4;

    // 831 obf: f.fpq._rvy
    static readonly WORLDMAP_HIGH: number = 5;

    // 831 obf: f.fpq._rwa
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 831 obf: f.fpq._rwc
    static readonly WORLDMAP_MIN: number = 7;

    // 831 obf: f.fpq._ij
    static readonly NONE: number = 8;

    // 831 obf: f.fpq._rwe
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 831 obf: f.fpq._rwg
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
