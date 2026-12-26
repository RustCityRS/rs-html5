// 780 obf: g.fpq.a
// 780 obf: g.fpq
export class LODLevel {
    private constructor() {}

    // 780 obf: g.fpq._evf
    static readonly MAX: number = 0;

    // 780 obf: g.fpq._qn
    static readonly HIGH: number = 1;

    // 780 obf: g.fpq._ql
    static readonly MEDIUM: number = 2;

    // 780 obf: g.fpq._qk
    static readonly LOW: number = 3;

    // 780 obf: g.fpq._dgp
    static readonly MIN: number = 4;

    // 780 obf: g.fpq._rvy
    static readonly WORLDMAP_HIGH: number = 5;

    // 780 obf: g.fpq._rwa
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 780 obf: g.fpq._rwc
    static readonly WORLDMAP_MIN: number = 7;

    // 780 obf: g.fpq._ij
    static readonly NONE: number = 8;

    // 780 obf: g.fpq._rwe
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 780 obf: g.fpq._rwg
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
