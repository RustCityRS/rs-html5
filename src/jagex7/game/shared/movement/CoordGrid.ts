import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

// 780 obf: bootstrap.uj

// 780 obf: bootstrap.uj
export class CoordGrid {
    // 780 obf: bootstrap.uj.level
    level: number;
    // 780 obf: bootstrap.uj.x
    x: number;
    // 780 obf: bootstrap.uj._bnf
    field_954: number;
    // 780 obf: bootstrap.uj._chs
    field_955: CoordFine | undefined;

    // 780 obf: bootstrap.uj.<init>
    constructor(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: ArrayLike<number>;
                  // 780 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._tua
                  field_1494?: { level: number; x: number; field_954: number };
              },
        arg1?: number,
        arg2?: number
    ) {
        this.level = -1;
        this.x = 0;
        this.field_954 = 0;
        this.field_955 = undefined;
        this.method_7(arg0, arg1, arg2);
    }

    // 780 obf: bootstrap.uj._bi
    method_7(
        arg0?:
            | number
            | CoordGrid
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: ArrayLike<number>;
                  // 780 obf: bootstrap.bitPacked
                  bitPacked?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._tua
                  field_1494?: { level: number; x: number; field_954: number };
              },
        arg1?: number,
        arg2?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.level = arg0;
                    this.x = arg1;
                    this.field_954 = arg2;
                } else if (arg0 === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0 >> 28) & 3;
                    this.x = (arg0 >> 14) & 16383;
                    this.field_954 = arg0 & 16383;
                }
            } else if (
                arg0 instanceof
                (CoordGrid as {
                    // 780 obf: bootstrap.uj.<init>
                    new (
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 780 obf: bootstrap.level
                                  level?: number;
                                  // 780 obf: bootstrap.x
                                  x?: number;
                                  // 780 obf: bootstrap._bnf
                                  field_954?: number;
                                  // 780 obf: bootstrap._gqs
                                  field_953?: ArrayLike<number>;
                                  // 780 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 780 obf: bootstrap._chs
                                  field_955?: { level: number; field_953: ArrayLike<number> };
                                  // 780 obf: bootstrap._tua
                                  field_1494?: { level: number; x: number; field_954: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): CoordGrid;

                    // 780 obf: bootstrap.uj.<init>
                    (
                        this: CoordGrid,
                        arg0?:
                            | number
                            | CoordGrid
                            | {
                                  // 780 obf: bootstrap.level
                                  level?: number;
                                  // 780 obf: bootstrap.x
                                  x?: number;
                                  // 780 obf: bootstrap._bnf
                                  field_954?: number;
                                  // 780 obf: bootstrap._gqs
                                  field_953?: ArrayLike<number>;
                                  // 780 obf: bootstrap.bitPacked
                                  bitPacked?: number;
                                  // 780 obf: bootstrap._chs
                                  field_955?: { level: number; field_953: ArrayLike<number> };
                                  // 780 obf: bootstrap._tua
                                  field_1494?: { level: number; x: number; field_954: number };
                              },
                        arg1?: number,
                        arg2?: number
                    ): void;
                    // 780 obf: bootstrap.uj.prototype
                    prototype: Pick<CoordGrid, 'method_7' | 'method_1493' | 'pack' | 'toString'>;

                    // 780 mapped synthetic member
                    [Symbol.hasInstance](value: unknown): value is CoordGrid;
                })
            ) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_954 = arg0.field_954;
            } else if (arg0 instanceof method_4404) {
                this.level = arg0.level;
                this.x = Math.floor(arg0.field_953[0] / MapConstants.field_937);
                this.field_954 = Math.floor(arg0.field_953[2] / MapConstants.field_937);
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_954 !== undefined) {
                this.level = arg0.level;
                this.x = arg0.x;
                this.field_954 = arg0.field_954;
            } else if (arg0.bitPacked !== undefined) {
                if (arg0.bitPacked === -1) {
                    this.level = -1;
                } else {
                    this.level = (arg0.bitPacked >> 28) & 3;
                    this.x = (arg0.bitPacked >> 14) & 16383;
                    this.field_954 = arg0.bitPacked & 16383;
                }
            } else if (arg0.field_955 !== undefined) {
                this.level = arg0.field_955.level;
                this.x = Math.floor(arg0.field_955.field_953[0] / MapConstants.field_937);
                this.field_954 = Math.floor(arg0.field_955.field_953[2] / MapConstants.field_937);
            } else if (arg0.field_1494 !== undefined) {
                this.level = arg0.field_1494.level;
                this.x = arg0.field_1494.x;
                this.field_954 = arg0.field_1494.field_954;
            }
        }
    }

    // 780 obf: bootstrap.uj._fda
    method_1493(arg0: unknown): CoordFine | undefined {
        if (this.field_955 === undefined) {
            this.field_955 = CoordFine();
        }
        this.field_955.level = this.level;
        this.field_955.field_953[0] = this.x * MapConstants.field_937 + (arg0 ? MapConstants.field_937 / 2 : 0);
        this.field_955.field_953[1] = 0;
        this.field_955.field_953[2] = this.field_954 * MapConstants.field_937 + (arg0 ? MapConstants.field_937 / 2 : 0);
        return this.field_955;
    }

    // 780 obf: bootstrap.uj._fdc
    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.field_954;
    }

    // 780 obf: bootstrap.uj.toString
    toString(): string {
        return '(x: ' + this.x + ', z: ' + this.field_954 + ', level: ' + this.level + ')';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 780 obf: bootstrap.uj.a
const method_4404 = CoordFine().method_781();
