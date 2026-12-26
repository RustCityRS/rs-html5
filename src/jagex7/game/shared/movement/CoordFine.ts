import { MapConstants } from '../../../constants/MapConstants';

// 855 obf: bootstrap.eu
export interface CoordFine {
    // 855 obf: bootstrap.eu._bg
    method_1(
        arg0?:
            | number
            | CoordFine
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: undefined;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 855 obf: bootstrap.level
                  level: number;
                  // 855 obf: bootstrap._gxm
                  field_1638: ArrayLike<number>;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 855 obf: bootstrap.eu.set
    set(arg0: CoordFine): void;

    // 855 obf: bootstrap.eu._mlp
    method_1780(arg0: {
        // 855 obf: bootstrap._gxm
        field_1638: ArrayLike<number>;
    }): number;

    // 855 obf: bootstrap.eu._beu
    method_1781(arg0: CoordFine): boolean;

    // 855 obf: bootstrap.eu._mlq
    method_1782(arg0: number): number;

    // 855 obf: bootstrap.eu.toString
    toString(arg0: unknown): string;

    // 855 obf: bootstrap.eu._mls
    method_1783(): {
        // 855 obf: bootstrap.eu.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 855 obf: bootstrap.level
                      level?: number;
                      // 855 obf: bootstrap._gxm
                      field_1638?: undefined;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 855 obf: bootstrap.level
                      level: number;
                      // 855 obf: bootstrap._gxm
                      field_1638: ArrayLike<number>;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 855 obf: bootstrap.eu.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 855 obf: bootstrap.level
                      level?: number;
                      // 855 obf: bootstrap._gxm
                      field_1638?: undefined;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 855 obf: bootstrap.level
                      level: number;
                      // 855 obf: bootstrap._gxm
                      field_1638: ArrayLike<number>;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 855 obf: bootstrap.eu.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1780' | 'method_1781' | 'method_1782' | 'toString' | 'method_1783'>;

        // 855 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 855 obf: bootstrap.eu.level
    level: number;
    // 855 obf: bootstrap.eu._gxm
    field_1638: Float32Array;
    // 855 obf: bootstrap.eu.x
    x: number;
    // 855 obf: bootstrap.eu.y
    y: number;
    // 855 obf: bootstrap.eu._bmz
    field_1636: number;
}

// 855 obf: bootstrap.eu

// Candidate method: _beu = equals
// Candidate method: _bg = init

// 855 obf: bootstrap.eu.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 855 obf: bootstrap.level
              level?: number;
              // 855 obf: bootstrap._gxm
              field_1638?: undefined;
              // 855 obf: bootstrap.x
              x?: number;
              // 855 obf: bootstrap._bmz
              field_1636?: number;
              // 855 obf: bootstrap.y
              y?: number;
              // 855 obf: bootstrap._che
              field_2062?: { level: number; field_1638: ArrayLike<number> };
              // 855 obf: bootstrap._kj
              field_2063?: { g1: () => number; g4s: () => number };
          }
        | {
              // 855 obf: bootstrap.level
              level: number;
              // 855 obf: bootstrap._gxm
              field_1638: ArrayLike<number>;
              // 855 obf: bootstrap.x
              x?: number;
              // 855 obf: bootstrap._bmz
              field_1636?: number;
              // 855 obf: bootstrap.y
              y?: number;
              // 855 obf: bootstrap._che
              field_2062?: { level: number; field_1638: ArrayLike<number> };
              // 855 obf: bootstrap._kj
              field_2063?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_1638 = new Float32Array(3);
    this.method_1(arg0, arg1, arg2, arg3);
} as {
    // 855 obf: bootstrap.eu.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: undefined;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 855 obf: bootstrap.level
                  level: number;
                  // 855 obf: bootstrap._gxm
                  field_1638: ArrayLike<number>;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 855 obf: bootstrap.eu.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: undefined;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 855 obf: bootstrap.level
                  level: number;
                  // 855 obf: bootstrap._gxm
                  field_1638: ArrayLike<number>;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 855 obf: bootstrap.eu.prototype
    prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1780' | 'method_1781' | 'method_1782' | 'toString' | 'method_1783'>;

    // 855 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 855 obf: bootstrap.eu
class CoordFineMethods {
    // 855 obf: bootstrap.eu._bg
    method_1(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 855 obf: bootstrap.level
                  level?: number;
                  // 855 obf: bootstrap._gxm
                  field_1638?: undefined;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 855 obf: bootstrap.level
                  level: number;
                  // 855 obf: bootstrap._gxm
                  field_1638: ArrayLike<number>;
                  // 855 obf: bootstrap.x
                  x?: number;
                  // 855 obf: bootstrap._bmz
                  field_1636?: number;
                  // 855 obf: bootstrap.y
                  y?: number;
                  // 855 obf: bootstrap._che
                  field_2062?: { level: number; field_1638: ArrayLike<number> };
                  // 855 obf: bootstrap._kj
                  field_2063?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_1638[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_1638[1] = arg2;
                        this.field_1638[2] = arg3;
                    } else {
                        this.field_1638[1] = 0;
                        this.field_1638[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_1638[0] = arg1[0];
                    this.field_1638[1] = arg1[1];
                    this.field_1638[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_1638 !== undefined)) {
                this.level = arg0.level;
                this.field_1638[0] = arg0.field_1638[0];
                this.field_1638[1] = arg0.field_1638[1];
                this.field_1638[2] = arg0.field_1638[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1636 !== undefined) {
                this.level = arg0.level;
                this.field_1638[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_1638[1] = arg0.y;
                }
                this.field_1638[2] = arg0.field_1636;
            } else if (arg0.field_2062 !== undefined) {
                this.level = arg0.field_2062.level;
                this.field_1638[0] = arg0.field_2062.field_1638[0];
                this.field_1638[1] = arg0.field_2062.field_1638[1];
                this.field_1638[2] = arg0.field_2062.field_1638[2];
            } else if (arg0.field_2063 !== undefined) {
                this.level = arg0.field_2063.g1();
                this.x = arg0.field_2063.g4s();
                this.y = arg0.field_2063.g4s();
                this.field_1636 = arg0.field_2063.g4s();
            }
        }
    }

    // 855 obf: bootstrap.eu.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_1638[0] = arg0.field_1638[0];
        this.field_1638[1] = arg0.field_1638[1];
        this.field_1638[2] = arg0.field_1638[2];
    }

    // 855 obf: bootstrap.eu._mlp
    method_1780(
        this: CoordFine,
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_1638[0] - this.field_1638[0];
        const var2 = arg0.field_1638[2] - this.field_1638[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 855 obf: bootstrap.eu._beu
    method_1781(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_1638[0] === arg0.field_1638[0] &&
            this.field_1638[1] === arg0.field_1638[1] &&
            this.field_1638[2] === arg0.field_1638[2]
        );
    }

    // 855 obf: bootstrap.eu._mlq
    method_1782(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_1638[arg0] / MapConstants.field_1418);
    }

    // 855 obf: bootstrap.eu.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_1638[0] / 32768) +
                ',' +
                Math.floor(this.field_1638[1] / 32768) +
                ',' +
                Math.floor((this.field_1638[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_1638[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_1638[0] + ',' + this.field_1638[1] + ',' + this.field_1638[2] + ')';
        }
    }

    // 855 obf: bootstrap.eu._mls
    method_1783(): {
        // 855 obf: bootstrap.eu.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 855 obf: bootstrap.level
                      level?: number;
                      // 855 obf: bootstrap._gxm
                      field_1638?: undefined;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 855 obf: bootstrap.level
                      level: number;
                      // 855 obf: bootstrap._gxm
                      field_1638: ArrayLike<number>;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 855 obf: bootstrap.eu.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 855 obf: bootstrap.level
                      level?: number;
                      // 855 obf: bootstrap._gxm
                      field_1638?: undefined;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 855 obf: bootstrap.level
                      level: number;
                      // 855 obf: bootstrap._gxm
                      field_1638: ArrayLike<number>;
                      // 855 obf: bootstrap.x
                      x?: number;
                      // 855 obf: bootstrap._bmz
                      field_1636?: number;
                      // 855 obf: bootstrap.y
                      y?: number;
                      // 855 obf: bootstrap._che
                      field_2062?: { level: number; field_1638: ArrayLike<number> };
                      // 855 obf: bootstrap._kj
                      field_2063?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 855 obf: bootstrap.eu.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1780' | 'method_1781' | 'method_1782' | 'toString' | 'method_1783'>;

        // 855 mapped synthetic member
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

// 855 obf: bootstrap.eu
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 855 obf: bootstrap.level
              level?: number;
              // 855 obf: bootstrap._gxm
              field_1638?: undefined;
              // 855 obf: bootstrap.x
              x?: number;
              // 855 obf: bootstrap._bmz
              field_1636?: number;
              // 855 obf: bootstrap.y
              y?: number;
              // 855 obf: bootstrap._che
              field_2062?: { level: number; field_1638: ArrayLike<number> };
              // 855 obf: bootstrap._kj
              field_2063?: { g1: () => number; g4s: () => number };
          }
        | {
              // 855 obf: bootstrap.level
              level: number;
              // 855 obf: bootstrap._gxm
              field_1638: ArrayLike<number>;
              // 855 obf: bootstrap.x
              x?: number;
              // 855 obf: bootstrap._bmz
              field_1636?: number;
              // 855 obf: bootstrap.y
              y?: number;
              // 855 obf: bootstrap._che
              field_2062?: { level: number; field_1638: ArrayLike<number> };
              // 855 obf: bootstrap._kj
              field_2063?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
