import { MapConstants } from '../../../constants/MapConstants';

// 822 obf: bootstrap.bny
export interface CoordFine {
    // 822 obf: bootstrap.bny._bg
    method_1(
        arg0?:
            | number
            | CoordFine
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: undefined;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 822 obf: bootstrap.level
                  level: number;
                  // 822 obf: bootstrap._gxd
                  field_1460: ArrayLike<number>;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 822 obf: bootstrap.bny.set
    set(arg0: CoordFine): void;

    // 822 obf: bootstrap.bny._mgm
    method_1565(arg0: {
        // 822 obf: bootstrap._gxd
        field_1460: ArrayLike<number>;
    }): number;

    // 822 obf: bootstrap.bny._bfd
    method_1124(arg0: CoordFine): boolean;

    // 822 obf: bootstrap.bny._mgo
    method_1566(arg0: number): number;

    // 822 obf: bootstrap.bny.toString
    toString(arg0: unknown): string;

    // 822 obf: bootstrap.bny._mgq
    method_1567(): {
        // 822 obf: bootstrap.bny.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 822 obf: bootstrap.level
                      level?: number;
                      // 822 obf: bootstrap._gxd
                      field_1460?: undefined;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 822 obf: bootstrap.level
                      level: number;
                      // 822 obf: bootstrap._gxd
                      field_1460: ArrayLike<number>;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 822 obf: bootstrap.bny.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 822 obf: bootstrap.level
                      level?: number;
                      // 822 obf: bootstrap._gxd
                      field_1460?: undefined;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 822 obf: bootstrap.level
                      level: number;
                      // 822 obf: bootstrap._gxd
                      field_1460: ArrayLike<number>;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 822 obf: bootstrap.bny.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1565' | 'method_1124' | 'method_1566' | 'toString' | 'method_1567'>;

        // 822 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 822 obf: bootstrap.bny.level
    level: number;
    // 822 obf: bootstrap.bny._gxd
    field_1460: Float32Array;
    // 822 obf: bootstrap.bny.x
    x: number;
    // 822 obf: bootstrap.bny.y
    y: number;
    // 822 obf: bootstrap.bny._bnc
    field_1519: number;
}

// 822 obf: bootstrap.bny

// Candidate method: _bfd = equals
// Candidate method: _bg = init

// 822 obf: bootstrap.bny.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 822 obf: bootstrap.level
              level?: number;
              // 822 obf: bootstrap._gxd
              field_1460?: undefined;
              // 822 obf: bootstrap.x
              x?: number;
              // 822 obf: bootstrap._bnc
              field_1519?: number;
              // 822 obf: bootstrap.y
              y?: number;
              // 822 obf: bootstrap._chk
              field_1520?: { level: number; field_1460: ArrayLike<number> };
              // 822 obf: bootstrap._kl
              field_1521?: { g1: () => number; g4s: () => number };
          }
        | {
              // 822 obf: bootstrap.level
              level: number;
              // 822 obf: bootstrap._gxd
              field_1460: ArrayLike<number>;
              // 822 obf: bootstrap.x
              x?: number;
              // 822 obf: bootstrap._bnc
              field_1519?: number;
              // 822 obf: bootstrap.y
              y?: number;
              // 822 obf: bootstrap._chk
              field_1520?: { level: number; field_1460: ArrayLike<number> };
              // 822 obf: bootstrap._kl
              field_1521?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_1460 = new Float32Array(3);
    this.method_1(arg0, arg1, arg2, arg3);
} as {
    // 822 obf: bootstrap.bny.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: undefined;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 822 obf: bootstrap.level
                  level: number;
                  // 822 obf: bootstrap._gxd
                  field_1460: ArrayLike<number>;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 822 obf: bootstrap.bny.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: undefined;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 822 obf: bootstrap.level
                  level: number;
                  // 822 obf: bootstrap._gxd
                  field_1460: ArrayLike<number>;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 822 obf: bootstrap.bny.prototype
    prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1565' | 'method_1124' | 'method_1566' | 'toString' | 'method_1567'>;

    // 822 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 822 obf: bootstrap.bny
class CoordFineMethods {
    // 822 obf: bootstrap.bny._bg
    method_1(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 822 obf: bootstrap.level
                  level?: number;
                  // 822 obf: bootstrap._gxd
                  field_1460?: undefined;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              }
            | {
                  // 822 obf: bootstrap.level
                  level: number;
                  // 822 obf: bootstrap._gxd
                  field_1460: ArrayLike<number>;
                  // 822 obf: bootstrap.x
                  x?: number;
                  // 822 obf: bootstrap._bnc
                  field_1519?: number;
                  // 822 obf: bootstrap.y
                  y?: number;
                  // 822 obf: bootstrap._chk
                  field_1520?: { level: number; field_1460: ArrayLike<number> };
                  // 822 obf: bootstrap._kl
                  field_1521?: { g1: () => number; g4s: () => number };
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_1460[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_1460[1] = arg2;
                        this.field_1460[2] = arg3;
                    } else {
                        this.field_1460[1] = 0;
                        this.field_1460[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_1460[0] = arg1[0];
                    this.field_1460[1] = arg1[1];
                    this.field_1460[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_1460 !== undefined)) {
                this.level = arg0.level;
                this.field_1460[0] = arg0.field_1460[0];
                this.field_1460[1] = arg0.field_1460[1];
                this.field_1460[2] = arg0.field_1460[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.field_1519 !== undefined) {
                this.level = arg0.level;
                this.field_1460[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_1460[1] = arg0.y;
                }
                this.field_1460[2] = arg0.field_1519;
            } else if (arg0.field_1520 !== undefined) {
                this.level = arg0.field_1520.level;
                this.field_1460[0] = arg0.field_1520.field_1460[0];
                this.field_1460[1] = arg0.field_1520.field_1460[1];
                this.field_1460[2] = arg0.field_1520.field_1460[2];
            } else if (arg0.field_1521 !== undefined) {
                this.level = arg0.field_1521.g1();
                this.x = arg0.field_1521.g4s();
                this.y = arg0.field_1521.g4s();
                this.field_1519 = arg0.field_1521.g4s();
            }
        }
    }

    // 822 obf: bootstrap.bny.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_1460[0] = arg0.field_1460[0];
        this.field_1460[1] = arg0.field_1460[1];
        this.field_1460[2] = arg0.field_1460[2];
    }

    // 822 obf: bootstrap.bny._mgm
    method_1565(
        this: CoordFine,
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_1460[0] - this.field_1460[0];
        const var2 = arg0.field_1460[2] - this.field_1460[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 822 obf: bootstrap.bny._bfd
    method_1124(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_1460[0] === arg0.field_1460[0] &&
            this.field_1460[1] === arg0.field_1460[1] &&
            this.field_1460[2] === arg0.field_1460[2]
        );
    }

    // 822 obf: bootstrap.bny._mgo
    method_1566(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_1460[arg0] / MapConstants.field_1133);
    }

    // 822 obf: bootstrap.bny.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_1460[0] / 32768) +
                ',' +
                Math.floor(this.field_1460[1] / 32768) +
                ',' +
                Math.floor((this.field_1460[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_1460[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_1460[0] + ',' + this.field_1460[1] + ',' + this.field_1460[2] + ')';
        }
    }

    // 822 obf: bootstrap.bny._mgq
    method_1567(): {
        // 822 obf: bootstrap.bny.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 822 obf: bootstrap.level
                      level?: number;
                      // 822 obf: bootstrap._gxd
                      field_1460?: undefined;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 822 obf: bootstrap.level
                      level: number;
                      // 822 obf: bootstrap._gxd
                      field_1460: ArrayLike<number>;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 822 obf: bootstrap.bny.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 822 obf: bootstrap.level
                      level?: number;
                      // 822 obf: bootstrap._gxd
                      field_1460?: undefined;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  }
                | {
                      // 822 obf: bootstrap.level
                      level: number;
                      // 822 obf: bootstrap._gxd
                      field_1460: ArrayLike<number>;
                      // 822 obf: bootstrap.x
                      x?: number;
                      // 822 obf: bootstrap._bnc
                      field_1519?: number;
                      // 822 obf: bootstrap.y
                      y?: number;
                      // 822 obf: bootstrap._chk
                      field_1520?: { level: number; field_1460: ArrayLike<number> };
                      // 822 obf: bootstrap._kl
                      field_1521?: { g1: () => number; g4s: () => number };
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 822 obf: bootstrap.bny.prototype
        prototype: Pick<CoordFine, 'method_1' | 'set' | 'method_1565' | 'method_1124' | 'method_1566' | 'toString' | 'method_1567'>;

        // 822 mapped synthetic member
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

// 822 obf: bootstrap.bny
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 822 obf: bootstrap.level
              level?: number;
              // 822 obf: bootstrap._gxd
              field_1460?: undefined;
              // 822 obf: bootstrap.x
              x?: number;
              // 822 obf: bootstrap._bnc
              field_1519?: number;
              // 822 obf: bootstrap.y
              y?: number;
              // 822 obf: bootstrap._chk
              field_1520?: { level: number; field_1460: ArrayLike<number> };
              // 822 obf: bootstrap._kl
              field_1521?: { g1: () => number; g4s: () => number };
          }
        | {
              // 822 obf: bootstrap.level
              level: number;
              // 822 obf: bootstrap._gxd
              field_1460: ArrayLike<number>;
              // 822 obf: bootstrap.x
              x?: number;
              // 822 obf: bootstrap._bnc
              field_1519?: number;
              // 822 obf: bootstrap.y
              y?: number;
              // 822 obf: bootstrap._chk
              field_1520?: { level: number; field_1460: ArrayLike<number> };
              // 822 obf: bootstrap._kl
              field_1521?: { g1: () => number; g4s: () => number };
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
