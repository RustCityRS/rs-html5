// 858 obf: bootstrap.fp.a
// 858 obf: bootstrap.fp
export class LODLevel {
    private constructor() {}

    // 858 obf: bootstrap.fp._cbs
    static readonly MAX: number = 0;

    // 858 obf: bootstrap.fp._pu
    static readonly HIGH: number = 1;

    // 858 obf: bootstrap.fp._ps
    static readonly MEDIUM: number = 2;

    // 858 obf: bootstrap.fp._pq
    static readonly LOW: number = 3;

    // 858 obf: bootstrap.fp._cbu
    static readonly MIN: number = 4;

    // 858 obf: bootstrap.fp._xin
    static readonly WORLDMAP_HIGH: number = 5;

    // 858 obf: bootstrap.fp._xio
    static readonly WORLDMAP_MEDIUM: number = 6;

    // 858 obf: bootstrap.fp._xiq
    static readonly WORLDMAP_MIN: number = 7;

    // 858 obf: bootstrap.fp._ewy
    static readonly NONE: number = 8;

    // 858 obf: bootstrap.fp._xis
    static readonly TERRAIN_RESOLUTION: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 858 obf: bootstrap.fp._xiu
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.WORLDMAP_HIGH || arg0 === LODLevel.WORLDMAP_MEDIUM || arg0 === LODLevel.WORLDMAP_MIN) {
            return true;
        }
        return false;
    }
}
