import { IndexedList } from '../datastructure/IndexedList';

// 854 obf: bootstrap.bcl
export interface Js5Preloader {
    // 854 obf: bootstrap.bcl._pu
    service: () => undefined;

    // 854 obf: bootstrap.bcl._jci
    method_4006: () => number;

    // 854 obf: bootstrap.bcl._jcj
    method_2981: (arg0: number) => void;

    // 854 obf: bootstrap.bcl._blb
    method_1620: () => void;

    // 854 obf: bootstrap.bcl._dru
    method_1021: () => string;

    // 854 obf: bootstrap.bcl._jck
    method_2519: () => number;
}

// 854 obf: bootstrap.bcl.a
// 854 obf: bootstrap.bcl
export const Js5Preloader = (
    arg0?: {
        // 854 obf: bootstrap._qix
        method_403: (arg0: { method_544: () => number; method_540: () => unknown; method_538: () => unknown }) => {
            method_1016: () => unknown;
        };

        // 854 obf: bootstrap._ucr
        method_1230: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: bootstrap._ucp
        method_1229: () => unknown;
    },
    arg1?: { method_517: () => unknown; method_518: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 854 obf: bootstrap._qix
        method_403: (arg0: { method_544: () => number; method_540: () => unknown; method_538: () => unknown }) => {
            method_1016: () => unknown;
        };

        // 854 obf: bootstrap._ucr
        method_1230: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: bootstrap._ucp
        method_1229: () => unknown;
    };
    let var4: { method_544: () => number; method_540: () => unknown; method_538: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('1307 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.method_517(); var11 !== undefined; var11 = arg1.method_518()) {
        if ((var11 as typeof var11 & { method_531: () => unknown }).method_531() !== undefined) {
            var4.push(var11 as { method_544: () => number; method_540: () => unknown; method_538: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 854 obf: bootstrap._njn
                    method_531: () => number;
                },
                arg1: {
                    // 854 obf: bootstrap._njn
                    method_531: () => number;
                }
            ) => number
        ) => { method_544: () => number; method_540: () => unknown; method_538: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_531() - arg1.method_531();
    });
    const method_8033 = (): boolean => {
        let var1: {
            // 854 obf: bootstrap._njz
            method_540: () => unknown;

            // 854 obf: bootstrap._njx
            method_538: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_544();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_540() === undefined ||
            (var1.method_538() !== undefined && (var1.method_538() as number) < (var1.method_540() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_8034 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_403(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_1016() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_8033()) {
                return false;
            }
            return method_8034();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 854 obf: bootstrap.bcl._pu
        service() {
            for (let var1 = var8.method_517(); var1 !== undefined; var1 = var8.method_518()) {
                const var2_2: unknown = var3.method_1230(
                    (var1 as typeof var1 & { field_1147: unknown }).field_1147,
                    (var1 as typeof var1 & { field_587: unknown }).field_587
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_1229() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_544();
                        }
                        if (!method_8033()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_8034()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_1230(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_842({
                            field_1147: var4[var5],
                            field_587: var6![var7]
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

        // 854 obf: bootstrap.bcl._jci
        method_4006(): number {
            return var2;
        },

        // 854 obf: bootstrap.bcl._jcj
        method_2981(arg0: number): void {
            var2 = arg0;
        },

        // 854 obf: bootstrap.bcl._blb
        method_1620(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 854 obf: bootstrap.bcl._dru
        method_1021(): string {
            return var19.method_2519() + '%';
        },

        // 854 obf: bootstrap.bcl._jck
        method_2519(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_544();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
