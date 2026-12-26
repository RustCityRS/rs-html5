import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 854 obf: bootstrap.baz

// 854 obf: bootstrap.baz
export class CoordGrid {
    // 854 obf: bootstrap.baz.level
    level: number;
    // 854 obf: bootstrap.baz.x
    x: number;
    // 854 obf: bootstrap.baz._bni
    field_948: number;
    // 854 obf: bootstrap.baz._chu
    field_1518: CoordFine | undefined;

    // 854 obf: bootstrap.baz.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: ArrayLike<number>;
                  // 854 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._vig
                  field_1577?: { level: number; x: number; field_948: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_948 = 0;
        this.field_1518 = undefined;
        this.method_1(arg0, arg1, arg2);
    }

    // 854 obf: bootstrap.baz._bg
    method_1(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: ArrayLike<number>;
                  // 854 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._vig
                  field_1577?: { level: number; x: number; field_948: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_948 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_948 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 854 obf: bootstrap.baz.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 854 obf: bootstrap.level
                                  level?: number;
                                  // 854 obf: bootstrap.x
                                  x?: number;
                                  // 854 obf: bootstrap._bni
                                  field_948?: number;
                                  // 854 obf: bootstrap._gxi
                                  field_1468?: ArrayLike<number>;
                                  // 854 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 854 obf: bootstrap._chu
                                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                                  // 854 obf: bootstrap._vig
                                  field_1577?: { level: number; x: number; field_948: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 854 obf: bootstrap.baz.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 854 obf: bootstrap.level
                                  level?: number;
                                  // 854 obf: bootstrap.x
                                  x?: number;
                                  // 854 obf: bootstrap._bni
                                  field_948?: number;
                                  // 854 obf: bootstrap._gxi
                                  field_1468?: ArrayLike<number>;
                                  // 854 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 854 obf: bootstrap._chu
                                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                                  // 854 obf: bootstrap._vig
                                  field_1577?: { level: number; x: number; field_948: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 854 obf: bootstrap.baz.prototype
                    prototype: Pick<CoordGrid, 'method_1' | 'method_1543' | 'pack' | 'toString'>;

                    // 854 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_948 = arg0.field_948;
            } else if (arg0 instanceof method_4623) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_1468[0] / MapConstants.field_982);
                this.field_948 = Math.floor(arg0.field_1468[2] / MapConstants.field_982);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_948 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_948 = arg0.field_948;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_948 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_1518 !== undefined) {
                this.level = arg0.field_1518.level;
                this.x = Math.floor(arg0.field_1518.field_1468[0] / MapConstants.field_982);
                this.field_948 = Math.floor(arg0.field_1518.field_1468[2] / MapConstants.field_982);
            } else if (arg0.field_1577 !== undefined) {
                this.level = arg0.field_1577.level;
                this.x = arg0.field_1577.x;
                this.field_948 = arg0.field_1577.field_948;
            }
        }
    }

    // 854 obf: bootstrap.baz._ffv
    method_1543(arg0: unknown): CoordFine | undefined {
        if (this.field_1518 === undefined) {
            this.field_1518 = CoordFine();
        }
        this.field_1518.level = this.level;
        this.field_1518.field_1468[0] = this.x * MapConstants.field_982 + (arg0 ? MapConstants.field_982 / 2 : 0);
        this.field_1518.field_1468[1] = 0;
        this.field_1518.field_1468[2] = this.field_948 * MapConstants.field_982 + (arg0 ? MapConstants.field_982 / 2 : 0);
        return this.field_1518;
    }

    // 854 obf: bootstrap.baz._ffw
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_948;
    }

    // 854 obf: bootstrap.baz.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_948 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 854 obf: bootstrap.baz.a
const method_4623 = CoordFine().method_1496();
