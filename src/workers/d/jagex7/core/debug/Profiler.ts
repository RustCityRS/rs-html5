import { console } from '../../../statement200';

// 831 obf: d.drz.b
// 831 obf: d.drz
export class Profiler {
    // 831 obf: d.drz.j
    static readonly #field_7884 = false;

    // 831 obf: d.drz.i
    static readonly #field_7885: Record<
        number,
        | ({
              // 831 obf: d._crj
              field_7229: boolean;
              // 831 obf: d._crl
              field_7230: number;
          } & {
              // 831 obf: d.name
              name: number;
              // 831 obf: d._crf
              field_7231: number;
              // 831 obf: d._crh
              field_7232: number;
              // 831 obf: d._crm
              field_7233: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 831 obf: d._crj
                        field_7229: boolean;
                        // 831 obf: d._crl
                        field_7230: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 831 obf: d.drz.h
    static #field_7886 = false;

    // 831 obf: d.drz.c
    static readonly #field_7887 = false;

    // 831 obf: d.drz.a
    static #method_6074(): number {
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
        if (!Profiler.#field_7886) {
            Profiler.#field_7886 = true;
        }
        return Date.now();
    }

    // 831 obf: d.drz.e
    static readonly #field_7888 = false;

    // 831 obf: d.drz.d
    static #method_6075(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 831 obf: d.drz.g
    static readonly #method_6076 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_7885[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_7885[arg0] = {
                name: arg0,
                field_7231: 0,
                field_7232: 0,
                field_7229: false,
                field_7230: 0,
                field_7233: {}
            };
        }
        let var2: {
            // 831 obf: d._crj
            field_7229: boolean;
            // 831 obf: d._crl
            field_7230: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_7229: false,
                    field_7230: 0
                };
            }
        }
        return var2;
    }) as {
        // 831 mapped synthetic constructor
        (name: number): {
            // 831 obf: d._crj
            field_7229: boolean;
            // 831 obf: d._crl
            field_7230: number;
        } & {
            // 831 obf: d.name
            name: number;
            // 831 obf: d._crf
            field_7231: number;
            // 831 obf: d._crh
            field_7232: number;
            // 831 obf: d._crm
            field_7233: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 831 obf: d._crj
                      field_7229: boolean;
                      // 831 obf: d._crl
                      field_7230: number;
                  }
                | undefined;
        };

        // 831 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 831 obf: d._crj
            field_7229: boolean;
            // 831 obf: d._crl
            field_7230: number;
        };
    };

    private constructor() {}

    // 831 obf: d.drz._crn
    static method_5436(arg0: number, arg1: number): void {
        if (Profiler.#field_7888 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_6075(arg0, arg1));
        }
        const var1 = Profiler.#method_6076(arg0, arg1);
        if (var1.field_7229) {
            throw new Error('1593 ' + arg0 + '1593 ');
        }
        var1.field_7229 = true;
        var1.field_7230 = Profiler.#method_6074();
    }

    // 831 obf: d.drz._crp
    static method_5437(arg0: number, arg1?: number): void {
        if (Profiler.#field_7888 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_6075(arg0, arg1));
        }
        const var1 = Profiler.#field_7885[arg0];
        if (var1 === undefined) {
            throw new Error('1594 ' + arg0 + '1594 ');
        }
        let var2:
            | {
                  // 831 obf: d._crj
                  field_7229: boolean;
                  // 831 obf: d._crl
                  field_7230: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('1595 ' + arg0 + '1595 ' + arg1 + '1595 ');
        }
        if (!var2.field_7229) {
            throw new Error('1596 ' + arg0 + (arg1 !== undefined ? '1596 ' + arg1 : '1596 ') + '1596 ');
        }
        var2.field_7229 = false;
        const var3 = Profiler.#method_6074() - var2.field_7230;
        var1.field_7231 += var3;
        var1.field_7232++;
        if (Profiler.#field_7887) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_7233[var4] === undefined) {
                var1.field_7233[var4] = 1;
            } else {
                var1.field_7233[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 831 obf: d.drz._crq
    static method_5438(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_7885[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 831 obf: d._crj
                  field_7229: boolean;
                  // 831 obf: d._crl
                  field_7230: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_7229;
    }

    // 831 obf: d.drz._crs
    static method_5439(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_6076(arg0);
        var1.field_7232++;
        var1.field_7231 += arg1;
        if (Profiler.#field_7887) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_7233[var2] === undefined) {
                var1.field_7233[var2] = 1;
            } else {
                var1.field_7233[var2]++;
            }
        }
    }

    // 831 obf: d.drz._crt
    static method_5440(): void {}
}
