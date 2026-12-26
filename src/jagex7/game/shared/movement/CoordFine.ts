import { MapConstants } from '../../../constants/MapConstants';

// 783 obf: bootstrap.bsl
export interface CoordFine {
    // 783 obf: bootstrap.bsl._bg
    method_1(
        arg0?:
            | number
            | CoordFine
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: undefined;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 783 obf: bootstrap.level
                  level: number;
                  // 783 obf: bootstrap._gqk
                  field_1452: ArrayLike<number>;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 783 obf: bootstrap.bsl.set
    set(arg0: CoordFine): void;

    // 783 obf: bootstrap.bsl._lvu
    method_1830(arg0: {
        // 783 obf: bootstrap._gqk
        field_1452: ArrayLike<number>;
    }): number;

    // 783 obf: bootstrap.bsl._bep
    method_1759(arg0: CoordFine): boolean;

    // 783 obf: bootstrap.bsl._lvv
    method_1831(arg0: number): number;

    // 783 obf: bootstrap.bsl.toString
    toString(arg0: unknown): string;

    // 783 obf: bootstrap.bsl._lvw
    method_1832(): {
        // 783 obf: bootstrap.bsl.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 783 obf: bootstrap.level
                      level?: number;
                      // 783 obf: bootstrap._gqk
                      field_1452?: undefined;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 783 obf: bootstrap.level
                      level: number;
                      // 783 obf: bootstrap._gqk
                      field_1452: ArrayLike<number>;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 783 obf: bootstrap.bsl.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 783 obf: bootstrap.level
                      level?: number;
                      // 783 obf: bootstrap._gqk
                      field_1452?: undefined;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 783 obf: bootstrap.level
                      level: number;
                      // 783 obf: bootstrap._gqk
                      field_1452: ArrayLike<number>;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 783 obf: bootstrap.bsl.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1830' | 'method_1759' | 'method_1831' | 'toString' | 'method_1832'>;

        // 783 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 783 obf: bootstrap.bsl.level
    level: number;
    // 783 obf: bootstrap.bsl._gqk
    field_1452: Float32Array;
    // 783 obf: bootstrap.bsl.x
    x: number;
    // 783 obf: bootstrap.bsl.y
    y: number;
    // 783 obf: bootstrap.bsl._bmu
    field_1784: number;
}

// 783 obf: bootstrap.bsl

// Candidate method: _bep = equals
// Candidate method: _bg = init

// 783 obf: bootstrap.bsl.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 783 obf: bootstrap.level
              level?: number;
              // 783 obf: bootstrap._gqk
              field_1452?: undefined;
              // 783 obf: bootstrap.x
              x?: number;
              // 783 obf: bootstrap._bmu
              field_1784?: number;
              // 783 obf: bootstrap.y
              y?: number;
              // 783 obf: bootstrap._chj
              field_1785?: { level: number; field_1452: ArrayLike<number> };
              // 783 obf: bootstrap._jz
              field_1518?: { g1: () => number; g4s: () => number };
          }
        | {
              // 783 obf: bootstrap.level
              level: number;
              // 783 obf: bootstrap._gqk
              field_1452: ArrayLike<number>;
              // 783 obf: bootstrap.x
              x?: number;
              // 783 obf: bootstrap._bmu
              field_1784?: number;
              // 783 obf: bootstrap.y
              y?: number;
              // 783 obf: bootstrap._chj
              field_1785?: { level: number; field_1452: ArrayLike<number> };
              // 783 obf: bootstrap._jz
              field_1518?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_1452 = new Float32Array(3);
    this.method_1(arg0, arg1, arg2, arg3);
} as {
    // 783 obf: bootstrap.bsl.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: undefined;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 783 obf: bootstrap.level
                  level: number;
                  // 783 obf: bootstrap._gqk
                  field_1452: ArrayLike<number>;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 783 obf: bootstrap.bsl.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: undefined;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 783 obf: bootstrap.level
                  level: number;
                  // 783 obf: bootstrap._gqk
                  field_1452: ArrayLike<number>;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 783 obf: bootstrap.bsl.prototype
    prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1830' | 'method_1759' | 'method_1831' | 'toString' | 'method_1832'>;

    // 783 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 783 obf: bootstrap.bsl
class CoordFineMethods {
    // 783 obf: bootstrap.bsl._bg
    method_1(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 783 obf: bootstrap.level
                  level?: number;
                  // 783 obf: bootstrap._gqk
                  field_1452?: undefined;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 783 obf: bootstrap.level
                  level: number;
                  // 783 obf: bootstrap._gqk
                  field_1452: ArrayLike<number>;
                  // 783 obf: bootstrap.x
                  x?: number;
                  // 783 obf: bootstrap._bmu
                  field_1784?: number;
                  // 783 obf: bootstrap.y
                  y?: number;
                  // 783 obf: bootstrap._chj
                  field_1785?: { level: number; field_1452: ArrayLike<number> };
                  // 783 obf: bootstrap._jz
                  field_1518?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_1452[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_1452[1] = arg2;
                        this.field_1452[2] = arg3;
                    } else {
                        this.field_1452[1] = 0;
                        this.field_1452[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_1452[0] = arg1[0];
                    this.field_1452[1] = arg1[1];
                    this.field_1452[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_1452 !== undefined)) {
                this.level = arg0.level;
                this.field_1452[0] = arg0.field_1452[0];
                this.field_1452[1] = arg0.field_1452[1];
                this.field_1452[2] = arg0.field_1452[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1784 !== undefined) {
                this.level = arg0.level;
                this.field_1452[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_1452[1] = arg0.y;
                }
                this.field_1452[2] = arg0.field_1784;
            } else if (arg0.field_1785 !== undefined) {
                this.level = arg0.field_1785.level;
                this.field_1452[0] = arg0.field_1785.field_1452[0];
                this.field_1452[1] = arg0.field_1785.field_1452[1];
                this.field_1452[2] = arg0.field_1785.field_1452[2];
            } else if (arg0.field_1518 !== undefined) {
                this.level = arg0.field_1518.g1();
                this.x = arg0.field_1518.g4s();
                this.y = arg0.field_1518.g4s();
                this.field_1784 = arg0.field_1518.g4s();
            }
        }
    }

    // 783 obf: bootstrap.bsl.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_1452[0] = arg0.field_1452[0];
        this.field_1452[1] = arg0.field_1452[1];
        this.field_1452[2] = arg0.field_1452[2];
    }

    // 783 obf: bootstrap.bsl._lvu
    method_1830(
        this: CoordFine,
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_1452[0] - this.field_1452[0];
        const var2 = arg0.field_1452[2] - this.field_1452[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 783 obf: bootstrap.bsl._bep
    method_1759(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_1452[0] === arg0.field_1452[0] &&
            this.field_1452[1] === arg0.field_1452[1] &&
            this.field_1452[2] === arg0.field_1452[2]
        );
    }

    // 783 obf: bootstrap.bsl._lvv
    method_1831(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_1452[arg0] / MapConstants.field_1586);
    }

    // 783 obf: bootstrap.bsl.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_1452[0] / 32768) +
                ',' +
                Math.floor(this.field_1452[1] / 32768) +
                ',' +
                Math.floor((this.field_1452[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_1452[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_1452[0] + ',' + this.field_1452[1] + ',' + this.field_1452[2] + ')';
        }
    }

    // 783 obf: bootstrap.bsl._lvw
    method_1832(): {
        // 783 obf: bootstrap.bsl.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 783 obf: bootstrap.level
                      level?: number;
                      // 783 obf: bootstrap._gqk
                      field_1452?: undefined;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 783 obf: bootstrap.level
                      level: number;
                      // 783 obf: bootstrap._gqk
                      field_1452: ArrayLike<number>;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 783 obf: bootstrap.bsl.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 783 obf: bootstrap.level
                      level?: number;
                      // 783 obf: bootstrap._gqk
                      field_1452?: undefined;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 783 obf: bootstrap.level
                      level: number;
                      // 783 obf: bootstrap._gqk
                      field_1452: ArrayLike<number>;
                      // 783 obf: bootstrap.x
                      x?: number;
                      // 783 obf: bootstrap._bmu
                      field_1784?: number;
                      // 783 obf: bootstrap.y
                      y?: number;
                      // 783 obf: bootstrap._chj
                      field_1785?: { level: number; field_1452: ArrayLike<number> };
                      // 783 obf: bootstrap._jz
                      field_1518?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 783 obf: bootstrap.bsl.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1830' | 'method_1759' | 'method_1831' | 'toString' | 'method_1832'>;

        // 783 mapped synthetic member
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

// 783 obf: bootstrap.bsl
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 783 obf: bootstrap.level
              level?: number;
              // 783 obf: bootstrap._gqk
              field_1452?: undefined;
              // 783 obf: bootstrap.x
              x?: number;
              // 783 obf: bootstrap._bmu
              field_1784?: number;
              // 783 obf: bootstrap.y
              y?: number;
              // 783 obf: bootstrap._chj
              field_1785?: { level: number; field_1452: ArrayLike<number> };
              // 783 obf: bootstrap._jz
              field_1518?: { g1: () => number; g4s: () => number };
          }
        | {
              // 783 obf: bootstrap.level
              level: number;
              // 783 obf: bootstrap._gqk
              field_1452: ArrayLike<number>;
              // 783 obf: bootstrap.x
              x?: number;
              // 783 obf: bootstrap._bmu
              field_1784?: number;
              // 783 obf: bootstrap.y
              y?: number;
              // 783 obf: bootstrap._chj
              field_1785?: { level: number; field_1452: ArrayLike<number> };
              // 783 obf: bootstrap._jz
              field_1518?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
