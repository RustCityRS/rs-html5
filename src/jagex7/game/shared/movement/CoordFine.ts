import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';

// 858 obf: bootstrap.ff
export interface CoordFine {
    // 858 obf: bootstrap.ff._bf
    method_7(
        arg0?:
            | number
            | CoordFine
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: undefined;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              }
            | {
                  // 858 obf: bootstrap.level
                  level: number;
                  // 858 obf: bootstrap._gwe
                  field_851: ArrayLike<number>;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;

    // 858 obf: bootstrap.ff.set
    set(arg0: CoordFine): void;

    // 858 obf: bootstrap.ff._mlf
    method_823(arg0: {
        // 858 obf: bootstrap._gwe
        field_851: ArrayLike<number>;
    }): number;

    // 858 obf: bootstrap.ff._bfn
    equals(arg0: CoordFine): boolean;

    // 858 obf: bootstrap.ff._mlh
    method_824(arg0: number): number;

    // 858 obf: bootstrap.ff.toString
    toString(arg0: unknown): string;

    // 858 obf: bootstrap.ff._mli
    method_825(): {
        // 858 obf: bootstrap.ff.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 858 obf: bootstrap.level
                      level?: number;
                      // 858 obf: bootstrap._gwe
                      field_851?: undefined;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  }
                | {
                      // 858 obf: bootstrap.level
                      level: number;
                      // 858 obf: bootstrap._gwe
                      field_851: ArrayLike<number>;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 858 obf: bootstrap.ff.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 858 obf: bootstrap.level
                      level?: number;
                      // 858 obf: bootstrap._gwe
                      field_851?: undefined;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  }
                | {
                      // 858 obf: bootstrap.level
                      level: number;
                      // 858 obf: bootstrap._gwe
                      field_851: ArrayLike<number>;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 858 obf: bootstrap.ff.prototype
        prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_823' | 'equals' | 'method_824' | 'toString' | 'method_825'>;

        // 858 mapped synthetic member
        [Symbol.hasInstance](value: unknown): value is CoordFine;
    };
    // 858 obf: bootstrap.ff.level
    level: number;
    // 858 obf: bootstrap.ff._gwe
    field_851: Float32Array;
    // 858 obf: bootstrap.ff.x
    x: number;
    // 858 obf: bootstrap.ff.y
    y: number;
    // 858 obf: bootstrap.ff._bnu
    z: number;
}

// 858 obf: bootstrap.ff

// Candidate method: _bf = init

// 858 obf: bootstrap.ff.<init>
const CoordFineInitializer = function CoordFineInitializer(
    this: CoordFine,
    arg0?:
        | number
        | CoordFine
        | {
              // 858 obf: bootstrap.level
              level?: number;
              // 858 obf: bootstrap._gwe
              field_851?: undefined;
              // 858 obf: bootstrap.x
              x?: number;
              // 858 obf: bootstrap._bnu
              z?: number;
              // 858 obf: bootstrap.y
              y?: number;
              // 858 obf: bootstrap._cis
              field_852?: { level: number; field_851: ArrayLike<number> };
              // 858 obf: bootstrap._kb
              field_853?: Packet;
          }
        | {
              // 858 obf: bootstrap.level
              level: number;
              // 858 obf: bootstrap._gwe
              field_851: ArrayLike<number>;
              // 858 obf: bootstrap.x
              x?: number;
              // 858 obf: bootstrap._bnu
              z?: number;
              // 858 obf: bootstrap.y
              y?: number;
              // 858 obf: bootstrap._cis
              field_852?: { level: number; field_851: ArrayLike<number> };
              // 858 obf: bootstrap._kb
              field_853?: Packet;
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
): void {
    this.level = -1;
    this.field_851 = new Float32Array(3);
    this.method_7(arg0, arg1, arg2, arg3);
} as {
    // 858 obf: bootstrap.ff.<init>
    new (
        arg0?:
            | number
            | CoordFine
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: undefined;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              }
            | {
                  // 858 obf: bootstrap.level
                  level: number;
                  // 858 obf: bootstrap._gwe
                  field_851: ArrayLike<number>;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): CoordFine;

    // 858 obf: bootstrap.ff.<init>
    (
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: undefined;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              }
            | {
                  // 858 obf: bootstrap.level
                  level: number;
                  // 858 obf: bootstrap._gwe
                  field_851: ArrayLike<number>;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void;
    // 858 obf: bootstrap.ff.prototype
    prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_823' | 'equals' | 'method_824' | 'toString' | 'method_825'>;

    // 858 mapped synthetic member
    [Symbol.hasInstance](value: unknown): value is CoordFine;
};
// 858 obf: bootstrap.ff
class CoordFineMethods {
    // 858 obf: bootstrap.ff._bf
    method_7(
        this: CoordFine,
        arg0?:
            | number
            | CoordFine
            | {
                  // 858 obf: bootstrap.level
                  level?: number;
                  // 858 obf: bootstrap._gwe
                  field_851?: undefined;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              }
            | {
                  // 858 obf: bootstrap.level
                  level: number;
                  // 858 obf: bootstrap._gwe
                  field_851: ArrayLike<number>;
                  // 858 obf: bootstrap.x
                  x?: number;
                  // 858 obf: bootstrap._bnu
                  z?: number;
                  // 858 obf: bootstrap.y
                  y?: number;
                  // 858 obf: bootstrap._cis
                  field_852?: { level: number; field_851: ArrayLike<number> };
                  // 858 obf: bootstrap._kb
                  field_853?: Packet;
              },
        arg1?: number | Float32Array,
        arg2?: number,
        arg3?: number
    ): void {
        if (arg0 !== undefined) {
            if (typeof arg0 === 'number') {
                this.level = arg0;
                if (typeof arg1 === 'number' && typeof arg2 === 'number') {
                    this.field_851[0] = arg1;
                    if (typeof arg3 === 'number') {
                        this.field_851[1] = arg2;
                        this.field_851[2] = arg3;
                    } else {
                        this.field_851[1] = 0;
                        this.field_851[2] = arg2;
                    }
                } else if (arg1 instanceof Float32Array && arg1.length === 3) {
                    this.field_851[0] = arg1[0];
                    this.field_851[1] = arg1[1];
                    this.field_851[2] = arg1[2];
                }
            } else if (arg0 instanceof CoordFineInitializer || (arg0.level !== undefined && arg0.field_851 !== undefined)) {
                this.level = arg0.level;
                this.field_851[0] = arg0.field_851[0];
                this.field_851[1] = arg0.field_851[1];
                this.field_851[2] = arg0.field_851[2];
            } else if (arg0.level !== undefined && arg0.x !== undefined && arg0.z !== undefined) {
                this.level = arg0.level;
                this.field_851[0] = arg0.x;
                if (arg0.y !== undefined) {
                    this.field_851[1] = arg0.y;
                }
                this.field_851[2] = arg0.z;
            } else if (arg0.field_852 !== undefined) {
                this.level = arg0.field_852.level;
                this.field_851[0] = arg0.field_852.field_851[0];
                this.field_851[1] = arg0.field_852.field_851[1];
                this.field_851[2] = arg0.field_852.field_851[2];
            } else if (arg0.field_853 !== undefined) {
                this.level = arg0.field_853.g1();
                this.x = arg0.field_853.g4s();
                this.y = arg0.field_853.g4s();
                this.z = arg0.field_853.g4s();
            }
        }
    }

    // 858 obf: bootstrap.ff.set
    set(this: CoordFine, arg0: CoordFine): void {
        this.level = arg0.level;
        this.field_851[0] = arg0.field_851[0];
        this.field_851[1] = arg0.field_851[1];
        this.field_851[2] = arg0.field_851[2];
    }

    // 858 obf: bootstrap.ff._mlf
    method_823(
        this: CoordFine,
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        }
    ): number {
        const var1 = arg0.field_851[0] - this.field_851[0];
        const var2 = arg0.field_851[2] - this.field_851[2];
        return Math.sqrt(var1 * var1 + var2 * var2);
    }

    // 858 obf: bootstrap.ff._bfn
    equals(this: CoordFine, arg0: CoordFine): boolean {
        return (
            this.level === arg0.level &&
            this.field_851[0] === arg0.field_851[0] &&
            this.field_851[1] === arg0.field_851[1] &&
            this.field_851[2] === arg0.field_851[2]
        );
    }

    // 858 obf: bootstrap.ff._mlh
    method_824(this: CoordFine, arg0: number): number {
        return Math.floor(this.field_851[arg0] / MapConstants.FINE_PER_TILE);
    }

    // 858 obf: bootstrap.ff.toString
    toString(this: CoordFine, arg0: unknown): string {
        if (arg0) {
            return (
                '(' +
                this.level +
                ',' +
                Math.floor(this.field_851[0] / 32768) +
                ',' +
                Math.floor(this.field_851[1] / 32768) +
                ',' +
                Math.floor((this.field_851[0] % 32768) / 512) +
                ',' +
                Math.floor((this.field_851[2] % 32768) / 512) +
                ')'
            );
        } else {
            return '(' + this.level + ',' + this.field_851[0] + ',' + this.field_851[1] + ',' + this.field_851[2] + ')';
        }
    }

    // 858 obf: bootstrap.ff._mli
    method_825(): {
        // 858 obf: bootstrap.ff.<init>
        new (
            arg0?:
                | number
                | CoordFine
                | {
                      // 858 obf: bootstrap.level
                      level?: number;
                      // 858 obf: bootstrap._gwe
                      field_851?: undefined;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  }
                | {
                      // 858 obf: bootstrap.level
                      level: number;
                      // 858 obf: bootstrap._gwe
                      field_851: ArrayLike<number>;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): CoordFine;

        // 858 obf: bootstrap.ff.<init>
        (
            this: CoordFine,
            arg0?:
                | number
                | CoordFine
                | {
                      // 858 obf: bootstrap.level
                      level?: number;
                      // 858 obf: bootstrap._gwe
                      field_851?: undefined;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  }
                | {
                      // 858 obf: bootstrap.level
                      level: number;
                      // 858 obf: bootstrap._gwe
                      field_851: ArrayLike<number>;
                      // 858 obf: bootstrap.x
                      x?: number;
                      // 858 obf: bootstrap._bnu
                      z?: number;
                      // 858 obf: bootstrap.y
                      y?: number;
                      // 858 obf: bootstrap._cis
                      field_852?: { level: number; field_851: ArrayLike<number> };
                      // 858 obf: bootstrap._kb
                      field_853?: Packet;
                  },
            arg1?: number | Float32Array,
            arg2?: number,
            arg3?: number
        ): void;
        // 858 obf: bootstrap.ff.prototype
        prototype: Pick<CoordFine, 'method_7' | 'set' | 'method_823' | 'equals' | 'method_824' | 'toString' | 'method_825'>;

        // 858 mapped synthetic member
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

// 858 obf: bootstrap.ff
export const CoordFine = function onCoordFine(
    arg0?:
        | number
        | CoordFine
        | {
              // 858 obf: bootstrap.level
              level?: number;
              // 858 obf: bootstrap._gwe
              field_851?: undefined;
              // 858 obf: bootstrap.x
              x?: number;
              // 858 obf: bootstrap._bnu
              z?: number;
              // 858 obf: bootstrap.y
              y?: number;
              // 858 obf: bootstrap._cis
              field_852?: { level: number; field_851: ArrayLike<number> };
              // 858 obf: bootstrap._kb
              field_853?: Packet;
          }
        | {
              // 858 obf: bootstrap.level
              level: number;
              // 858 obf: bootstrap._gwe
              field_851: ArrayLike<number>;
              // 858 obf: bootstrap.x
              x?: number;
              // 858 obf: bootstrap._bnu
              z?: number;
              // 858 obf: bootstrap.y
              y?: number;
              // 858 obf: bootstrap._cis
              field_852?: { level: number; field_851: ArrayLike<number> };
              // 858 obf: bootstrap._kb
              field_853?: Packet;
          },
    arg1?: number | Float32Array,
    arg2?: number,
    arg3?: number
) {
    return new CoordFineInitializer(arg0, arg1, arg2, arg3);
};
