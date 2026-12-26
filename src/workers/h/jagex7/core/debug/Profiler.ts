import { console } from '../../../statement27';

// 858 obf: h.hcv.b
// 858 obf: h.hcv
export class Profiler {
    // 858 obf: h.hcv.i
    static readonly #field_8167 = false;

    // 858 obf: h.hcv.h
    static readonly #field_8168: Record<
        number,
        | ({
              // 858 obf: h._crj
              field_8075: boolean;
              // 858 obf: h._crl
              field_8076: number;
          } & {
              // 858 obf: h.name
              name: number;
              // 858 obf: h._crf
              field_8077: number;
              // 858 obf: h._crh
              field_8078: number;
              // 858 obf: h._crm
              field_8079: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 858 obf: h._crj
                        field_8075: boolean;
                        // 858 obf: h._crl
                        field_8076: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 858 obf: h.hcv.g
    static #field_8169 = false;

    // 858 obf: h.hcv.c
    static readonly #field_8170 = false;

    // 858 obf: h.hcv.a
    static #method_6155(): number {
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
        if (!Profiler.#field_8169) {
            Profiler.#field_8169 = true;
        }
        return Date.now();
    }

    // 858 obf: h.hcv.e
    static readonly #field_8171 = false;

    // 858 obf: h.hcv.d
    static #method_6156(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 858 obf: h.hcv.f
    static readonly #method_6157 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_8168[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_8168[arg0] = {
                name: arg0,
                field_8077: 0,
                field_8078: 0,
                field_8075: false,
                field_8076: 0,
                field_8079: {}
            };
        }
        let var2: {
            // 858 obf: h._crj
            field_8075: boolean;
            // 858 obf: h._crl
            field_8076: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_8075: false,
                    field_8076: 0
                };
            }
        }
        return var2;
    }) as {
        // 858 mapped synthetic constructor
        (name: number): {
            // 858 obf: h._crj
            field_8075: boolean;
            // 858 obf: h._crl
            field_8076: number;
        } & {
            // 858 obf: h.name
            name: number;
            // 858 obf: h._crf
            field_8077: number;
            // 858 obf: h._crh
            field_8078: number;
            // 858 obf: h._crm
            field_8079: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 858 obf: h._crj
                      field_8075: boolean;
                      // 858 obf: h._crl
                      field_8076: number;
                  }
                | undefined;
        };

        // 858 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 858 obf: h._crj
            field_8075: boolean;
            // 858 obf: h._crl
            field_8076: number;
        };
    };

    private constructor() {}

    // 858 obf: h.hcv._crn
    static method_6102(arg0: number, arg1: number): void {
        if (Profiler.#field_8171 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_6156(arg0, arg1));
        }
        const var1 = Profiler.#method_6157(arg0, arg1);
        if (var1.field_8075) {
            throw new Error('3041 ' + arg0 + '3041 ');
        }
        var1.field_8075 = true;
        var1.field_8076 = Profiler.#method_6155();
    }

    // 858 obf: h.hcv._crp
    static method_6103(arg0: number, arg1?: number): void {
        if (Profiler.#field_8171 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_6156(arg0, arg1));
        }
        const var1 = Profiler.#field_8168[arg0];
        if (var1 === undefined) {
            throw new Error('3042 ' + arg0 + '3042 ');
        }
        let var2:
            | {
                  // 858 obf: h._crj
                  field_8075: boolean;
                  // 858 obf: h._crl
                  field_8076: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('3043 ' + arg0 + '3043 ' + arg1 + '3043 ');
        }
        if (!var2.field_8075) {
            throw new Error('3044 ' + arg0 + (arg1 !== undefined ? '3044 ' + arg1 : '3044 ') + '3044 ');
        }
        var2.field_8075 = false;
        const var3 = Profiler.#method_6155() - var2.field_8076;
        var1.field_8077 += var3;
        var1.field_8078++;
        if (Profiler.#field_8170) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_8079[var4] === undefined) {
                var1.field_8079[var4] = 1;
            } else {
                var1.field_8079[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 858 obf: h.hcv._crq
    static method_6104(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_8168[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 858 obf: h._crj
                  field_8075: boolean;
                  // 858 obf: h._crl
                  field_8076: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_8075;
    }

    // 858 obf: h.hcv._crs
    static method_6105(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_6157(arg0);
        var1.field_8078++;
        var1.field_8077 += arg1;
        if (Profiler.#field_8170) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_8079[var2] === undefined) {
                var1.field_8079[var2] = 1;
            } else {
                var1.field_8079[var2]++;
            }
        }
    }

    // 858 obf: h.hcv._crt
    static method_6106(): void {}
}
