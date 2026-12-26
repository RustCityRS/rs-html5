// 854 obf: bootstrap.btn.b
// 854 obf: bootstrap.btn
export class Profiler {
    // 854 obf: bootstrap.btn.j
    static readonly #field_4240 = false;

    // 854 obf: bootstrap.btn.i
    static readonly #field_4241: Record<
        number,
        | ({
              // 854 obf: bootstrap._njb
              field_28: boolean;
              // 854 obf: bootstrap._njc
              field_29: number;
          } & {
              // 854 obf: bootstrap.name
              name: number;
              // 854 obf: bootstrap._niy
              field_30: number;
              // 854 obf: bootstrap._niz
              field_31: number;
              // 854 obf: bootstrap._nje
              field_32: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 854 obf: bootstrap._njb
                        field_28: boolean;
                        // 854 obf: bootstrap._njc
                        field_29: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 854 obf: bootstrap.btn.h
    static #field_4242 = false;

    // 854 obf: bootstrap.btn.c
    static readonly #field_4243 = false;

    // 854 obf: bootstrap.btn.a
    static #method_4024(): number {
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
        if (!Profiler.#field_4242) {
            Profiler.#field_4242 = true;
        }
        return Date.now();
    }

    // 854 obf: bootstrap.btn.e
    static readonly #field_4244 = false;

    // 854 obf: bootstrap.btn.d
    static #method_4025(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 854 obf: bootstrap.btn.g
    static readonly #method_4026 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4241[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4241[arg0] = {
                name: arg0,
                field_30: 0,
                field_31: 0,
                field_28: false,
                field_29: 0,
                field_32: {}
            };
        }
        let var2: {
            // 854 obf: bootstrap._njb
            field_28: boolean;
            // 854 obf: bootstrap._njc
            field_29: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_28: false,
                    field_29: 0
                };
            }
        }
        return var2;
    }) as {
        // 854 mapped synthetic constructor
        (name: number): {
            // 854 obf: bootstrap._njb
            field_28: boolean;
            // 854 obf: bootstrap._njc
            field_29: number;
        } & {
            // 854 obf: bootstrap.name
            name: number;
            // 854 obf: bootstrap._niy
            field_30: number;
            // 854 obf: bootstrap._niz
            field_31: number;
            // 854 obf: bootstrap._nje
            field_32: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 854 obf: bootstrap._njb
                      field_28: boolean;
                      // 854 obf: bootstrap._njc
                      field_29: number;
                  }
                | undefined;
        };

        // 854 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 854 obf: bootstrap._njb
            field_28: boolean;
            // 854 obf: bootstrap._njc
            field_29: number;
        };
    };

    private constructor() {}

    // 854 obf: bootstrap.btn._njg
    static method_9(arg0: number, arg1: number): void {
        if (Profiler.#field_4244 && (console as typeof console & { method_14: unknown }).method_14) {
            (console as typeof console & { method_14: (arg0: string) => void }).method_14(Profiler.#method_4025(arg0, arg1));
        }
        const var1 = Profiler.#method_4026(arg0, arg1);
        if (var1.field_28) {
            throw new Error('1538 ' + arg0 + '1538 ');
        }
        var1.field_28 = true;
        var1.field_29 = Profiler.#method_4024();
    }

    // 854 obf: bootstrap.btn._nji
    static method_10(arg0: number, arg1?: number): void {
        if (Profiler.#field_4244 && console.timeEnd) {
            console.timeEnd(Profiler.#method_4025(arg0, arg1));
        }
        const var1 = Profiler.#field_4241[arg0];
        if (var1 === undefined) {
            throw new Error('1539 ' + arg0 + '1539 ');
        }
        let var2:
            | {
                  // 854 obf: bootstrap._njb
                  field_28: boolean;
                  // 854 obf: bootstrap._njc
                  field_29: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1540 ' + arg0 + '1540 ' + arg1 + '1540 ');
        }
        if (!var2.field_28) {
            throw new Error('1541 ' + arg0 + (arg1 !== undefined ? '1541 ' + arg1 : '1541 ') + '1541 ');
        }
        var2.field_28 = false;
        const var3 = Profiler.#method_4024() - var2.field_29;
        var1.field_30 += var3;
        var1.field_31++;
        if (Profiler.#field_4243) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_32[var4] === undefined) {
                var1.field_32[var4] = 1;
            } else {
                var1.field_32[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 854 obf: bootstrap.btn._njk
    static method_11(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4241[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 854 obf: bootstrap._njb
                  field_28: boolean;
                  // 854 obf: bootstrap._njc
                  field_29: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_28;
    }

    // 854 obf: bootstrap.btn._njm
    static method_12(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_4026(arg0);
        var1.field_31++;
        var1.field_30 += arg1;
        if (Profiler.#field_4243) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_32[var2] === undefined) {
                var1.field_32[var2] = 1;
            } else {
                var1.field_32[var2]++;
            }
        }
    }

    // 854 obf: bootstrap.btn._hbx
    static method_13(): void {}
}
