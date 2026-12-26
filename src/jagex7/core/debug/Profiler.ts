// 855 obf: bootstrap.bai.b
// 855 obf: bootstrap.bai
export class Profiler {
    // 855 obf: bootstrap.bai.j
    static readonly #field_4235 = false;

    // 855 obf: bootstrap.bai.i
    static readonly #field_4236: Record<
        number,
        | ({
              // 855 obf: bootstrap._nja
              field_28: boolean;
              // 855 obf: bootstrap._njb
              field_29: number;
          } & {
              // 855 obf: bootstrap.name
              name: number;
              // 855 obf: bootstrap._nix
              field_30: number;
              // 855 obf: bootstrap._niz
              field_31: number;
              // 855 obf: bootstrap._njd
              field_32: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 855 obf: bootstrap._nja
                        field_28: boolean;
                        // 855 obf: bootstrap._njb
                        field_29: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 855 obf: bootstrap.bai.h
    static #field_4237 = false;

    // 855 obf: bootstrap.bai.c
    static readonly #field_4238 = false;

    // 855 obf: bootstrap.bai.a
    static #method_4028(): number {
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
        if (!Profiler.#field_4237) {
            Profiler.#field_4237 = true;
        }
        return Date.now();
    }

    // 855 obf: bootstrap.bai.e
    static readonly #field_4239 = false;

    // 855 obf: bootstrap.bai.d
    static #method_4029(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 855 obf: bootstrap.bai.g
    static readonly #method_4030 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4236[arg0] = {
                name: arg0,
                field_30: 0,
                field_31: 0,
                field_28: false,
                field_29: 0,
                field_32: {}
            };
        }
        let var2: {
            // 855 obf: bootstrap._nja
            field_28: boolean;
            // 855 obf: bootstrap._njb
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
        // 855 mapped synthetic constructor
        (name: number): {
            // 855 obf: bootstrap._nja
            field_28: boolean;
            // 855 obf: bootstrap._njb
            field_29: number;
        } & {
            // 855 obf: bootstrap.name
            name: number;
            // 855 obf: bootstrap._nix
            field_30: number;
            // 855 obf: bootstrap._niz
            field_31: number;
            // 855 obf: bootstrap._njd
            field_32: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 855 obf: bootstrap._nja
                      field_28: boolean;
                      // 855 obf: bootstrap._njb
                      field_29: number;
                  }
                | undefined;
        };

        // 855 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 855 obf: bootstrap._nja
            field_28: boolean;
            // 855 obf: bootstrap._njb
            field_29: number;
        };
    };

    private constructor() {}

    // 855 obf: bootstrap.bai._nje
    static method_9(arg0: number, arg1: number): void {
        if (Profiler.#field_4239 && (console as typeof console & { method_14: unknown }).method_14) {
            (console as typeof console & { method_14: (arg0: string) => void }).method_14(Profiler.#method_4029(arg0, arg1));
        }
        const var1 = Profiler.#method_4030(arg0, arg1);
        if (var1.field_28) {
            throw new Error('1329 ' + arg0 + '1329 ');
        }
        var1.field_28 = true;
        var1.field_29 = Profiler.#method_4028();
    }

    // 855 obf: bootstrap.bai._njf
    static method_10(arg0: number, arg1?: number): void {
        if (Profiler.#field_4239 && console.timeEnd) {
            console.timeEnd(Profiler.#method_4029(arg0, arg1));
        }
        const var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            throw new Error('1330 ' + arg0 + '1330 ');
        }
        let var2:
            | {
                  // 855 obf: bootstrap._nja
                  field_28: boolean;
                  // 855 obf: bootstrap._njb
                  field_29: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1331 ' + arg0 + '1331 ' + arg1 + '1331 ');
        }
        if (!var2.field_28) {
            throw new Error('1332 ' + arg0 + (arg1 !== undefined ? '1332 ' + arg1 : '1332 ') + '1332 ');
        }
        var2.field_28 = false;
        const var3 = Profiler.#method_4028() - var2.field_29;
        var1.field_30 += var3;
        var1.field_31++;
        if (Profiler.#field_4238) {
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

    // 855 obf: bootstrap.bai._njg
    static method_11(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 855 obf: bootstrap._nja
                  field_28: boolean;
                  // 855 obf: bootstrap._njb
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

    // 855 obf: bootstrap.bai._njh
    static method_12(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_4030(arg0);
        var1.field_31++;
        var1.field_30 += arg1;
        if (Profiler.#field_4238) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_32[var2] === undefined) {
                var1.field_32[var2] = 1;
            } else {
                var1.field_32[var2]++;
            }
        }
    }

    // 855 obf: bootstrap.bai._hcj
    static method_13(): void {}
}
