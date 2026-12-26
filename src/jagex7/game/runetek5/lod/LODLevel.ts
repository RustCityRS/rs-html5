// 822 obf: bootstrap.wr.a
// 822 obf: bootstrap.wr
export class LODLevel {
    private constructor() {}

    // 822 obf: bootstrap.wr._cav
    static readonly field_395: number = 0;

    // 822 obf: bootstrap.wr._pq
    static readonly HIGH: number = 1;

    // 822 obf: bootstrap.wr._po
    static readonly field_206: number = 2;

    // 822 obf: bootstrap.wr._pn
    static readonly LOW: number = 3;

    // 822 obf: bootstrap.wr._cax
    static readonly field_1024: number = 4;

    // 822 obf: bootstrap.wr._wui
    static readonly field_1570: number = 5;

    // 822 obf: bootstrap.wr._wuk
    static readonly field_1571: number = 6;

    // 822 obf: bootstrap.wr._wul
    static readonly field_1572: number = 7;

    // 822 obf: bootstrap.wr._fag
    static readonly field_1573: number = 8;

    // 822 obf: bootstrap.wr._wun
    static readonly field_1574: number[] = [64, 64, 32, 16, 8, 64, 32, 16, 0];

    // 822 obf: bootstrap.wr._wup
    static isWorldMapLOD(arg0: number): boolean {
        if (arg0 === LODLevel.field_1570 || arg0 === LODLevel.field_1571 || arg0 === LODLevel.field_1572) {
            return true;
        }
        return false;
    }
}
