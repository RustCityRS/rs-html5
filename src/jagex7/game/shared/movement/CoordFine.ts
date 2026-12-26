import { MapConstants } from '../../../constants/MapConstants';

// 831 obf: bootstrap.bpt
export interface CoordFine {
    // 831 obf: bootstrap.bpt._bg
    method_21(
        arg0?:
            | number
            | CoordFine
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: undefined;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 831 obf: bootstrap.level
                  level: number;
                  // 831 obf: bootstrap._gzb
                  field_1920: ArrayLike<number>;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 831 obf: bootstrap.bpt.set
    set(arg0: CoordFine): void;

    // 831 obf: bootstrap.bpt._mmk
    method_1544(arg0: {
        // 831 obf: bootstrap._gzb
        field_1920: ArrayLike<number>;
    }): number;

    // 831 obf: bootstrap.bpt._bfu
    method_336(arg0: CoordFine): boolean;

    // 831 obf: bootstrap.bpt._mmm
    method_1545(arg0: number): number;

    // 831 obf: bootstrap.bpt.toString
    toString(arg0: unknown): string;

    // 831 obf: bootstrap.bpt._mmo
    method_1546(): {
        // 831 obf: bootstrap.bpt.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 831 obf: bootstrap.level
                      level?: number;
                      // 831 obf: bootstrap._gzb
                      field_1920?: undefined;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 831 obf: bootstrap.level
                      level: number;
                      // 831 obf: bootstrap._gzb
                      field_1920: ArrayLike<number>;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 831 obf: bootstrap.bpt.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 831 obf: bootstrap.level
                      level?: number;
                      // 831 obf: bootstrap._gzb
                      field_1920?: undefined;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 831 obf: bootstrap.level
                      level: number;
                      // 831 obf: bootstrap._gzb
                      field_1920: ArrayLike<number>;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 831 obf: bootstrap.bpt.prototype
        prototype: Pick<CoordFine, 'method_21' | 'set' | 'method_1544' | 'method_336' | 'method_1545' | 'toString' | 'method_1546'>;

        // 831 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 831 obf: bootstrap.bpt.level
    level: number;
    // 831 obf: bootstrap.bpt._gzb
    field_1920: Float32Array;
    // 831 obf: bootstrap.bpt.x
    x: number;
    // 831 obf: bootstrap.bpt.y
    y: number;
    // 831 obf: bootstrap.bpt._bob
    field_1989: number;
}

// 831 obf: bootstrap.bpt

// Candidate method: _bfu = equals
// Candidate method: _bg = init

// 831 obf: bootstrap.bpt.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 831 obf: bootstrap.level
              level?: number;
              // 831 obf: bootstrap._gzb
              field_1920?: undefined;
              // 831 obf: bootstrap.x
              x?: number;
              // 831 obf: bootstrap._bob
              field_1989?: number;
              // 831 obf: bootstrap.y
              y?: number;
              // 831 obf: bootstrap._cij
              field_1990?: { level: number; field_1920: ArrayLike<number> };
              // 831 obf: bootstrap._kl
              field_1991?: { g1: () => number; g4s: () => number };
          }
        | {
              // 831 obf: bootstrap.level
              level: number;
              // 831 obf: bootstrap._gzb
              field_1920: ArrayLike<number>;
              // 831 obf: bootstrap.x
              x?: number;
              // 831 obf: bootstrap._bob
              field_1989?: number;
              // 831 obf: bootstrap.y
              y?: number;
              // 831 obf: bootstrap._cij
              field_1990?: { level: number; field_1920: ArrayLike<number> };
              // 831 obf: bootstrap._kl
              field_1991?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_1920 = new Float32Array(3);
    this.method_21(arg0, arg1, arg2, arg3);
} as {
    // 831 obf: bootstrap.bpt.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: undefined;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 831 obf: bootstrap.level
                  level: number;
                  // 831 obf: bootstrap._gzb
                  field_1920: ArrayLike<number>;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 831 obf: bootstrap.bpt.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: undefined;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 831 obf: bootstrap.level
                  level: number;
                  // 831 obf: bootstrap._gzb
                  field_1920: ArrayLike<number>;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 831 obf: bootstrap.bpt.prototype
    prototype: Pick<CoordFine, 'method_21' | 'set' | 'method_1544' | 'method_336' | 'method_1545' | 'toString' | 'method_1546'>;

    // 831 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 831 obf: bootstrap.bpt
class CoordFineMethods {
    // 831 obf: bootstrap.bpt._bg
    method_21(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 831 obf: bootstrap.level
                  level?: number;
                  // 831 obf: bootstrap._gzb
                  field_1920?: undefined;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 831 obf: bootstrap.level
                  level: number;
                  // 831 obf: bootstrap._gzb
                  field_1920: ArrayLike<number>;
                  // 831 obf: bootstrap.x
                  x?: number;
                  // 831 obf: bootstrap._bob
                  field_1989?: number;
                  // 831 obf: bootstrap.y
                  y?: number;
                  // 831 obf: bootstrap._cij
                  field_1990?: { level: number; field_1920: ArrayLike<number> };
                  // 831 obf: bootstrap._kl
                  field_1991?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_1920[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_1920[1] = arg2;
                        this.field_1920[2] = arg3;
                    } else {
                        this.field_1920[1] = 0;
                        this.field_1920[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_1920[0] = arg1[0];
                    this.field_1920[1] = arg1[1];
                    this.field_1920[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_1920 !== undefined)) {
                this.level = arg0.level;
                this.field_1920[0] = arg0.field_1920[0];
                this.field_1920[1] = arg0.field_1920[1];
                this.field_1920[2] = arg0.field_1920[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1989 !== undefined) {
                this.level = arg0.level;
                this.field_1920[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_1920[1] = arg0.y;
                }
                this.field_1920[2] = arg0.field_1989;
            } else if (arg0.field_1990 !== undefined) {
                this.level = arg0.field_1990.level;
                this.field_1920[0] = arg0.field_1990.field_1920[0];
                this.field_1920[1] = arg0.field_1990.field_1920[1];
                this.field_1920[2] = arg0.field_1990.field_1920[2];
            } else if (arg0.field_1991 !== undefined) {
                this.level = arg0.field_1991.g1();
                this.x = arg0.field_1991.g4s();
                this.y = arg0.field_1991.g4s();
                this.field_1989 = arg0.field_1991.g4s();
            }
        }
    }

    // 831 obf: bootstrap.bpt.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_1920[0] = arg0.field_1920[0];
        this.field_1920[1] = arg0.field_1920[1];
        this.field_1920[2] = arg0.field_1920[2];
    }

    // 831 obf: bootstrap.bpt._mmk
    method_1544(
        this: CoordFine,
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_1920[0] - this.field_1920[0];
        const var2 = arg0.field_1920[2] - this.field_1920[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 831 obf: bootstrap.bpt._bfu
    method_336(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_1920[0] === arg0.field_1920[0] &&
            this.field_1920[1] === arg0.field_1920[1] &&
            this.field_1920[2] === arg0.field_1920[2]
        );
    }

    // 831 obf: bootstrap.bpt._mmm
    method_1545(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_1920[arg0] / MapConstants.field_912);
    }

    // 831 obf: bootstrap.bpt.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_1920[0] / 32768) +
                ',' +
                Math.floor(this.field_1920[1] / 32768) +
                ',' +
                Math.floor((this.field_1920[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_1920[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_1920[0] + ',' + this.field_1920[1] + ',' + this.field_1920[2] + ')';
        }
    }

    // 831 obf: bootstrap.bpt._mmo
    method_1546(): {
        // 831 obf: bootstrap.bpt.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 831 obf: bootstrap.level
                      level?: number;
                      // 831 obf: bootstrap._gzb
                      field_1920?: undefined;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 831 obf: bootstrap.level
                      level: number;
                      // 831 obf: bootstrap._gzb
                      field_1920: ArrayLike<number>;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 831 obf: bootstrap.bpt.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 831 obf: bootstrap.level
                      level?: number;
                      // 831 obf: bootstrap._gzb
                      field_1920?: undefined;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 831 obf: bootstrap.level
                      level: number;
                      // 831 obf: bootstrap._gzb
                      field_1920: ArrayLike<number>;
                      // 831 obf: bootstrap.x
                      x?: number;
                      // 831 obf: bootstrap._bob
                      field_1989?: number;
                      // 831 obf: bootstrap.y
                      y?: number;
                      // 831 obf: bootstrap._cij
                      field_1990?: { level: number; field_1920: ArrayLike<number> };
                      // 831 obf: bootstrap._kl
                      field_1991?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 831 obf: bootstrap.bpt.prototype
        prototype: Pick<CoordFine, 'method_21' | 'set' | 'method_1544' | 'method_336' | 'method_1545' | 'toString' | 'method_1546'>;

        // 831 mapped synthetic member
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

// 831 obf: bootstrap.bpt
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 831 obf: bootstrap.level
              level?: number;
              // 831 obf: bootstrap._gzb
              field_1920?: undefined;
              // 831 obf: bootstrap.x
              x?: number;
              // 831 obf: bootstrap._bob
              field_1989?: number;
              // 831 obf: bootstrap.y
              y?: number;
              // 831 obf: bootstrap._cij
              field_1990?: { level: number; field_1920: ArrayLike<number> };
              // 831 obf: bootstrap._kl
              field_1991?: { g1: () => number; g4s: () => number };
          }
        | {
              // 831 obf: bootstrap.level
              level: number;
              // 831 obf: bootstrap._gzb
              field_1920: ArrayLike<number>;
              // 831 obf: bootstrap.x
              x?: number;
              // 831 obf: bootstrap._bob
              field_1989?: number;
              // 831 obf: bootstrap.y
              y?: number;
              // 831 obf: bootstrap._cij
              field_1990?: { level: number; field_1920: ArrayLike<number> };
              // 831 obf: bootstrap._kl
              field_1991?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
