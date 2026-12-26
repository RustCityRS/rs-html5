// 831 obf: bootstrap.bad.b
// 831 obf: bootstrap.bad
export class Profiler {
    // 831 obf: bootstrap.bad.j
    static readonly #field_4370 = false;

    // 831 obf: bootstrap.bad.i
    static readonly #field_4371: Record<
        number,
        | ({
              // 831 obf: bootstrap._njy
              field_85: boolean;
              // 831 obf: bootstrap._nka
              field_86: number;
          } & {
              // 831 obf: bootstrap.name
              name: number;
              // 831 obf: bootstrap._njw
              field_87: number;
              // 831 obf: bootstrap._njx
              field_88: number;
              // 831 obf: bootstrap._nkc
              field_89: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 831 obf: bootstrap._njy
                        field_85: boolean;
                        // 831 obf: bootstrap._nka
                        field_86: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 831 obf: bootstrap.bad.h
    static #field_4372 = false;

    // 831 obf: bootstrap.bad.c
    static readonly #field_4373 = false;

    // 831 obf: bootstrap.bad.a
    static #method_4029(): number {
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
        if (!Profiler.#field_4372) {
            Profiler.#field_4372 = true;
        }
        return Date.now();
    }

    // 831 obf: bootstrap.bad.e
    static readonly #field_4374 = false;

    // 831 obf: bootstrap.bad.d
    static #method_4030(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 831 obf: bootstrap.bad.g
    static readonly #method_4031 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4371[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4371[arg0] = {
                name: arg0,
                field_87: 0,
                field_88: 0,
                field_85: false,
                field_86: 0,
                field_89: {}
            };
        }
        let var2: {
            // 831 obf: bootstrap._njy
            field_85: boolean;
            // 831 obf: bootstrap._nka
            field_86: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_85: false,
                    field_86: 0
                };
            }
        }
        return var2;
    }) as {
        // 831 mapped synthetic constructor
        (name: number): {
            // 831 obf: bootstrap._njy
            field_85: boolean;
            // 831 obf: bootstrap._nka
            field_86: number;
        } & {
            // 831 obf: bootstrap.name
            name: number;
            // 831 obf: bootstrap._njw
            field_87: number;
            // 831 obf: bootstrap._njx
            field_88: number;
            // 831 obf: bootstrap._nkc
            field_89: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 831 obf: bootstrap._njy
                      field_85: boolean;
                      // 831 obf: bootstrap._nka
                      field_86: number;
                  }
                | undefined;
        };

        // 831 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 831 obf: bootstrap._njy
            field_85: boolean;
            // 831 obf: bootstrap._nka
            field_86: number;
        };
    };

    private constructor() {}

    // 831 obf: bootstrap.bad._nke
    static method_29(arg0: number, arg1: number): void {
        if (Profiler.#field_4374 && (console as typeof console & { method_34: unknown }).method_34) {
            (console as typeof console & { method_34: (arg0: string) => void }).method_34(Profiler.#method_4030(arg0, arg1));
        }
        const var1 = Profiler.#method_4031(arg0, arg1);
        if (var1.field_85) {
            throw new Error('536 ' + arg0 + '536 ');
        }
        var1.field_85 = true;
        var1.field_86 = Profiler.#method_4029();
    }

    // 831 obf: bootstrap.bad._nkf
    static method_30(arg0: number, arg1?: number): void {
        if (Profiler.#field_4374 && console.timeEnd) {
            console.timeEnd(Profiler.#method_4030(arg0, arg1));
        }
        const var1 = Profiler.#field_4371[arg0];
        if (var1 === undefined) {
            throw new Error('537 ' + arg0 + '537 ');
        }
        let var2:
            | {
                  // 831 obf: bootstrap._njy
                  field_85: boolean;
                  // 831 obf: bootstrap._nka
                  field_86: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('538 ' + arg0 + '538 ' + arg1 + '538 ');
        }
        if (!var2.field_85) {
            throw new Error('539 ' + arg0 + (arg1 !== undefined ? '539 ' + arg1 : '539 ') + '539 ');
        }
        var2.field_85 = false;
        const var3 = Profiler.#method_4029() - var2.field_86;
        var1.field_87 += var3;
        var1.field_88++;
        if (Profiler.#field_4373) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_89[var4] === undefined) {
                var1.field_89[var4] = 1;
            } else {
                var1.field_89[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 831 obf: bootstrap.bad._nkh
    static method_31(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4371[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 831 obf: bootstrap._njy
                  field_85: boolean;
                  // 831 obf: bootstrap._nka
                  field_86: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_85;
    }

    // 831 obf: bootstrap.bad._nkj
    static method_32(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_4031(arg0);
        var1.field_88++;
        var1.field_87 += arg1;
        if (Profiler.#field_4373) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_89[var2] === undefined) {
                var1.field_89[var2] = 1;
            } else {
                var1.field_89[var2]++;
            }
        }
    }

    // 831 obf: bootstrap.bad._heb
    static method_33(): void {}
}
