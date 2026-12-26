import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 783 obf: bootstrap.ts

// 783 obf: bootstrap.ts
export class CoordGrid {
    // 783 obf: bootstrap.ts.level
    level: number;
    // 783 obf: bootstrap.ts.x
    x: number;
    // 783 obf: bootstrap.ts._bmu
    field_1784: number;
    // 783 obf: bootstrap.ts._chj
    field_1785: CoordFine | undefined;

    // 783 obf: bootstrap.ts.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: ArrayLike<number>;
                  // 783 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._tvh
                  field_2292?: { level: number; x: number; field_1784: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_1784 = 0;
        this.field_1785 = undefined;
        this.method_1(arg0, arg1, arg2);
    }

    // 783 obf: bootstrap.ts._bg
    method_1(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: ArrayLike<number>;
                  // 783 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._tvh
                  field_2292?: { level: number; x: number; field_1784: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_1784 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_1784 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 783 obf: bootstrap.ts.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 783 obf: bootstrap.level
                                  level?: number;
                                  // 783 obf: bootstrap.x
                                  x?: number;
                                  // 783 obf: bootstrap._bmu
                                  field_1784?: number;
                                  // 783 obf: bootstrap._gqk
                                  field_1452?: ArrayLike<number>;
                                  // 783 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 783 obf: bootstrap._chj
                                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                                  // 783 obf: bootstrap._tvh
                                  field_2292?: { level: number; x: number; field_1784: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 783 obf: bootstrap.ts.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 783 obf: bootstrap.level
                                  level?: number;
                                  // 783 obf: bootstrap.x
                                  x?: number;
                                  // 783 obf: bootstrap._bmu
                                  field_1784?: number;
                                  // 783 obf: bootstrap._gqk
                                  field_1452?: ArrayLike<number>;
                                  // 783 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 783 obf: bootstrap._chj
                                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                                  // 783 obf: bootstrap._tvh
                                  field_2292?: { level: number; x: number; field_1784: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 783 obf: bootstrap.ts.prototype
                    prototype: Pick<CoordGrid, 'method_1' | 'method_1954' | 'pack' | 'toString'>;

                    // 783 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1784 = arg0.field_1784;
            } else if (arg0 instanceof method_4460) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_1452[0] / MapConstants.field_1586);
                this.field_1784 = Math.floor(arg0.field_1452[2] / MapConstants.field_1586);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1784 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1784 = arg0.field_1784;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_1784 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_1785 !== undefined) {
                this.level = arg0.field_1785.level;
                this.x = Math.floor(arg0.field_1785.field_1452[0] / MapConstants.field_1586);
                this.field_1784 = Math.floor(arg0.field_1785.field_1452[2] / MapConstants.field_1586);
            } else if (arg0.field_2292 !== undefined) {
                this.level = arg0.field_2292.level;
                this.x = arg0.field_2292.x;
                this.field_1784 = arg0.field_2292.field_1784;
            }
        }
    }

    // 783 obf: bootstrap.ts._fda
    method_1954(arg0: unknown): CoordFine | undefined {
        if (this.field_1785 === undefined) {
            this.field_1785 = CoordFine();
        }
        this.field_1785.level = this.level;
        this.field_1785.field_1452[0] = this.x * MapConstants.field_1586 + (arg0 ? MapConstants.field_1586 / 2 : 0);
        this.field_1785.field_1452[1] = 0;
        this.field_1785.field_1452[2] = this.field_1784 * MapConstants.field_1586 + (arg0 ? MapConstants.field_1586 / 2 : 0);
        return this.field_1785;
    }

    // 783 obf: bootstrap.ts._fdb
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_1784;
    }

    // 783 obf: bootstrap.ts.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_1784 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 783 obf: bootstrap.ts.a
const method_4460 = CoordFine().method_1832();
