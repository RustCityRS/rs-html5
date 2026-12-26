import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 789 obf: bootstrap.qb

// 789 obf: bootstrap.qb
export class CoordGrid {
    // 789 obf: bootstrap.qb.level
    level: number;
    // 789 obf: bootstrap.qb.x
    x: number;
    // 789 obf: bootstrap.qb._bmw
    field_118: number;
    // 789 obf: bootstrap.qb._chs
    field_119: CoordFine | undefined;

    // 789 obf: bootstrap.qb.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: ArrayLike<number>;
                  // 789 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._ufy
                  field_121?: { level: number; x: number; field_118: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_118 = 0;
        this.field_119 = undefined;
        this.method_27(arg0, arg1, arg2);
    }

    // 789 obf: bootstrap.qb._bi
    method_27(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: ArrayLike<number>;
                  // 789 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._ufy
                  field_121?: { level: number; x: number; field_118: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_118 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_118 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 789 obf: bootstrap.qb.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 789 obf: bootstrap.level
                                  level?: number;
                                  // 789 obf: bootstrap.x
                                  x?: number;
                                  // 789 obf: bootstrap._bmw
                                  field_118?: number;
                                  // 789 obf: bootstrap._gsz
                                  field_117?: ArrayLike<number>;
                                  // 789 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 789 obf: bootstrap._chs
                                  field_119?: { level: number; field_117: ArrayLike<number> };
                                  // 789 obf: bootstrap._ufy
                                  field_121?: { level: number; x: number; field_118: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 789 obf: bootstrap.qb.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 789 obf: bootstrap.level
                                  level?: number;
                                  // 789 obf: bootstrap.x
                                  x?: number;
                                  // 789 obf: bootstrap._bmw
                                  field_118?: number;
                                  // 789 obf: bootstrap._gsz
                                  field_117?: ArrayLike<number>;
                                  // 789 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 789 obf: bootstrap._chs
                                  field_119?: { level: number; field_117: ArrayLike<number> };
                                  // 789 obf: bootstrap._ufy
                                  field_121?: { level: number; x: number; field_118: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 789 obf: bootstrap.qb.prototype
                    prototype: Pick<CoordGrid, 'method_27' | 'method_44' | 'pack' | 'toString'>;

                    // 789 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_118 = arg0.field_118;
            } else if (arg0 instanceof method_3983) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_117[0] / MapConstants.field_101);
                this.field_118 = Math.floor(arg0.field_117[2] / MapConstants.field_101);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_118 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_118 = arg0.field_118;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_118 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_119 !== undefined) {
                this.level = arg0.field_119.level;
                this.x = Math.floor(arg0.field_119.field_117[0] / MapConstants.field_101);
                this.field_118 = Math.floor(arg0.field_119.field_117[2] / MapConstants.field_101);
            } else if (arg0.field_121 !== undefined) {
                this.level = arg0.field_121.level;
                this.x = arg0.field_121.x;
                this.field_118 = arg0.field_121.field_118;
            }
        }
    }

    // 789 obf: bootstrap.qb._fex
    method_44(arg0: unknown): CoordFine | undefined {
        if (this.field_119 === undefined) {
            this.field_119 = CoordFine();
        }
        this.field_119.level = this.level;
        this.field_119.field_117[0] = this.x * MapConstants.field_101 + (arg0 ? MapConstants.field_101 / 2 : 0);
        this.field_119.field_117[1] = 0;
        this.field_119.field_117[2] = this.field_118 * MapConstants.field_101 + (arg0 ? MapConstants.field_101 / 2 : 0);
        return this.field_119;
    }

    // 789 obf: bootstrap.qb._fez
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_118;
    }

    // 789 obf: bootstrap.qb.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_118 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 789 obf: bootstrap.qb.a
const method_3983 = CoordFine().method_43();
