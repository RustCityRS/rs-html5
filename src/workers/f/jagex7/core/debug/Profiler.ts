import { console } from '../../../statement200';

// 854 obf: f.drz.b
// 854 obf: f.drz
export class Profiler {
    // 854 obf: f.drz.j
    static readonly #field_7820 = false;

    // 854 obf: f.drz.i
    static readonly #field_7821: Record<
        number,
        | ({
              // 854 obf: f._crj
              field_7166: boolean;
              // 854 obf: f._crl
              field_7167: number;
          } & {
              // 854 obf: f.name
              name: number;
              // 854 obf: f._crf
              field_7168: number;
              // 854 obf: f._crh
              field_7169: number;
              // 854 obf: f._crm
              field_7170: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 854 obf: f._crj
                        field_7166: boolean;
                        // 854 obf: f._crl
                        field_7167: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 854 obf: f.drz.h
    static #field_7822 = false;

    // 854 obf: f.drz.c
    static readonly #field_7823 = false;

    // 854 obf: f.drz.a
    static #method_6081(): number {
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
        if (!Profiler.#field_7822) {
            Profiler.#field_7822 = true;
        }
        return Date.now();
    }

    // 854 obf: f.drz.e
    static readonly #field_7824 = false;

    // 854 obf: f.drz.d
    static #method_6082(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 854 obf: f.drz.g
    static readonly #method_6083 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7821[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7821[arg0] = {
                name: arg0,
                field_7168: 0,
                field_7169: 0,
                field_7166: false,
                field_7167: 0,
                field_7170: {}
            };
        }
        let var2: {
            // 854 obf: f._crj
            field_7166: boolean;
            // 854 obf: f._crl
            field_7167: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_7166: false,
                    field_7167: 0
                };
            }
        }
        return var2;
    }) as {
        // 854 mapped synthetic constructor
        (name: number): {
            // 854 obf: f._crj
            field_7166: boolean;
            // 854 obf: f._crl
            field_7167: number;
        } & {
            // 854 obf: f.name
            name: number;
            // 854 obf: f._crf
            field_7168: number;
            // 854 obf: f._crh
            field_7169: number;
            // 854 obf: f._crm
            field_7170: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 854 obf: f._crj
                      field_7166: boolean;
                      // 854 obf: f._crl
                      field_7167: number;
                  }
                | undefined;
        };

        // 854 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 854 obf: f._crj
            field_7166: boolean;
            // 854 obf: f._crl
            field_7167: number;
        };
    };

    private constructor() {}

    // 854 obf: f.drz._crn
    static method_5445(arg0: number, arg1: number): void {
        if (Profiler.#field_7824 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_6082(arg0, arg1));
        }
        const var1 = Profiler.#method_6083(arg0, arg1);
        if (var1.field_7166) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_7166 = true;
        var1.field_7167 = Profiler.#method_6081();
    }

    // 854 obf: f.drz._crp
    static method_5446(arg0: number, arg1?: number): void {
        if (Profiler.#field_7824 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_6082(arg0, arg1));
        }
        const var1 = Profiler.#field_7821[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 854 obf: f._crj
                  field_7166: boolean;
                  // 854 obf: f._crl
                  field_7167: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_7166) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_7166 = false;
        const var3 = Profiler.#method_6081() - var2.field_7167;
        var1.field_7168 += var3;
        var1.field_7169++;
        if (Profiler.#field_7823) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_7170[var4] === undefined) {
                var1.field_7170[var4] = 1;
            } else {
                var1.field_7170[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 854 obf: f.drz._crq
    static method_5447(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7821[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 854 obf: f._crj
                  field_7166: boolean;
                  // 854 obf: f._crl
                  field_7167: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_7166;
    }

    // 854 obf: f.drz._crs
    static method_5448(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_6083(arg0);
        var1.field_7169++;
        var1.field_7168 += arg1;
        if (Profiler.#field_7823) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_7170[var2] === undefined) {
                var1.field_7170[var2] = 1;
            } else {
                var1.field_7170[var2]++;
            }
        }
    }

    // 854 obf: f.drz._crt
    static method_5449(): void {}
}
