import { console } from '../../../statement200';

// 780 obf: e.drz.b
// 780 obf: e.drz
export class Profiler {
    // 780 obf: e.drz.j
    static readonly #field_7476 = false;

    // 780 obf: e.drz.i
    static readonly #field_7477: Record<
        number,
        | ({
              // 780 obf: e._crj
              field_6820: boolean;
              // 780 obf: e._crl
              field_6821: number;
          } & {
              // 780 obf: e.name
              name: number;
              // 780 obf: e._crf
              field_6822: number;
              // 780 obf: e._crh
              field_6823: number;
              // 780 obf: e._crm
              field_6824: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 780 obf: e._crj
                        field_6820: boolean;
                        // 780 obf: e._crl
                        field_6821: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 780 obf: e.drz.h
    static #field_7478 = false;

    // 780 obf: e.drz.c
    static readonly #field_7479 = false;

    // 780 obf: e.drz.a
    static #method_5831(): number {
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
        if (!Profiler.#field_7478) {
            Profiler.#field_7478 = true;
        }
        return Date.now();
    }

    // 780 obf: e.drz.e
    static readonly #field_7480 = false;

    // 780 obf: e.drz.d
    static #method_5832(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 780 obf: e.drz.g
    static readonly #method_5833 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7477[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7477[arg0] = {
                name: arg0,
                field_6822: 0,
                field_6823: 0,
                field_6820: false,
                field_6821: 0,
                field_6824: {}
            };
        }
        let var2: {
            // 780 obf: e._crj
            field_6820: boolean;
            // 780 obf: e._crl
            field_6821: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_6820: false,
                    field_6821: 0
                };
            }
        }
        return var2;
    }) as {
        // 780 mapped synthetic constructor
        (name: number): {
            // 780 obf: e._crj
            field_6820: boolean;
            // 780 obf: e._crl
            field_6821: number;
        } & {
            // 780 obf: e.name
            name: number;
            // 780 obf: e._crf
            field_6822: number;
            // 780 obf: e._crh
            field_6823: number;
            // 780 obf: e._crm
            field_6824: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 780 obf: e._crj
                      field_6820: boolean;
                      // 780 obf: e._crl
                      field_6821: number;
                  }
                | undefined;
        };

        // 780 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 780 obf: e._crj
            field_6820: boolean;
            // 780 obf: e._crl
            field_6821: number;
        };
    };

    private constructor() {}

    // 780 obf: e.drz._crn
    static method_5192(arg0: number, arg1: number): void {
        if (Profiler.#field_7480 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_5832(arg0, arg1));
        }
        const var1 = Profiler.#method_5833(arg0, arg1);
        if (var1.field_6820) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_6820 = true;
        var1.field_6821 = Profiler.#method_5831();
    }

    // 780 obf: e.drz._crp
    static method_5193(arg0: number, arg1?: number): void {
        if (Profiler.#field_7480 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_5832(arg0, arg1));
        }
        const var1 = Profiler.#field_7477[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 780 obf: e._crj
                  field_6820: boolean;
                  // 780 obf: e._crl
                  field_6821: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_6820) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_6820 = false;
        const var3 = Profiler.#method_5831() - var2.field_6821;
        var1.field_6822 += var3;
        var1.field_6823++;
        if (Profiler.#field_7479) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_6824[var4] === undefined) {
                var1.field_6824[var4] = 1;
            } else {
                var1.field_6824[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 780 obf: e.drz._crq
    static method_5194(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7477[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 780 obf: e._crj
                  field_6820: boolean;
                  // 780 obf: e._crl
                  field_6821: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_6820;
    }

    // 780 obf: e.drz._crs
    static method_5195(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_5833(arg0);
        var1.field_6823++;
        var1.field_6822 += arg1;
        if (Profiler.#field_7479) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_6824[var2] === undefined) {
                var1.field_6824[var2] = 1;
            } else {
                var1.field_6824[var2]++;
            }
        }
    }

    // 780 obf: e.drz._crt
    static method_5196(): void {}
}
