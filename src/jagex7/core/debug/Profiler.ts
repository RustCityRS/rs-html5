// 822 obf: bootstrap.ck.b
// 822 obf: bootstrap.ck
export class Profiler {
    // 822 obf: bootstrap.ck.j
    static readonly #field_4273 = false;

    // 822 obf: bootstrap.ck.i
    static readonly #field_4274: Record<
        number,
        | ({
              // 822 obf: bootstrap._ndg
              field_28: boolean;
              // 822 obf: bootstrap._ndh
              field_29: number;
          } & {
              // 822 obf: bootstrap.name
              name: number;
              // 822 obf: bootstrap._ndd
              field_30: number;
              // 822 obf: bootstrap._nde
              field_31: number;
              // 822 obf: bootstrap._ndi
              field_32: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 822 obf: bootstrap._ndg
                        field_28: boolean;
                        // 822 obf: bootstrap._ndh
                        field_29: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 822 obf: bootstrap.ck.h
    static #field_4275 = false;

    // 822 obf: bootstrap.ck.c
    static readonly #field_4276 = false;

    // 822 obf: bootstrap.ck.a
    static #method_4048(): number {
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
        if (!Profiler.#field_4275) {
            Profiler.#field_4275 = true;
        }
        return Date.now();
    }

    // 822 obf: bootstrap.ck.e
    static readonly #field_4277 = false;

    // 822 obf: bootstrap.ck.d
    static #method_4049(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 822 obf: bootstrap.ck.g
    static readonly #method_4050 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4274[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4274[arg0] = {
                name: arg0,
                field_30: 0,
                field_31: 0,
                field_28: false,
                field_29: 0,
                field_32: {}
            };
        }
        let var2: {
            // 822 obf: bootstrap._ndg
            field_28: boolean;
            // 822 obf: bootstrap._ndh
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
        // 822 mapped synthetic constructor
        (name: number): {
            // 822 obf: bootstrap._ndg
            field_28: boolean;
            // 822 obf: bootstrap._ndh
            field_29: number;
        } & {
            // 822 obf: bootstrap.name
            name: number;
            // 822 obf: bootstrap._ndd
            field_30: number;
            // 822 obf: bootstrap._nde
            field_31: number;
            // 822 obf: bootstrap._ndi
            field_32: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 822 obf: bootstrap._ndg
                      field_28: boolean;
                      // 822 obf: bootstrap._ndh
                      field_29: number;
                  }
                | undefined;
        };

        // 822 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 822 obf: bootstrap._ndg
            field_28: boolean;
            // 822 obf: bootstrap._ndh
            field_29: number;
        };
    };

    private constructor() {}

    // 822 obf: bootstrap.ck._ndk
    static method_9(arg0: number, arg1: number): void {
        if (Profiler.#field_4277 && (console as typeof console & { method_14: unknown }).method_14) {
            (console as typeof console & { method_14: (arg0: string) => void }).method_14(Profiler.#method_4049(arg0, arg1));
        }
        const var1 = Profiler.#method_4050(arg0, arg1);
        if (var1.field_28) {
            throw new Error('1273 ' + arg0 + '1273 ');
        }
        var1.field_28 = true;
        var1.field_29 = Profiler.#method_4048();
    }

    // 822 obf: bootstrap.ck._ndm
    static method_10(arg0: number, arg1?: number): void {
        if (Profiler.#field_4277 && console.timeEnd) {
            console.timeEnd(Profiler.#method_4049(arg0, arg1));
        }
        const var1 = Profiler.#field_4274[arg0];
        if (var1 === undefined) {
            throw new Error('1274 ' + arg0 + '1274 ');
        }
        let var2:
            | {
                  // 822 obf: bootstrap._ndg
                  field_28: boolean;
                  // 822 obf: bootstrap._ndh
                  field_29: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1275 ' + arg0 + '1275 ' + arg1 + '1275 ');
        }
        if (!var2.field_28) {
            throw new Error('1276 ' + arg0 + (arg1 !== undefined ? '1276 ' + arg1 : '1276 ') + '1276 ');
        }
        var2.field_28 = false;
        const var3 = Profiler.#method_4048() - var2.field_29;
        var1.field_30 += var3;
        var1.field_31++;
        if (Profiler.#field_4276) {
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

    // 822 obf: bootstrap.ck._ndn
    static method_11(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4274[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 822 obf: bootstrap._ndg
                  field_28: boolean;
                  // 822 obf: bootstrap._ndh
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

    // 822 obf: bootstrap.ck._ndp
    static method_12(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_4050(arg0);
        var1.field_31++;
        var1.field_30 += arg1;
        if (Profiler.#field_4276) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_32[var2] === undefined) {
                var1.field_32[var2] = 1;
            } else {
                var1.field_32[var2]++;
            }
        }
    }

    // 822 obf: bootstrap.ck._hbw
    static method_13(): void {}
}
