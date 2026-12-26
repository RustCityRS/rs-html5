import { console } from '../../../statement200';

// 855 obf: f.drz.b
// 855 obf: f.drz
export class Profiler {
    // 855 obf: f.drz.j
    static readonly #field_7812 = false;

    // 855 obf: f.drz.i
    static readonly #field_7813: Record<
        number,
        | ({
              // 855 obf: f._crj
              field_7156: boolean;
              // 855 obf: f._crl
              field_7157: number;
          } & {
              // 855 obf: f.name
              name: number;
              // 855 obf: f._crf
              field_7158: number;
              // 855 obf: f._crh
              field_7159: number;
              // 855 obf: f._crm
              field_7160: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 855 obf: f._crj
                        field_7156: boolean;
                        // 855 obf: f._crl
                        field_7157: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 855 obf: f.drz.h
    static #field_7814 = false;

    // 855 obf: f.drz.c
    static readonly #field_7815 = false;

    // 855 obf: f.drz.a
    static #method_6086(): number {
        let var1 = self;
        if (var1 === undefined) {
            var1 = window;
        }
        if (var1.performance !== undefined) {
            if (var1.performance.now !== undefined && var1.performance.timing !== undefined) {
                return var1.performance.now() + var1.performance.timing.navigationStart;
            }
            if ((var1.performance as Performance & { webkitNow(): number }).webkitNow !== undefined && var1.performance.timing !== undefined) {
                return (var1.performance as Performance & { webkitNow(): number }).webkitNow() + var1.performance.timing.navigationStart;
            }
        }
        if (!Profiler.#field_7814) {
            Profiler.#field_7814 = true;
        }
        return Date.now();
    }

    // 855 obf: f.drz.e
    static readonly #field_7816 = false;

    // 855 obf: f.drz.d
    static #method_6087(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 855 obf: f.drz.g
    static readonly #method_6088 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7813[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7813[arg0] = {
                name: arg0,
                field_7158: 0,
                field_7159: 0,
                field_7156: false,
                field_7157: 0,
                field_7160: {}
            };
        }
        let var2: {
            // 855 obf: f._crj
            field_7156: boolean;
            // 855 obf: f._crl
            field_7157: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_7156: false,
                    field_7157: 0
                };
            }
        }
        return var2;
    }) as {
        // 855 mapped synthetic constructor
        (name: number): {
            // 855 obf: f._crj
            field_7156: boolean;
            // 855 obf: f._crl
            field_7157: number;
        } & {
            // 855 obf: f.name
            name: number;
            // 855 obf: f._crf
            field_7158: number;
            // 855 obf: f._crh
            field_7159: number;
            // 855 obf: f._crm
            field_7160: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 855 obf: f._crj
                      field_7156: boolean;
                      // 855 obf: f._crl
                      field_7157: number;
                  }
                | undefined;
        };

        // 855 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 855 obf: f._crj
            field_7156: boolean;
            // 855 obf: f._crl
            field_7157: number;
        };
    };

    private constructor() {}

    // 855 obf: f.drz._crn
    static method_5453(arg0: number, arg1: number): void {
        if (Profiler.#field_7816 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_6087(arg0, arg1));
        }
        const var1 = Profiler.#method_6088(arg0, arg1);
        if (var1.field_7156) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_7156 = true;
        var1.field_7157 = Profiler.#method_6086();
    }

    // 855 obf: f.drz._crp
    static method_5454(arg0: number, arg1?: number): void {
        if (Profiler.#field_7816 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_6087(arg0, arg1));
        }
        const var1 = Profiler.#field_7813[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 855 obf: f._crj
                  field_7156: boolean;
                  // 855 obf: f._crl
                  field_7157: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_7156) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_7156 = false;
        const var3 = Profiler.#method_6086() - var2.field_7157;
        var1.field_7158 += var3;
        var1.field_7159++;
        if (Profiler.#field_7815) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_7160[var4] === undefined) {
                var1.field_7160[var4] = 1;
            } else {
                var1.field_7160[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 855 obf: f.drz._crq
    static method_5455(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7813[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 855 obf: f._crj
                  field_7156: boolean;
                  // 855 obf: f._crl
                  field_7157: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_7156;
    }

    // 855 obf: f.drz._crs
    static method_5456(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_6088(arg0);
        var1.field_7159++;
        var1.field_7158 += arg1;
        if (Profiler.#field_7815) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_7160[var2] === undefined) {
                var1.field_7160[var2] = 1;
            } else {
                var1.field_7160[var2]++;
            }
        }
    }

    // 855 obf: f.drz._crt
    static method_5457(): void {}
}
