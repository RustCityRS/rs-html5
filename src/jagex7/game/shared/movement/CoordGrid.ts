import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 855 obf: bootstrap.bes

// 855 obf: bootstrap.bes
export class CoordGrid {
    // 855 obf: bootstrap.bes.level
    level: number;
    // 855 obf: bootstrap.bes.x
    x: number;
    // 855 obf: bootstrap.bes._bmz
    field_1636: number;
    // 855 obf: bootstrap.bes._che
    field_2062: CoordFine | undefined;

    // 855 obf: bootstrap.bes.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: ArrayLike<number>;
                  // 855 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._vie
                  field_2091?: { level: number; x: number; field_1636: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_1636 = 0;
        this.field_2062 = undefined;
        this.method_1(arg0, arg1, arg2);
    }

    // 855 obf: bootstrap.bes._bg
    method_1(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: ArrayLike<number>;
                  // 855 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._vie
                  field_2091?: { level: number; x: number; field_1636: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_1636 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_1636 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 855 obf: bootstrap.bes.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 855 obf: bootstrap.level
                                  level?: number;
                                  // 855 obf: bootstrap.x
                                  x?: number;
                                  // 855 obf: bootstrap._bmz
                                  field_1636?: number;
                                  // 855 obf: bootstrap._gxm
                                  field_1638?: ArrayLike<number>;
                                  // 855 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 855 obf: bootstrap._che
                                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                                  // 855 obf: bootstrap._vie
                                  field_2091?: { level: number; x: number; field_1636: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 855 obf: bootstrap.bes.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 855 obf: bootstrap.level
                                  level?: number;
                                  // 855 obf: bootstrap.x
                                  x?: number;
                                  // 855 obf: bootstrap._bmz
                                  field_1636?: number;
                                  // 855 obf: bootstrap._gxm
                                  field_1638?: ArrayLike<number>;
                                  // 855 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 855 obf: bootstrap._che
                                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                                  // 855 obf: bootstrap._vie
                                  field_2091?: { level: number; x: number; field_1636: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 855 obf: bootstrap.bes.prototype
                    prototype: Pick<CoordGrid, 'method_1' | 'method_1801' | 'pack' | 'toString'>;

                    // 855 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1636 = arg0.field_1636;
            } else if (arg0 instanceof method_4680) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_1638[0] / MapConstants.field_1418);
                this.field_1636 = Math.floor(arg0.field_1638[2] / MapConstants.field_1418);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1636 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1636 = arg0.field_1636;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_1636 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_2062 !== undefined) {
                this.level = arg0.field_2062.level;
                this.x = Math.floor(arg0.field_2062.field_1638[0] / MapConstants.field_1418);
                this.field_1636 = Math.floor(arg0.field_2062.field_1638[2] / MapConstants.field_1418);
            } else if (arg0.field_2091 !== undefined) {
                this.level = arg0.field_2091.level;
                this.x = arg0.field_2091.x;
                this.field_1636 = arg0.field_2091.field_1636;
            }
        }
    }

    // 855 obf: bootstrap.bes._ffc
    method_1801(arg0: unknown): CoordFine | undefined {
        if (this.field_2062 === undefined) {
            this.field_2062 = CoordFine();
        }
        this.field_2062.level = this.level;
        this.field_2062.field_1638[0] = this.x * MapConstants.field_1418 + (arg0 ? MapConstants.field_1418 / 2 : 0);
        this.field_2062.field_1638[1] = 0;
        this.field_2062.field_1638[2] = this.field_1636 * MapConstants.field_1418 + (arg0 ? MapConstants.field_1418 / 2 : 0);
        return this.field_2062;
    }

    // 855 obf: bootstrap.bes._ffe
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_1636;
    }

    // 855 obf: bootstrap.bes.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_1636 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 855 obf: bootstrap.bes.a
const method_4680 = CoordFine().method_1783();
