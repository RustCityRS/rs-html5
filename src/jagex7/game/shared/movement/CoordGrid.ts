import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 831 obf: bootstrap.oo

// 831 obf: bootstrap.oo
export class CoordGrid {
    // 831 obf: bootstrap.oo.level
    level: number;
    // 831 obf: bootstrap.oo.x
    x: number;
    // 831 obf: bootstrap.oo._bob
    field_1989: number;
    // 831 obf: bootstrap.oo._cij
    field_1990: CoordFine | undefined;

    // 831 obf: bootstrap.oo.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: ArrayLike<number>;
                  // 831 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._vfx
                  field_2171?: { level: number; x: number; field_1989: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_1989 = 0;
        this.field_1990 = undefined;
        this.method_21(arg0, arg1, arg2);
    }

    // 831 obf: bootstrap.oo._bg
    method_21(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: ArrayLike<number>;
                  // 831 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._vfx
                  field_2171?: { level: number; x: number; field_1989: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_1989 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_1989 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 831 obf: bootstrap.oo.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 831 obf: bootstrap.level
                                  level?: number;
                                  // 831 obf: bootstrap.x
                                  x?: number;
                                  // 831 obf: bootstrap._bob
                                  field_1989?: number;
                                  // 831 obf: bootstrap._gzb
                                  field_1920?: ArrayLike<number>;
                                  // 831 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 831 obf: bootstrap._cij
                                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                                  // 831 obf: bootstrap._vfx
                                  field_2171?: { level: number; x: number; field_1989: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 831 obf: bootstrap.oo.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 831 obf: bootstrap.level
                                  level?: number;
                                  // 831 obf: bootstrap.x
                                  x?: number;
                                  // 831 obf: bootstrap._bob
                                  field_1989?: number;
                                  // 831 obf: bootstrap._gzb
                                  field_1920?: ArrayLike<number>;
                                  // 831 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 831 obf: bootstrap._cij
                                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                                  // 831 obf: bootstrap._vfx
                                  field_2171?: { level: number; x: number; field_1989: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 831 obf: bootstrap.oo.prototype
                    prototype: Pick<CoordGrid, 'method_21' | 'method_1683' | 'pack' | 'toString'>;

                    // 831 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1989 = arg0.field_1989;
            } else if (arg0 instanceof method_4651) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_1920[0] / MapConstants.field_912);
                this.field_1989 = Math.floor(arg0.field_1920[2] / MapConstants.field_912);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1989 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1989 = arg0.field_1989;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_1989 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_1990 !== undefined) {
                this.level = arg0.field_1990.level;
                this.x = Math.floor(arg0.field_1990.field_1920[0] / MapConstants.field_912);
                this.field_1989 = Math.floor(arg0.field_1990.field_1920[2] / MapConstants.field_912);
            } else if (arg0.field_2171 !== undefined) {
                this.level = arg0.field_2171.level;
                this.x = arg0.field_2171.x;
                this.field_1989 = arg0.field_2171.field_1989;
            }
        }
    }

    // 831 obf: bootstrap.oo._fiy
    method_1683(arg0: unknown): CoordFine | undefined {
        if (this.field_1990 === undefined) {
            this.field_1990 = CoordFine();
        }
        this.field_1990.level = this.level;
        this.field_1990.field_1920[0] = this.x * MapConstants.field_912 + (arg0 ? MapConstants.field_912 / 2 : 0);
        this.field_1990.field_1920[1] = 0;
        this.field_1990.field_1920[2] = this.field_1989 * MapConstants.field_912 + (arg0 ? MapConstants.field_912 / 2 : 0);
        return this.field_1990;
    }

    // 831 obf: bootstrap.oo._fiz
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_1989;
    }

    // 831 obf: bootstrap.oo.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_1989 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 831 obf: bootstrap.oo.a
const method_4651 = CoordFine().method_1546();
