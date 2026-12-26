import { IndexedList } from '../datastructure/IndexedList';

// 855 obf: bootstrap.vi
export interface Js5Preloader {
    // 855 obf: bootstrap.vi._pn
    service: () => undefined;

    // 855 obf: bootstrap.vi._jci
    method_3957: () => number;

    // 855 obf: bootstrap.vi._jcj
    method_3555: (arg0: number) => void;

    // 855 obf: bootstrap.vi._bkv
    method_1716: () => void;

    // 855 obf: bootstrap.vi._dri
    method_1542: () => string;

    // 855 obf: bootstrap.vi._jcl
    method_3690: () => number;
}

// 855 obf: bootstrap.vi.a
// 855 obf: bootstrap.vi
export const Js5Preloader = (
    arg0?: {
        // 855 obf: bootstrap._qjd
        method_155: (arg0: { method_168: () => number; method_164: () => unknown; method_129: () => unknown }) => {
            method_1596: () => unknown;
        };

        // 855 obf: bootstrap._ucv
        method_1612: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: bootstrap._ucs
        method_1611: () => unknown;
    },
    arg1?: { getFirst: () => unknown; getNext: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 855 obf: bootstrap._qjd
        method_155: (arg0: { method_168: () => number; method_164: () => unknown; method_129: () => unknown }) => {
            method_1596: () => unknown;
        };

        // 855 obf: bootstrap._ucv
        method_1612: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: bootstrap._ucs
        method_1611: () => unknown;
    };
    let var4: { method_168: () => number; method_164: () => unknown; method_129: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('1098 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.getFirst(); var11 !== undefined; var11 = arg1.getNext()) {
        if ((var11 as typeof var11 & { method_157: () => unknown }).method_157() !== undefined) {
            var4.push(var11 as { method_168: () => number; method_164: () => unknown; method_129: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 855 obf: bootstrap._njj
                    method_157: () => number;
                },
                arg1: {
                    // 855 obf: bootstrap._njj
                    method_157: () => number;
                }
            ) => number
        ) => { method_168: () => number; method_164: () => unknown; method_129: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_157() - arg1.method_157();
    });
    const method_8019 = (): boolean => {
        let var1: {
            // 855 obf: bootstrap._njy
            method_164: () => unknown;

            // 855 obf: bootstrap._njv
            method_129: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_168();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_164() === undefined ||
            (var1.method_129() !== undefined && (var1.method_129() as number) < (var1.method_164() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_8020 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_155(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_1596() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_8019()) {
                return false;
            }
            return method_8020();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 855 obf: bootstrap.vi._pn
        service() {
            for (let var1 = var8.getFirst(); var1 !== undefined; var1 = var8.getNext()) {
                const var2_2: unknown = var3.method_1612(
                    (var1 as typeof var1 & { _or: unknown })._or,
                    (var1 as typeof var1 & { field_330: unknown }).field_330
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_1611() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_168();
                        }
                        if (!method_8019()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_8020()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_1612(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_872({
                            _or: var4[var5],
                            field_330: var6![var7]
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

        // 855 obf: bootstrap.vi._jci
        method_3957(): number {
            return var2;
        },

        // 855 obf: bootstrap.vi._jcj
        method_3555(arg0: number): void {
            var2 = arg0;
        },

        // 855 obf: bootstrap.vi._bkv
        method_1716(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 855 obf: bootstrap.vi._dri
        method_1542(): string {
            return var19.method_3690() + '%';
        },

        // 855 obf: bootstrap.vi._jcl
        method_3690(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_168();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
