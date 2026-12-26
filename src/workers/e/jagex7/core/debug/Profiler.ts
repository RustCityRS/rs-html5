import { console } from '../../../statement200';

// 783 obf: e.drz.b
// 783 obf: e.drz
export class Profiler {
    // 783 obf: e.drz.j
    static readonly #field_7504 = false;

    // 783 obf: e.drz.i
    static readonly #field_7505: Record<
        number,
        | ({
              // 783 obf: e._crj
              field_6847: boolean;
              // 783 obf: e._crl
              field_6848: number;
          } & {
              // 783 obf: e.name
              name: number;
              // 783 obf: e._crf
              field_6849: number;
              // 783 obf: e._crh
              field_6850: number;
              // 783 obf: e._crm
              field_6851: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 783 obf: e._crj
                        field_6847: boolean;
                        // 783 obf: e._crl
                        field_6848: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 783 obf: e.drz.h
    static #field_7506 = false;

    // 783 obf: e.drz.c
    static readonly #field_7507 = false;

    // 783 obf: e.drz.a
    static #method_5858(): number {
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
        if (!Profiler.#field_7506) {
            Profiler.#field_7506 = true;
        }
        return Date.now();
    }

    // 783 obf: e.drz.e
    static readonly #field_7508 = false;

    // 783 obf: e.drz.d
    static #method_5859(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 783 obf: e.drz.g
    static readonly #method_5860 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7505[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7505[arg0] = {
                name: arg0,
                field_6849: 0,
                field_6850: 0,
                field_6847: false,
                field_6848: 0,
                field_6851: {}
            };
        }
        let var2: {
            // 783 obf: e._crj
            field_6847: boolean;
            // 783 obf: e._crl
            field_6848: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_6847: false,
                    field_6848: 0
                };
            }
        }
        return var2;
    }) as {
        // 783 mapped synthetic constructor
        (name: number): {
            // 783 obf: e._crj
            field_6847: boolean;
            // 783 obf: e._crl
            field_6848: number;
        } & {
            // 783 obf: e.name
            name: number;
            // 783 obf: e._crf
            field_6849: number;
            // 783 obf: e._crh
            field_6850: number;
            // 783 obf: e._crm
            field_6851: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 783 obf: e._crj
                      field_6847: boolean;
                      // 783 obf: e._crl
                      field_6848: number;
                  }
                | undefined;
        };

        // 783 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 783 obf: e._crj
            field_6847: boolean;
            // 783 obf: e._crl
            field_6848: number;
        };
    };

    private constructor() {}

    // 783 obf: e.drz._crn
    static method_5222(arg0: number, arg1: number): void {
        if (Profiler.#field_7508 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_5859(arg0, arg1));
        }
        const var1 = Profiler.#method_5860(arg0, arg1);
        if (var1.field_6847) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_6847 = true;
        var1.field_6848 = Profiler.#method_5858();
    }

    // 783 obf: e.drz._crp
    static method_5223(arg0: number, arg1?: number): void {
        if (Profiler.#field_7508 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_5859(arg0, arg1));
        }
        const var1 = Profiler.#field_7505[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 783 obf: e._crj
                  field_6847: boolean;
                  // 783 obf: e._crl
                  field_6848: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_6847) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_6847 = false;
        const var3 = Profiler.#method_5858() - var2.field_6848;
        var1.field_6849 += var3;
        var1.field_6850++;
        if (Profiler.#field_7507) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_6851[var4] === undefined) {
                var1.field_6851[var4] = 1;
            } else {
                var1.field_6851[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 783 obf: e.drz._crq
    static method_5224(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7505[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 783 obf: e._crj
                  field_6847: boolean;
                  // 783 obf: e._crl
                  field_6848: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_6847;
    }

    // 783 obf: e.drz._crs
    static method_5225(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_5860(arg0);
        var1.field_6850++;
        var1.field_6849 += arg1;
        if (Profiler.#field_7507) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_6851[var2] === undefined) {
                var1.field_6851[var2] = 1;
            } else {
                var1.field_6851[var2]++;
            }
        }
    }

    // 783 obf: e.drz._crt
    static method_5226(): void {}
}
