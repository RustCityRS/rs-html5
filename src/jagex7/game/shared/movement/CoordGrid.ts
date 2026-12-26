import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 858 obf: bootstrap.bnz

// 858 obf: bootstrap.bnz
export class CoordGrid {
    // 858 obf: bootstrap.bnz.level
    level: number;
    // 858 obf: bootstrap.bnz.x
    x: number;
    // 858 obf: bootstrap.bnz._bnu
    z: number;
    // 858 obf: bootstrap.bnz._cis
    field_852: CoordFine | undefined;

    // 858 obf: bootstrap.bnz.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: ArrayLike<number>;
                  // 858 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._vgx
                  field_854?: { level: number; x: number; z: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.z = 0;
        this.field_852 = undefined;
        this.method_7(arg0, arg1, arg2);
    }

    // 858 obf: bootstrap.bnz._bf
    method_7(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: ArrayLike<number>;
                  // 858 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._vgx
                  field_854?: { level: number; x: number; z: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.z = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.z = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 858 obf: bootstrap.bnz.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 858 obf: bootstrap.level
                                  level?: number;
                                  // 858 obf: bootstrap.x
                                  x?: number;
                                  // 858 obf: bootstrap._bnu
                                  z?: number;
                                  // 858 obf: bootstrap._gwe
                                  field_851?: ArrayLike<number>;
                                  // 858 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 858 obf: bootstrap._cis
                                  field_852?: { level: number; field_851: ArrayLike<number> };
                                  // 858 obf: bootstrap._vgx
                                  field_854?: { level: number; x: number; z: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 858 obf: bootstrap.bnz.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 858 obf: bootstrap.level
                                  level?: number;
                                  // 858 obf: bootstrap.x
                                  x?: number;
                                  // 858 obf: bootstrap._bnu
                                  z?: number;
                                  // 858 obf: bootstrap._gwe
                                  field_851?: ArrayLike<number>;
                                  // 858 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 858 obf: bootstrap._cis
                                  field_852?: { level: number; field_851: ArrayLike<number> };
                                  // 858 obf: bootstrap._vgx
                                  field_854?: { level: number; x: number; z: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 858 obf: bootstrap.bnz.prototype
                    prototype: Pick<CoordGrid, 'method_7' | 'method_826' | 'pack' | 'toString'>;

                    // 858 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.z = arg0.z;
            } else if (arg0 instanceof method_3147) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_851[0] / MapConstants.FINE_PER_TILE);
                this.z = Math.floor(arg0.field_851[2] / MapConstants.FINE_PER_TILE);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.z !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.z = arg0.z;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.z = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_852 !== undefined) {
                this.level = arg0.field_852.level;
                this.x = Math.floor(arg0.field_852.field_851[0] / MapConstants.FINE_PER_TILE);
                this.z = Math.floor(arg0.field_852.field_851[2] / MapConstants.FINE_PER_TILE);
            } else if (arg0.field_854 !== undefined) {
                this.level = arg0.field_854.level;
                this.x = arg0.field_854.x;
                this.z = arg0.field_854.z;
            }
        }
    }

    // 858 obf: bootstrap.bnz._ffb
    method_826(arg0: unknown): CoordFine | undefined {
        if (this.field_852 === undefined) {
            this.field_852 = CoordFine();
        }
        this.field_852.level = this.level;
        this.field_852.field_851[0] = this.x * MapConstants.FINE_PER_TILE + (arg0 ? MapConstants.FINE_PER_TILE / 2 : 0);
        this.field_852.field_851[1] = 0;
        this.field_852.field_851[2] = this.z * MapConstants.FINE_PER_TILE + (arg0 ? MapConstants.FINE_PER_TILE / 2 : 0);
        return this.field_852;
    }

    // 858 obf: bootstrap.bnz._ffc
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.z;
    }

    // 858 obf: bootstrap.bnz.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.z + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 858 obf: bootstrap.bnz.a
const method_3147 = CoordFine().method_825();
