// 789 obf: e.ede.a
// 789 obf: e.ede
export class LODLevel {
    private constructor() {}

    // 789 obf: e.ede._evf
    static readonly MAX: number = 0;

    // 789 obf: e.ede._qn
    static readonly HIGH: number = 1;

    // 789 obf: e.ede._ql
    static readonly MEDIUM: number = 2;

    // 789 obf: e.ede._qk
    static readonly LOW: number = 3;

    // 789 obf: e.ede._dgp
    static readonly MIN: number = 4;

    // 789 obf: e.ede._rvy
    static readonly WORLDMAP_HIGH: number = 5;

    // 789 obf: e.ede._rwa
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 789 obf: e.ede._rwc
    static readonly WORLDMAP_MIN: number = 7;

    // 789 obf: e.ede._ij
    static readonly NONE: number = 8;

    // 789 obf: e.ede._rwe
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 789 obf: e.ede._rwg
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
