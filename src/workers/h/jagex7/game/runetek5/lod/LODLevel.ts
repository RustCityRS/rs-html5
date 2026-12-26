// 855 obf: h.fpq.a
// 855 obf: h.fpq
export class LODLevel {
    private constructor() {}

    // 855 obf: h.fpq._evf
    static readonly MAX: number = 0;

    // 855 obf: h.fpq._qn
    static readonly HIGH: number = 1;

    // 855 obf: h.fpq._ql
    static readonly MEDIUM: number = 2;

    // 855 obf: h.fpq._qk
    static readonly LOW: number = 3;

    // 855 obf: h.fpq._dgp
    static readonly MIN: number = 4;

    // 855 obf: h.fpq._rvy
    static readonly WORLDMAP_HIGH: number = 5;

    // 855 obf: h.fpq._rwa
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 855 obf: h.fpq._rwc
    static readonly WORLDMAP_MIN: number = 7;

    // 855 obf: h.fpq._ij
    static readonly NONE: number = 8;

    // 855 obf: h.fpq._rwe
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 855 obf: h.fpq._rwg
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
