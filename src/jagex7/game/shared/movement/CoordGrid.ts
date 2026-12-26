import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 822 obf: bootstrap.bxo

// 822 obf: bootstrap.bxo
export class CoordGrid {
    // 822 obf: bootstrap.bxo.level
    level: number;
    // 822 obf: bootstrap.bxo.x
    x: number;
    // 822 obf: bootstrap.bxo._bnc
    field_1519: number;
    // 822 obf: bootstrap.bxo._chk
    field_1520: CoordFine | undefined;

    // 822 obf: bootstrap.bxo.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: ArrayLike<number>;
                  // 822 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._uvo
                  field_1650?: { level: number; x: number; field_1519: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_1519 = 0;
        this.field_1520 = undefined;
        this.method_1(arg0, arg1, arg2);
    }

    // 822 obf: bootstrap.bxo._bg
    method_1(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: ArrayLike<number>;
                  // 822 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._uvo
                  field_1650?: { level: number; x: number; field_1519: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_1519 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_1519 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 822 obf: bootstrap.bxo.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 822 obf: bootstrap.level
                                  level?: number;
                                  // 822 obf: bootstrap.x
                                  x?: number;
                                  // 822 obf: bootstrap._bnc
                                  field_1519?: number;
                                  // 822 obf: bootstrap._gxd
                                  field_1460?: ArrayLike<number>;
                                  // 822 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 822 obf: bootstrap._chk
                                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                                  // 822 obf: bootstrap._uvo
                                  field_1650?: { level: number; x: number; field_1519: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 822 obf: bootstrap.bxo.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 822 obf: bootstrap.level
                                  level?: number;
                                  // 822 obf: bootstrap.x
                                  x?: number;
                                  // 822 obf: bootstrap._bnc
                                  field_1519?: number;
                                  // 822 obf: bootstrap._gxd
                                  field_1460?: ArrayLike<number>;
                                  // 822 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 822 obf: bootstrap._chk
                                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                                  // 822 obf: bootstrap._uvo
                                  field_1650?: { level: number; x: number; field_1519: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 822 obf: bootstrap.bxo.prototype
                    prototype: Pick<CoordGrid, 'method_1' | 'method_1709' | 'pack' | 'toString'>;

                    // 822 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1519 = arg0.field_1519;
            } else if (arg0 instanceof method_4669) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_1460[0] / MapConstants.field_1133);
                this.field_1519 = Math.floor(arg0.field_1460[2] / MapConstants.field_1133);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1519 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_1519 = arg0.field_1519;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_1519 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_1520 !== undefined) {
                this.level = arg0.field_1520.level;
                this.x = Math.floor(arg0.field_1520.field_1460[0] / MapConstants.field_1133);
                this.field_1519 = Math.floor(arg0.field_1520.field_1460[2] / MapConstants.field_1133);
            } else if (arg0.field_1650 !== undefined) {
                this.level = arg0.field_1650.level;
                this.x = arg0.field_1650.x;
                this.field_1519 = arg0.field_1650.field_1519;
            }
        }
    }

    // 822 obf: bootstrap.bxo._fii
    method_1709(arg0: unknown): CoordFine | undefined {
        if (this.field_1520 === undefined) {
            this.field_1520 = CoordFine();
        }
        this.field_1520.level = this.level;
        this.field_1520.field_1460[0] = this.x * MapConstants.field_1133 + (arg0 ? MapConstants.field_1133 / 2 : 0);
        this.field_1520.field_1460[1] = 0;
        this.field_1520.field_1460[2] = this.field_1519 * MapConstants.field_1133 + (arg0 ? MapConstants.field_1133 / 2 : 0);
        return this.field_1520;
    }

    // 822 obf: bootstrap.bxo._fik
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_1519;
    }

    // 822 obf: bootstrap.bxo.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_1519 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 822 obf: bootstrap.bxo.a
const method_4669 = CoordFine().method_1567();
