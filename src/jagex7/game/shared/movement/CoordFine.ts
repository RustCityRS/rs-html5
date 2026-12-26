import { MapConstants } from '../../../constants/MapConstants';

// 854 obf: bootstrap.yu
export interface CoordFine {
    // 854 obf: bootstrap.yu._bg
    method_1(
        arg0?:
            | number
            | CoordFine
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: undefined;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 854 obf: bootstrap.level
                  level: number;
                  // 854 obf: bootstrap._gxi
                  field_1468: ArrayLike<number>;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 854 obf: bootstrap.yu.set
    set(arg0: CoordFine): void;

    // 854 obf: bootstrap.yu._mle
    method_1493(arg0: {
        // 854 obf: bootstrap._gxi
        field_1468: ArrayLike<number>;
    }): number;

    // 854 obf: bootstrap.yu._bew
    method_1494(arg0: CoordFine): boolean;

    // 854 obf: bootstrap.yu._mlf
    method_1495(arg0: number): number;

    // 854 obf: bootstrap.yu.toString
    toString(arg0: unknown): string;

    // 854 obf: bootstrap.yu._mlh
    method_1496(): {
        // 854 obf: bootstrap.yu.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 854 obf: bootstrap.level
                      level?: number;
                      // 854 obf: bootstrap._gxi
                      field_1468?: undefined;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 854 obf: bootstrap.level
                      level: number;
                      // 854 obf: bootstrap._gxi
                      field_1468: ArrayLike<number>;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 854 obf: bootstrap.yu.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 854 obf: bootstrap.level
                      level?: number;
                      // 854 obf: bootstrap._gxi
                      field_1468?: undefined;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 854 obf: bootstrap.level
                      level: number;
                      // 854 obf: bootstrap._gxi
                      field_1468: ArrayLike<number>;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 854 obf: bootstrap.yu.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1493' | 'method_1494' | 'method_1495' | 'toString' | 'method_1496'>;

        // 854 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 854 obf: bootstrap.yu.level
    level: number;
    // 854 obf: bootstrap.yu._gxi
    field_1468: Float32Array;
    // 854 obf: bootstrap.yu.x
    x: number;
    // 854 obf: bootstrap.yu.y
    y: number;
    // 854 obf: bootstrap.yu._bni
    field_948: number;
}

// 854 obf: bootstrap.yu

// Candidate method: _bew = equals
// Candidate method: _bg = init

// 854 obf: bootstrap.yu.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 854 obf: bootstrap.level
              level?: number;
              // 854 obf: bootstrap._gxi
              field_1468?: undefined;
              // 854 obf: bootstrap.x
              x?: number;
              // 854 obf: bootstrap._bni
              field_948?: number;
              // 854 obf: bootstrap.y
              y?: number;
              // 854 obf: bootstrap._chu
              field_1518?: { level: number; field_1468: ArrayLike<number> };
              // 854 obf: bootstrap._ko
              field_1519?: { g1: () => number; g4s: () => number };
          }
        | {
              // 854 obf: bootstrap.level
              level: number;
              // 854 obf: bootstrap._gxi
              field_1468: ArrayLike<number>;
              // 854 obf: bootstrap.x
              x?: number;
              // 854 obf: bootstrap._bni
              field_948?: number;
              // 854 obf: bootstrap.y
              y?: number;
              // 854 obf: bootstrap._chu
              field_1518?: { level: number; field_1468: ArrayLike<number> };
              // 854 obf: bootstrap._ko
              field_1519?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_1468 = new Float32Array(3);
    this.method_1(arg0, arg1, arg2, arg3);
} as {
    // 854 obf: bootstrap.yu.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: undefined;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 854 obf: bootstrap.level
                  level: number;
                  // 854 obf: bootstrap._gxi
                  field_1468: ArrayLike<number>;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 854 obf: bootstrap.yu.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: undefined;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 854 obf: bootstrap.level
                  level: number;
                  // 854 obf: bootstrap._gxi
                  field_1468: ArrayLike<number>;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 854 obf: bootstrap.yu.prototype
    prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1493' | 'method_1494' | 'method_1495' | 'toString' | 'method_1496'>;

    // 854 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 854 obf: bootstrap.yu
class CoordFineMethods {
    // 854 obf: bootstrap.yu._bg
    method_1(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 854 obf: bootstrap.level
                  level?: number;
                  // 854 obf: bootstrap._gxi
                  field_1468?: undefined;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 854 obf: bootstrap.level
                  level: number;
                  // 854 obf: bootstrap._gxi
                  field_1468: ArrayLike<number>;
                  // 854 obf: bootstrap.x
                  x?: number;
                  // 854 obf: bootstrap._bni
                  field_948?: number;
                  // 854 obf: bootstrap.y
                  y?: number;
                  // 854 obf: bootstrap._chu
                  field_1518?: { level: number; field_1468: ArrayLike<number> };
                  // 854 obf: bootstrap._ko
                  field_1519?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_1468[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_1468[1] = arg2;
                        this.field_1468[2] = arg3;
                    } else {
                        this.field_1468[1] = 0;
                        this.field_1468[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_1468[0] = arg1[0];
                    this.field_1468[1] = arg1[1];
                    this.field_1468[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_1468 !== undefined)) {
                this.level = arg0.level;
                this.field_1468[0] = arg0.field_1468[0];
                this.field_1468[1] = arg0.field_1468[1];
                this.field_1468[2] = arg0.field_1468[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_948 !== undefined) {
                this.level = arg0.level;
                this.field_1468[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_1468[1] = arg0.y;
                }
                this.field_1468[2] = arg0.field_948;
            } else if (arg0.field_1518 !== undefined) {
                this.level = arg0.field_1518.level;
                this.field_1468[0] = arg0.field_1518.field_1468[0];
                this.field_1468[1] = arg0.field_1518.field_1468[1];
                this.field_1468[2] = arg0.field_1518.field_1468[2];
            } else if (arg0.field_1519 !== undefined) {
                this.level = arg0.field_1519.g1();
                this.x = arg0.field_1519.g4s();
                this.y = arg0.field_1519.g4s();
                this.field_948 = arg0.field_1519.g4s();
            }
        }
    }

    // 854 obf: bootstrap.yu.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_1468[0] = arg0.field_1468[0];
        this.field_1468[1] = arg0.field_1468[1];
        this.field_1468[2] = arg0.field_1468[2];
    }

    // 854 obf: bootstrap.yu._mle
    method_1493(
        this: CoordFine,
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_1468[0] - this.field_1468[0];
        const var2 = arg0.field_1468[2] - this.field_1468[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 854 obf: bootstrap.yu._bew
    method_1494(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_1468[0] === arg0.field_1468[0] &&
            this.field_1468[1] === arg0.field_1468[1] &&
            this.field_1468[2] === arg0.field_1468[2]
        );
    }

    // 854 obf: bootstrap.yu._mlf
    method_1495(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_1468[arg0] / MapConstants.field_982);
    }

    // 854 obf: bootstrap.yu.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_1468[0] / 32768) +
                ',' +
                Math.floor(this.field_1468[1] / 32768) +
                ',' +
                Math.floor((this.field_1468[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_1468[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_1468[0] + ',' + this.field_1468[1] + ',' + this.field_1468[2] + ')';
        }
    }

    // 854 obf: bootstrap.yu._mlh
    method_1496(): {
        // 854 obf: bootstrap.yu.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 854 obf: bootstrap.level
                      level?: number;
                      // 854 obf: bootstrap._gxi
                      field_1468?: undefined;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 854 obf: bootstrap.level
                      level: number;
                      // 854 obf: bootstrap._gxi
                      field_1468: ArrayLike<number>;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 854 obf: bootstrap.yu.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 854 obf: bootstrap.level
                      level?: number;
                      // 854 obf: bootstrap._gxi
                      field_1468?: undefined;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 854 obf: bootstrap.level
                      level: number;
                      // 854 obf: bootstrap._gxi
                      field_1468: ArrayLike<number>;
                      // 854 obf: bootstrap.x
                      x?: number;
                      // 854 obf: bootstrap._bni
                      field_948?: number;
                      // 854 obf: bootstrap.y
                      y?: number;
                      // 854 obf: bootstrap._chu
                      field_1518?: { level: number; field_1468: ArrayLike<number> };
                      // 854 obf: bootstrap._ko
                      field_1519?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 854 obf: bootstrap.yu.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1493' | 'method_1494' | 'method_1495' | 'toString' | 'method_1496'>;

        // 854 mapped synthetic member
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

// 854 obf: bootstrap.yu
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 854 obf: bootstrap.level
              level?: number;
              // 854 obf: bootstrap._gxi
              field_1468?: undefined;
              // 854 obf: bootstrap.x
              x?: number;
              // 854 obf: bootstrap._bni
              field_948?: number;
              // 854 obf: bootstrap.y
              y?: number;
              // 854 obf: bootstrap._chu
              field_1518?: { level: number; field_1468: ArrayLike<number> };
              // 854 obf: bootstrap._ko
              field_1519?: { g1: () => number; g4s: () => number };
          }
        | {
              // 854 obf: bootstrap.level
              level: number;
              // 854 obf: bootstrap._gxi
              field_1468: ArrayLike<number>;
              // 854 obf: bootstrap.x
              x?: number;
              // 854 obf: bootstrap._bni
              field_948?: number;
              // 854 obf: bootstrap.y
              y?: number;
              // 854 obf: bootstrap._chu
              field_1518?: { level: number; field_1468: ArrayLike<number> };
              // 854 obf: bootstrap._ko
              field_1519?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
