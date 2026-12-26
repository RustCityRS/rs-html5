import { IndexedList } from '../datastructure/IndexedList';

// 822 obf: bootstrap.bkl
export interface Js5Preloader {
    // 822 obf: bootstrap.bkl._pj
    service: () => undefined;

    // 822 obf: bootstrap.bkl._iys
    method_3525: () => number;

    // 822 obf: bootstrap.bkl._iyu
    method_3017: (arg0: number) => void;

    // 822 obf: bootstrap.bkl._ble
    method_1533: () => void;

    // 822 obf: bootstrap.bkl._dud
    method_35: () => string;

    // 822 obf: bootstrap.bkl._iyv
    method_3526: () => number;
}

// 822 obf: bootstrap.bkl.a
// 822 obf: bootstrap.bkl
export const Js5Preloader = (
    arg0?: {
        // 822 obf: bootstrap._pzr
        method_146: (arg0: { method_452: () => number; method_448: () => unknown; method_446: () => unknown }) => {
            method_1448: () => unknown;
        };

        // 822 obf: bootstrap._tqp
        method_1462: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: bootstrap._tqm
        method_1461: () => unknown;
    },
    arg1?: { method_474: () => unknown; method_475: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 822 obf: bootstrap._pzr
        method_146: (arg0: { method_452: () => number; method_448: () => unknown; method_446: () => unknown }) => {
            method_1448: () => unknown;
        };

        // 822 obf: bootstrap._tqp
        method_1462: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: bootstrap._tqm
        method_1461: () => unknown;
    };
    let var4: { method_452: () => number; method_448: () => unknown; method_446: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('1043 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.method_474(); var11 !== undefined; var11 = arg1.method_475()) {
        if ((var11 as typeof var11 & { method_439: () => unknown }).method_439() !== undefined) {
            var4.push(var11 as { method_452: () => number; method_448: () => unknown; method_446: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 822 obf: bootstrap._ndr
                    method_439: () => number;
                },
                arg1: {
                    // 822 obf: bootstrap._ndr
                    method_439: () => number;
                }
            ) => number
        ) => { method_452: () => number; method_448: () => unknown; method_446: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_439() - arg1.method_439();
    });
    const method_7915 = (): boolean => {
        let var1: {
            // 822 obf: bootstrap._ned
            method_448: () => unknown;

            // 822 obf: bootstrap._nea
            method_446: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_452();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_448() === undefined ||
            (var1.method_446() !== undefined && (var1.method_446() as number) < (var1.method_448() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_7916 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_146(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_1448() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_7915()) {
                return false;
            }
            return method_7916();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 822 obf: bootstrap.bkl._pj
        service() {
            for (let var1 = var8.method_474(); var1 !== undefined; var1 = var8.method_475()) {
                const var2_2: unknown = var3.method_1462(
                    (var1 as typeof var1 & { field_1068: unknown }).field_1068,
                    (var1 as typeof var1 & { field_614: unknown }).field_614
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_1461() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_452();
                        }
                        if (!method_7915()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_7916()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_1462(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_914({
                            field_1068: var4[var5],
                            field_614: var6![var7]
                        });
                        var18 = var17;
                    }
                    if (var18 === var17) {
                        if (var8.getSize() >= var2) {
                            return;
                        }
                        var18 = var15;
                        continue;
                    }
                }
            }
        },

        // 822 obf: bootstrap.bkl._iys
        method_3525(): number {
            return var2;
        },

        // 822 obf: bootstrap.bkl._iyu
        method_3017(arg0: number): void {
            var2 = arg0;
        },

        // 822 obf: bootstrap.bkl._ble
        method_1533(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 822 obf: bootstrap.bkl._dud
        method_35(): string {
            return var19.method_3526() + '%';
        },

        // 822 obf: bootstrap.bkl._iyv
        method_3526(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_452();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
