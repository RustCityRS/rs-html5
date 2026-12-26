import { MapConstants } from '../../../constants/MapConstants';

// 780 obf: bootstrap.xf
export interface CoordFine {
    // 780 obf: bootstrap.xf._bi
    method_7(
        arg0?:
            | number
            | CoordFine
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: undefined;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 780 obf: bootstrap.level
                  level: number;
                  // 780 obf: bootstrap._gqs
                  field_953: ArrayLike<number>;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 780 obf: bootstrap.xf.set
    set(arg0: CoordFine): void;

    // 780 obf: bootstrap.xf._lwl
    method_778(arg0: {
        // 780 obf: bootstrap._gqs
        field_953: ArrayLike<number>;
    }): number;

    // 780 obf: bootstrap.xf._bez
    method_779(arg0: CoordFine): boolean;

    // 780 obf: bootstrap.xf._lwn
    method_780(arg0: number): number;

    // 780 obf: bootstrap.xf.toString
    toString(arg0: unknown): string;

    // 780 obf: bootstrap.xf._lwo
    method_781(): {
        // 780 obf: bootstrap.xf.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 780 obf: bootstrap.level
                      level?: number;
                      // 780 obf: bootstrap._gqs
                      field_953?: undefined;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 780 obf: bootstrap.level
                      level: number;
                      // 780 obf: bootstrap._gqs
                      field_953: ArrayLike<number>;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 780 obf: bootstrap.xf.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 780 obf: bootstrap.level
                      level?: number;
                      // 780 obf: bootstrap._gqs
                      field_953?: undefined;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 780 obf: bootstrap.level
                      level: number;
                      // 780 obf: bootstrap._gqs
                      field_953: ArrayLike<number>;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 780 obf: bootstrap.xf.prototype
        prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_778' | 'method_779' | 'method_780' | 'toString' | 'method_781'>;

        // 780 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 780 obf: bootstrap.xf.level
    level: number;
    // 780 obf: bootstrap.xf._gqs
    field_953: Float32Array;
    // 780 obf: bootstrap.xf.x
    x: number;
    // 780 obf: bootstrap.xf.y
    y: number;
    // 780 obf: bootstrap.xf._bnf
    field_954: number;
}

// 780 obf: bootstrap.xf

// Candidate method: _bez = equals
// Candidate method: _bi = init

// 780 obf: bootstrap.xf.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 780 obf: bootstrap.level
              level?: number;
              // 780 obf: bootstrap._gqs
              field_953?: undefined;
              // 780 obf: bootstrap.x
              x?: number;
              // 780 obf: bootstrap._bnf
              field_954?: number;
              // 780 obf: bootstrap.y
              y?: number;
              // 780 obf: bootstrap._chs
              field_955?: { level: number; field_953: ArrayLike<number> };
              // 780 obf: bootstrap._ju
              field_49?: { g1: () => number; g4s: () => number };
          }
        | {
              // 780 obf: bootstrap.level
              level: number;
              // 780 obf: bootstrap._gqs
              field_953: ArrayLike<number>;
              // 780 obf: bootstrap.x
              x?: number;
              // 780 obf: bootstrap._bnf
              field_954?: number;
              // 780 obf: bootstrap.y
              y?: number;
              // 780 obf: bootstrap._chs
              field_955?: { level: number; field_953: ArrayLike<number> };
              // 780 obf: bootstrap._ju
              field_49?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_953 = new Float32Array(3);
    this.method_7(arg0, arg1, arg2, arg3);
} as {
    // 780 obf: bootstrap.xf.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: undefined;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 780 obf: bootstrap.level
                  level: number;
                  // 780 obf: bootstrap._gqs
                  field_953: ArrayLike<number>;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 780 obf: bootstrap.xf.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: undefined;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 780 obf: bootstrap.level
                  level: number;
                  // 780 obf: bootstrap._gqs
                  field_953: ArrayLike<number>;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 780 obf: bootstrap.xf.prototype
    prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_778' | 'method_779' | 'method_780' | 'toString' | 'method_781'>;

    // 780 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 780 obf: bootstrap.xf
class CoordFineMethods {
    // 780 obf: bootstrap.xf._bi
    method_7(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 780 obf: bootstrap.level
                  level?: number;
                  // 780 obf: bootstrap._gqs
                  field_953?: undefined;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 780 obf: bootstrap.level
                  level: number;
                  // 780 obf: bootstrap._gqs
                  field_953: ArrayLike<number>;
                  // 780 obf: bootstrap.x
                  x?: number;
                  // 780 obf: bootstrap._bnf
                  field_954?: number;
                  // 780 obf: bootstrap.y
                  y?: number;
                  // 780 obf: bootstrap._chs
                  field_955?: { level: number; field_953: ArrayLike<number> };
                  // 780 obf: bootstrap._ju
                  field_49?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_953[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_953[1] = arg2;
                        this.field_953[2] = arg3;
                    } else {
                        this.field_953[1] = 0;
                        this.field_953[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_953[0] = arg1[0];
                    this.field_953[1] = arg1[1];
                    this.field_953[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_953 !== undefined)) {
                this.level = arg0.level;
                this.field_953[0] = arg0.field_953[0];
                this.field_953[1] = arg0.field_953[1];
                this.field_953[2] = arg0.field_953[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_954 !== undefined) {
                this.level = arg0.level;
                this.field_953[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_953[1] = arg0.y;
                }
                this.field_953[2] = arg0.field_954;
            } else if (arg0.field_955 !== undefined) {
                this.level = arg0.field_955.level;
                this.field_953[0] = arg0.field_955.field_953[0];
                this.field_953[1] = arg0.field_955.field_953[1];
                this.field_953[2] = arg0.field_955.field_953[2];
            } else if (arg0.field_49 !== undefined) {
                this.level = arg0.field_49.g1();
                this.x = arg0.field_49.g4s();
                this.y = arg0.field_49.g4s();
                this.field_954 = arg0.field_49.g4s();
            }
        }
    }

    // 780 obf: bootstrap.xf.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_953[0] = arg0.field_953[0];
        this.field_953[1] = arg0.field_953[1];
        this.field_953[2] = arg0.field_953[2];
    }

    // 780 obf: bootstrap.xf._lwl
    method_778(
        this: CoordFine,
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_953[0] - this.field_953[0];
        const var2 = arg0.field_953[2] - this.field_953[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 780 obf: bootstrap.xf._bez
    method_779(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_953[0] === arg0.field_953[0] &&
            this.field_953[1] === arg0.field_953[1] &&
            this.field_953[2] === arg0.field_953[2]
        );
    }

    // 780 obf: bootstrap.xf._lwn
    method_780(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_953[arg0] / MapConstants.field_937);
    }

    // 780 obf: bootstrap.xf.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_953[0] / 32768) +
                ',' +
                Math.floor(this.field_953[1] / 32768) +
                ',' +
                Math.floor((this.field_953[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_953[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_953[0] + ',' + this.field_953[1] + ',' + this.field_953[2] + ')';
        }
    }

    // 780 obf: bootstrap.xf._lwo
    method_781(): {
        // 780 obf: bootstrap.xf.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 780 obf: bootstrap.level
                      level?: number;
                      // 780 obf: bootstrap._gqs
                      field_953?: undefined;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 780 obf: bootstrap.level
                      level: number;
                      // 780 obf: bootstrap._gqs
                      field_953: ArrayLike<number>;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 780 obf: bootstrap.xf.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 780 obf: bootstrap.level
                      level?: number;
                      // 780 obf: bootstrap._gqs
                      field_953?: undefined;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 780 obf: bootstrap.level
                      level: number;
                      // 780 obf: bootstrap._gqs
                      field_953: ArrayLike<number>;
                      // 780 obf: bootstrap.x
                      x?: number;
                      // 780 obf: bootstrap._bnf
                      field_954?: number;
                      // 780 obf: bootstrap.y
                      y?: number;
                      // 780 obf: bootstrap._chs
                      field_955?: { level: number; field_953: ArrayLike<number> };
                      // 780 obf: bootstrap._ju
                      field_49?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 780 obf: bootstrap.xf.prototype
        prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_778' | 'method_779' | 'method_780' | 'toString' | 'method_781'>;

        // 780 mapped synthetic member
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

// 780 obf: bootstrap.xf
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 780 obf: bootstrap.level
              level?: number;
              // 780 obf: bootstrap._gqs
              field_953?: undefined;
              // 780 obf: bootstrap.x
              x?: number;
              // 780 obf: bootstrap._bnf
              field_954?: number;
              // 780 obf: bootstrap.y
              y?: number;
              // 780 obf: bootstrap._chs
              field_955?: { level: number; field_953: ArrayLike<number> };
              // 780 obf: bootstrap._ju
              field_49?: { g1: () => number; g4s: () => number };
          }
        | {
              // 780 obf: bootstrap.level
              level: number;
              // 780 obf: bootstrap._gqs
              field_953: ArrayLike<number>;
              // 780 obf: bootstrap.x
              x?: number;
              // 780 obf: bootstrap._bnf
              field_954?: number;
              // 780 obf: bootstrap.y
              y?: number;
              // 780 obf: bootstrap._chs
              field_955?: { level: number; field_953: ArrayLike<number> };
              // 780 obf: bootstrap._ju
              field_49?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
