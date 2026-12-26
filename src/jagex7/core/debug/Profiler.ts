// 783 obf: bootstrap.gh.b
// 783 obf: bootstrap.gh
export class Profiler {
    // 783 obf: bootstrap.gh.i
    static readonly #field_4125 = false;

    // 783 obf: bootstrap.gh.h
    static readonly #field_4126: Record<
        number,
        | ({
              // 783 obf: bootstrap._moq
              field_28: boolean;
              // 783 obf: bootstrap._mor
              field_29: number;
          } & {
              // 783 obf: bootstrap.name
              name: number;
              // 783 obf: bootstrap._mon
              field_30: number;
              // 783 obf: bootstrap._moo
              field_31: number;
              // 783 obf: bootstrap._mot
              field_32: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 783 obf: bootstrap._moq
                        field_28: boolean;
                        // 783 obf: bootstrap._mor
                        field_29: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 783 obf: bootstrap.gh.g
    static #field_4127 = false;

    // 783 obf: bootstrap.gh.c
    static readonly #field_4128 = false;

    // 783 obf: bootstrap.gh.a
    static #method_3892(): number {
        let var1 = self;
        if (var1 === undefined) {
            var1 = window;
        }
        if (var1.performance !== undefined) {
            if (var1.performance.now !== undefined) {
                return var1.performance.now() + var1.performance.timing.navigationStart;
            }
            if ((var1.performance as Performance & { webkitNow(): number }).webkitNow !== undefined) {
                return (var1.performance as Performance & { webkitNow(): number }).webkitNow() + var1.performance.timing.navigationStart;
            }
        }
        if (!Profiler.#field_4127) {
            Profiler.#field_4127 = true;
        }
        return Date.now();
    }

    // 783 obf: bootstrap.gh.e
    static readonly #field_4129 = false;

    // 783 obf: bootstrap.gh.d
    static #method_3893(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 783 obf: bootstrap.gh.f
    static readonly #method_3894 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4126[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4126[arg0] = {
                name: arg0,
                field_30: 0,
                field_31: 0,
                field_28: false,
                field_29: 0,
                field_32: {}
            };
        }
        let var2: {
            // 783 obf: bootstrap._moq
            field_28: boolean;
            // 783 obf: bootstrap._mor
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
        // 783 mapped synthetic constructor
        (name: number): {
            // 783 obf: bootstrap._moq
            field_28: boolean;
            // 783 obf: bootstrap._mor
            field_29: number;
        } & {
            // 783 obf: bootstrap.name
            name: number;
            // 783 obf: bootstrap._mon
            field_30: number;
            // 783 obf: bootstrap._moo
            field_31: number;
            // 783 obf: bootstrap._mot
            field_32: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 783 obf: bootstrap._moq
                      field_28: boolean;
                      // 783 obf: bootstrap._mor
                      field_29: number;
                  }
                | undefined;
        };

        // 783 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 783 obf: bootstrap._moq
            field_28: boolean;
            // 783 obf: bootstrap._mor
            field_29: number;
        };
    };

    private constructor() {}

    // 783 obf: bootstrap.gh._mov
    static method_9(arg0: number, arg1: number): void {
        if (Profiler.#field_4129 && (console as typeof console & { method_14: unknown }).method_14) {
            (console as typeof console & { method_14: (arg0: string) => void }).method_14(Profiler.#method_3893(arg0, arg1));
        }
        const var1 = Profiler.#method_3894(arg0, arg1);
        if (var1.field_28) {
            throw new Error('1426 ' + arg0 + '1426 ');
        }
        var1.field_28 = true;
        var1.field_29 = Profiler.#method_3892();
    }

    // 783 obf: bootstrap.gh._mox
    static method_10(arg0: number, arg1?: number): void {
        if (Profiler.#field_4129 && console.timeEnd) {
            console.timeEnd(Profiler.#method_3893(arg0, arg1));
        }
        const var1 = Profiler.#field_4126[arg0];
        if (var1 === undefined) {
            throw new Error('1427 ' + arg0 + '1427 ');
        }
        let var2:
            | {
                  // 783 obf: bootstrap._moq
                  field_28: boolean;
                  // 783 obf: bootstrap._mor
                  field_29: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1428 ' + arg0 + '1428 ' + arg1 + '1428 ');
        }
        if (!var2.field_28) {
            throw new Error('1429 ' + arg0 + (arg1 !== undefined ? '1429 ' + arg1 : '1429 ') + '1429 ');
        }
        var2.field_28 = false;
        const var3 = Profiler.#method_3892() - var2.field_29;
        var1.field_30 += var3;
        var1.field_31++;
        if (Profiler.#field_4128) {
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

    // 783 obf: bootstrap.gh._moy
    static method_11(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4126[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 783 obf: bootstrap._moq
                  field_28: boolean;
                  // 783 obf: bootstrap._mor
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

    // 783 obf: bootstrap.gh._mpa
    static method_12(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_3894(arg0);
        var1.field_31++;
        var1.field_30 += arg1;
        if (Profiler.#field_4128) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_32[var2] === undefined) {
                var1.field_32[var2] = 1;
            } else {
                var1.field_32[var2]++;
            }
        }
    }

    // 783 obf: bootstrap.gh._gvl
    static method_13(): void {}
}
