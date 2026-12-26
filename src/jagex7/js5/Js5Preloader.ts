import { IndexedList } from '../datastructure/IndexedList';

// 780 obf: bootstrap.bzl
export interface Js5Preloader {
    // 780 obf: bootstrap.bzl._oy
    method_452: () => undefined;

    // 780 obf: bootstrap.bzl._irk
    method_3854: () => number;

    // 780 obf: bootstrap.bzl._irm
    method_3818: (arg0: number) => void;

    // 780 obf: bootstrap.bzl._blb
    method_1474: () => void;

    // 780 obf: bootstrap.bzl._drw
    method_436: () => string;

    // 780 obf: bootstrap.bzl._irn
    method_3630: () => number;
}

// 780 obf: bootstrap.bzl.a
// 780 obf: bootstrap.bzl
export const Js5Preloader = (
    arg0?: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: { method_435: () => number; method_431: () => unknown; method_429: () => unknown }) => {
            method_500: () => unknown;
        };

        // 780 obf: bootstrap._srh
        method_540: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: bootstrap._srf
        method_538: () => unknown;
    },
    arg1?: { method_382: () => unknown; method_383: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: { method_435: () => number; method_431: () => unknown; method_429: () => unknown }) => {
            method_500: () => unknown;
        };

        // 780 obf: bootstrap._srh
        method_540: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: bootstrap._srf
        method_538: () => unknown;
    };
    let var4: { method_435: () => number; method_431: () => unknown; method_429: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('921 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.method_382(); var11 !== undefined; var11 = arg1.method_383()) {
        if ((var11 as typeof var11 & { method_422: () => unknown }).method_422() !== undefined) {
            var4.push(var11 as { method_435: () => number; method_431: () => unknown; method_429: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 780 obf: bootstrap._mpr
                    method_422: () => number;
                },
                arg1: {
                    // 780 obf: bootstrap._mpr
                    method_422: () => number;
                }
            ) => number
        ) => { method_435: () => number; method_431: () => unknown; method_429: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_422() - arg1.method_422();
    });
    const method_7738 = (): boolean => {
        let var1: {
            // 780 obf: bootstrap._mqh
            method_431: () => unknown;

            // 780 obf: bootstrap._mqe
            method_429: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_435();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_431() === undefined ||
            (var1.method_429() !== undefined && (var1.method_429() as number) < (var1.method_431() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_7739 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_537(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_500() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_7738()) {
                return false;
            }
            return method_7739();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 780 obf: bootstrap.bzl._oy
        method_452() {
            for (let var1 = var8.method_382(); var1 !== undefined; var1 = var8.method_383()) {
                const var2_2: unknown = var3.method_540(
                    (var1 as typeof var1 & { field_750: unknown }).field_750,
                    (var1 as typeof var1 & { field_327: unknown }).field_327
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_538() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_435();
                        }
                        if (!method_7738()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_7739()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_540(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_473({
                            field_750: var4[var5],
                            field_327: var6![var7]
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

        // 780 obf: bootstrap.bzl._irk
        method_3854(): number {
            return var2;
        },

        // 780 obf: bootstrap.bzl._irm
        method_3818(arg0: number): void {
            var2 = arg0;
        },

        // 780 obf: bootstrap.bzl._blb
        method_1474(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 780 obf: bootstrap.bzl._drw
        method_436(): string {
            return var19.method_3630() + '%';
        },

        // 780 obf: bootstrap.bzl._irn
        method_3630(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_435();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
