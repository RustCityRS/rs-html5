import { console } from '../../../statement200';

// 789 obf: e.drz.b
// 789 obf: e.drz
export class Profiler {
    // 789 obf: e.drz.j
    static readonly #field_7613 = false;

    // 789 obf: e.drz.i
    static readonly #field_7614: Record<
        number,
        | ({
              // 789 obf: e._crj
              field_6962: boolean;
              // 789 obf: e._crl
              field_6963: number;
          } & {
              // 789 obf: e.name
              name: number;
              // 789 obf: e._crf
              field_6964: number;
              // 789 obf: e._crh
              field_6965: number;
              // 789 obf: e._crm
              field_6966: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 789 obf: e._crj
                        field_6962: boolean;
                        // 789 obf: e._crl
                        field_6963: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 789 obf: e.drz.h
    static #field_7615 = false;

    // 789 obf: e.drz.c
    static readonly #field_7616 = false;

    // 789 obf: e.drz.a
    static #method_5942(): number {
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
        if (!Profiler.#field_7615) {
            Profiler.#field_7615 = true;
        }
        return Date.now();
    }

    // 789 obf: e.drz.e
    static readonly #field_7617 = false;

    // 789 obf: e.drz.d
    static #method_5943(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 789 obf: e.drz.g
    static readonly #method_5944 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7614[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7614[arg0] = {
                name: arg0,
                field_6964: 0,
                field_6965: 0,
                field_6962: false,
                field_6963: 0,
                field_6966: {}
            };
        }
        let var2: {
            // 789 obf: e._crj
            field_6962: boolean;
            // 789 obf: e._crl
            field_6963: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_6962: false,
                    field_6963: 0
                };
            }
        }
        return var2;
    }) as {
        // 789 mapped synthetic constructor
        (name: number): {
            // 789 obf: e._crj
            field_6962: boolean;
            // 789 obf: e._crl
            field_6963: number;
        } & {
            // 789 obf: e.name
            name: number;
            // 789 obf: e._crf
            field_6964: number;
            // 789 obf: e._crh
            field_6965: number;
            // 789 obf: e._crm
            field_6966: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 789 obf: e._crj
                      field_6962: boolean;
                      // 789 obf: e._crl
                      field_6963: number;
                  }
                | undefined;
        };

        // 789 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 789 obf: e._crj
            field_6962: boolean;
            // 789 obf: e._crl
            field_6963: number;
        };
    };

    private constructor() {}

    // 789 obf: e.drz._crn
    static method_5305(arg0: number, arg1: number): void {
        if (Profiler.#field_7617 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_5943(arg0, arg1));
        }
        const var1 = Profiler.#method_5944(arg0, arg1);
        if (var1.field_6962) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_6962 = true;
        var1.field_6963 = Profiler.#method_5942();
    }

    // 789 obf: e.drz._crp
    static method_5306(arg0: number, arg1?: number): void {
        if (Profiler.#field_7617 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_5943(arg0, arg1));
        }
        const var1 = Profiler.#field_7614[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 789 obf: e._crj
                  field_6962: boolean;
                  // 789 obf: e._crl
                  field_6963: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_6962) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_6962 = false;
        const var3 = Profiler.#method_5942() - var2.field_6963;
        var1.field_6964 += var3;
        var1.field_6965++;
        if (Profiler.#field_7616) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_6966[var4] === undefined) {
                var1.field_6966[var4] = 1;
            } else {
                var1.field_6966[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 789 obf: e.drz._crq
    static method_5307(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7614[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 789 obf: e._crj
                  field_6962: boolean;
                  // 789 obf: e._crl
                  field_6963: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_6962;
    }

    // 789 obf: e.drz._crs
    static method_5308(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_5944(arg0);
        var1.field_6965++;
        var1.field_6964 += arg1;
        if (Profiler.#field_7616) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_6966[var2] === undefined) {
                var1.field_6966[var2] = 1;
            } else {
                var1.field_6966[var2]++;
            }
        }
    }

    // 789 obf: e.drz._crt
    static method_5309(): void {}
}
