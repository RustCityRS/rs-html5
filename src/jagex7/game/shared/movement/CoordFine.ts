import { MapConstants } from '../../../constants/MapConstants';

// 789 obf: bootstrap.bby
export interface CoordFine {
    // 789 obf: bootstrap.bby._bi
    method_27(
        arg0?:
            | number
            | CoordFine
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: undefined;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 789 obf: bootstrap.level
                  level: number;
                  // 789 obf: bootstrap._gsz
                  field_117: ArrayLike<number>;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 789 obf: bootstrap.bby.set
    set(arg0: CoordFine): void;

    // 789 obf: bootstrap.bby._mar
    method_40(arg0: {
        // 789 obf: bootstrap._gsz
        field_117: ArrayLike<number>;
    }): number;

    // 789 obf: bootstrap.bby._bek
    method_41(arg0: CoordFine): boolean;

    // 789 obf: bootstrap.bby._mas
    method_42(arg0: number): number;

    // 789 obf: bootstrap.bby.toString
    toString(arg0: unknown): string;

    // 789 obf: bootstrap.bby._mau
    method_43(): {
        // 789 obf: bootstrap.bby.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 789 obf: bootstrap.level
                      level?: number;
                      // 789 obf: bootstrap._gsz
                      field_117?: undefined;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 789 obf: bootstrap.level
                      level: number;
                      // 789 obf: bootstrap._gsz
                      field_117: ArrayLike<number>;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 789 obf: bootstrap.bby.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 789 obf: bootstrap.level
                      level?: number;
                      // 789 obf: bootstrap._gsz
                      field_117?: undefined;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 789 obf: bootstrap.level
                      level: number;
                      // 789 obf: bootstrap._gsz
                      field_117: ArrayLike<number>;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 789 obf: bootstrap.bby.prototype
        prototype: Pick<CoordFine, 'method_27' | 'set' | 'method_40' | 'method_41' | 'method_42' | 'toString' | 'method_43'>;

        // 789 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 789 obf: bootstrap.bby.level
    level: number;
    // 789 obf: bootstrap.bby._gsz
    field_117: Float32Array;
    // 789 obf: bootstrap.bby.x
    x: number;
    // 789 obf: bootstrap.bby.y
    y: number;
    // 789 obf: bootstrap.bby._bmw
    field_118: number;
}

// 789 obf: bootstrap.bby

// Candidate method: _bek = equals
// Candidate method: _bi = init

// 789 obf: bootstrap.bby.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 789 obf: bootstrap.level
              level?: number;
              // 789 obf: bootstrap._gsz
              field_117?: undefined;
              // 789 obf: bootstrap.x
              x?: number;
              // 789 obf: bootstrap._bmw
              field_118?: number;
              // 789 obf: bootstrap.y
              y?: number;
              // 789 obf: bootstrap._chs
              field_119?: { level: number; field_117: ArrayLike<number> };
              // 789 obf: bootstrap._kg
              field_120?: { g1: () => number; g4s: () => number };
          }
        | {
              // 789 obf: bootstrap.level
              level: number;
              // 789 obf: bootstrap._gsz
              field_117: ArrayLike<number>;
              // 789 obf: bootstrap.x
              x?: number;
              // 789 obf: bootstrap._bmw
              field_118?: number;
              // 789 obf: bootstrap.y
              y?: number;
              // 789 obf: bootstrap._chs
              field_119?: { level: number; field_117: ArrayLike<number> };
              // 789 obf: bootstrap._kg
              field_120?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_117 = new Float32Array(3);
    this.method_27(arg0, arg1, arg2, arg3);
} as {
    // 789 obf: bootstrap.bby.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: undefined;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 789 obf: bootstrap.level
                  level: number;
                  // 789 obf: bootstrap._gsz
                  field_117: ArrayLike<number>;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 789 obf: bootstrap.bby.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: undefined;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 789 obf: bootstrap.level
                  level: number;
                  // 789 obf: bootstrap._gsz
                  field_117: ArrayLike<number>;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 789 obf: bootstrap.bby.prototype
    prototype: Pick<CoordFine, 'method_27' | 'set' | 'method_40' | 'method_41' | 'method_42' | 'toString' | 'method_43'>;

    // 789 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 789 obf: bootstrap.bby
class CoordFineMethods {
    // 789 obf: bootstrap.bby._bi
    method_27(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 789 obf: bootstrap.level
                  level?: number;
                  // 789 obf: bootstrap._gsz
                  field_117?: undefined;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 789 obf: bootstrap.level
                  level: number;
                  // 789 obf: bootstrap._gsz
                  field_117: ArrayLike<number>;
                  // 789 obf: bootstrap.x
                  x?: number;
                  // 789 obf: bootstrap._bmw
                  field_118?: number;
                  // 789 obf: bootstrap.y
                  y?: number;
                  // 789 obf: bootstrap._chs
                  field_119?: { level: number; field_117: ArrayLike<number> };
                  // 789 obf: bootstrap._kg
                  field_120?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_117[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_117[1] = arg2;
                        this.field_117[2] = arg3;
                    } else {
                        this.field_117[1] = 0;
                        this.field_117[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_117[0] = arg1[0];
                    this.field_117[1] = arg1[1];
                    this.field_117[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_117 !== undefined)) {
                this.level = arg0.level;
                this.field_117[0] = arg0.field_117[0];
                this.field_117[1] = arg0.field_117[1];
                this.field_117[2] = arg0.field_117[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_118 !== undefined) {
                this.level = arg0.level;
                this.field_117[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_117[1] = arg0.y;
                }
                this.field_117[2] = arg0.field_118;
            } else if (arg0.field_119 !== undefined) {
                this.level = arg0.field_119.level;
                this.field_117[0] = arg0.field_119.field_117[0];
                this.field_117[1] = arg0.field_119.field_117[1];
                this.field_117[2] = arg0.field_119.field_117[2];
            } else if (arg0.field_120 !== undefined) {
                this.level = arg0.field_120.g1();
                this.x = arg0.field_120.g4s();
                this.y = arg0.field_120.g4s();
                this.field_118 = arg0.field_120.g4s();
            }
        }
    }

    // 789 obf: bootstrap.bby.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_117[0] = arg0.field_117[0];
        this.field_117[1] = arg0.field_117[1];
        this.field_117[2] = arg0.field_117[2];
    }

    // 789 obf: bootstrap.bby._mar
    method_40(
        this: CoordFine,
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_117[0] - this.field_117[0];
        const var2 = arg0.field_117[2] - this.field_117[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 789 obf: bootstrap.bby._bek
    method_41(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_117[0] === arg0.field_117[0] &&
            this.field_117[1] === arg0.field_117[1] &&
            this.field_117[2] === arg0.field_117[2]
        );
    }

    // 789 obf: bootstrap.bby._mas
    method_42(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_117[arg0] / MapConstants.field_101);
    }

    // 789 obf: bootstrap.bby.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_117[0] / 32768) +
                ',' +
                Math.floor(this.field_117[1] / 32768) +
                ',' +
                Math.floor((this.field_117[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_117[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_117[0] + ',' + this.field_117[1] + ',' + this.field_117[2] + ')';
        }
    }

    // 789 obf: bootstrap.bby._mau
    method_43(): {
        // 789 obf: bootstrap.bby.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 789 obf: bootstrap.level
                      level?: number;
                      // 789 obf: bootstrap._gsz
                      field_117?: undefined;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 789 obf: bootstrap.level
                      level: number;
                      // 789 obf: bootstrap._gsz
                      field_117: ArrayLike<number>;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 789 obf: bootstrap.bby.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 789 obf: bootstrap.level
                      level?: number;
                      // 789 obf: bootstrap._gsz
                      field_117?: undefined;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 789 obf: bootstrap.level
                      level: number;
                      // 789 obf: bootstrap._gsz
                      field_117: ArrayLike<number>;
                      // 789 obf: bootstrap.x
                      x?: number;
                      // 789 obf: bootstrap._bmw
                      field_118?: number;
                      // 789 obf: bootstrap.y
                      y?: number;
                      // 789 obf: bootstrap._chs
                      field_119?: { level: number; field_117: ArrayLike<number> };
                      // 789 obf: bootstrap._kg
                      field_120?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 789 obf: bootstrap.bby.prototype
        prototype: Pick<CoordFine, 'method_27' | 'set' | 'method_40' | 'method_41' | 'method_42' | 'toString' | 'method_43'>;

        // 789 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    } {
        return CoordFineInitializer;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(CoordFineInitializer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bby
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 789 obf: bootstrap.level
              level?: number;
              // 789 obf: bootstrap._gsz
              field_117?: undefined;
              // 789 obf: bootstrap.x
              x?: number;
              // 789 obf: bootstrap._bmw
              field_118?: number;
              // 789 obf: bootstrap.y
              y?: number;
              // 789 obf: bootstrap._chs
              field_119?: { level: number; field_117: ArrayLike<number> };
              // 789 obf: bootstrap._kg
              field_120?: { g1: () => number; g4s: () => number };
          }
        | {
              // 789 obf: bootstrap.level
              level: number;
              // 789 obf: bootstrap._gsz
              field_117: ArrayLike<number>;
              // 789 obf: bootstrap.x
              x?: number;
              // 789 obf: bootstrap._bmw
              field_118?: number;
              // 789 obf: bootstrap.y
              y?: number;
              // 789 obf: bootstrap._chs
              field_119?: { level: number; field_117: ArrayLike<number> };
              // 789 obf: bootstrap._kg
              field_120?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
