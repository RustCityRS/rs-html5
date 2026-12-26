import { console } from '../../../statement200';

// 858 obf: f.drz.b
// 858 obf: f.drz
export class Profiler {
    // 858 obf: f.drz.j
    static readonly #field_6096 = false;

    // 858 obf: f.drz.i
    static readonly #field_6097: Record<
        number,
        | ({
              // 858 obf: f._crj
              field_5433: boolean;
              // 858 obf: f._crl
              field_5434: number;
          } & {
              // 858 obf: f.name
              name: number;
              // 858 obf: f._crf
              field_5435: number;
              // 858 obf: f._crh
              field_5436: number;
              // 858 obf: f._crm
              field_5437: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 858 obf: f._crj
                        field_5433: boolean;
                        // 858 obf: f._crl
                        field_5434: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 858 obf: f.drz.h
    static #field_6098 = false;

    // 858 obf: f.drz.c
    static readonly #field_6099 = false;

    // 858 obf: f.drz.a
    static #method_4898(): number {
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
        if (!Profiler.#field_6098) {
            Profiler.#field_6098 = true;
        }
        return Date.now();
    }

    // 858 obf: f.drz.e
    static readonly #field_6100 = false;

    // 858 obf: f.drz.d
    static #method_4899(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 858 obf: f.drz.g
    static readonly #method_4900 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_6097[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_6097[arg0] = {
                name: arg0,
                field_5435: 0,
                field_5436: 0,
                field_5433: false,
                field_5434: 0,
                field_5437: {}
            };
        }
        let var2: {
            // 858 obf: f._crj
            field_5433: boolean;
            // 858 obf: f._crl
            field_5434: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_5433: false,
                    field_5434: 0
                };
            }
        }
        return var2;
    }) as {
        // 858 mapped synthetic constructor
        (name: number): {
            // 858 obf: f._crj
            field_5433: boolean;
            // 858 obf: f._crl
            field_5434: number;
        } & {
            // 858 obf: f.name
            name: number;
            // 858 obf: f._crf
            field_5435: number;
            // 858 obf: f._crh
            field_5436: number;
            // 858 obf: f._crm
            field_5437: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 858 obf: f._crj
                      field_5433: boolean;
                      // 858 obf: f._crl
                      field_5434: number;
                  }
                | undefined;
        };

        // 858 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 858 obf: f._crj
            field_5433: boolean;
            // 858 obf: f._crl
            field_5434: number;
        };
    };

    private constructor() {}

    // 858 obf: f.drz._crn
    static method_4252(arg0: number, arg1: number): void {
        if (Profiler.#field_6100 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_4899(arg0, arg1));
        }
        const var1 = Profiler.#method_4900(arg0, arg1);
        if (var1.field_5433) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_5433 = true;
        var1.field_5434 = Profiler.#method_4898();
    }

    // 858 obf: f.drz._crp
    static method_4253(arg0: number, arg1?: number): void {
        if (Profiler.#field_6100 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_4899(arg0, arg1));
        }
        const var1 = Profiler.#field_6097[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 858 obf: f._crj
                  field_5433: boolean;
                  // 858 obf: f._crl
                  field_5434: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_5433) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_5433 = false;
        const var3 = Profiler.#method_4898() - var2.field_5434;
        var1.field_5435 += var3;
        var1.field_5436++;
        if (Profiler.#field_6099) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_5437[var4] === undefined) {
                var1.field_5437[var4] = 1;
            } else {
                var1.field_5437[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 858 obf: f.drz._crq
    static method_4254(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_6097[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 858 obf: f._crj
                  field_5433: boolean;
                  // 858 obf: f._crl
                  field_5434: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_5433;
    }

    // 858 obf: f.drz._crs
    static method_4255(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_4900(arg0);
        var1.field_5436++;
        var1.field_5435 += arg1;
        if (Profiler.#field_6099) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_5437[var2] === undefined) {
                var1.field_5437[var2] = 1;
            } else {
                var1.field_5437[var2]++;
            }
        }
    }

    // 858 obf: f.drz._crt
    static method_4256(): void {}
}
