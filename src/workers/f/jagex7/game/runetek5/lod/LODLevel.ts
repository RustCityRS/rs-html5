// 858 obf: f.ede.a
// 858 obf: f.ede
export class LODLevel {
    private constructor() {}

    // 858 obf: f.ede._evf
    static readonly MAX: number = 0;

    // 858 obf: f.ede._qn
    static readonly HIGH: number = 1;

    // 858 obf: f.ede._ql
    static readonly MEDIUM: number = 2;

    // 858 obf: f.ede._qk
    static readonly LOW: number = 3;

    // 858 obf: f.ede._dgp
    static readonly MIN: number = 4;

    // 858 obf: f.ede._rvy
    static readonly WORLDMAP_HIGH: number = 5;

    // 858 obf: f.ede._rwa
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 858 obf: f.ede._rwc
    static readonly WORLDMAP_MIN: number = 7;

    // 858 obf: f.ede._ij
    static readonly NONE: number = 8;

    // 858 obf: f.ede._rwe
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 858 obf: f.ede._rwg
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
