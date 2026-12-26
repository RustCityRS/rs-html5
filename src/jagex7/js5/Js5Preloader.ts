import { IndexedList } from '../datastructure/IndexedList';

// 783 obf: bootstrap.bsd
export interface Js5Preloader {
    // 783 obf: bootstrap.bsd._pf
    method_46: () => undefined;

    // 783 obf: bootstrap.bsd._irg
    method_3680: () => number;

    // 783 obf: bootstrap.bsd._iri
    method_2661: (arg0: number) => void;

    // 783 obf: bootstrap.bsd._bkr
    method_2047: () => void;

    // 783 obf: bootstrap.bsd._drb
    method_391: () => string;

    // 783 obf: bootstrap.bsd._irj
    method_3679: () => number;
}

// 783 obf: bootstrap.bsd.a
// 783 obf: bootstrap.bsd
export const Js5Preloader = (
    arg0?: {
        // 783 obf: bootstrap._ssb
        method_309: (arg0: { method_410: () => number; method_406: () => unknown; method_404: () => unknown }) => {
            method_575: () => unknown;
        };

        // 783 obf: bootstrap._ssg
        method_583: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: bootstrap._ssd
        method_581: () => unknown;
    },
    arg1?: { method_386: () => unknown; method_387: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 783 obf: bootstrap._ssb
        method_309: (arg0: { method_410: () => number; method_406: () => unknown; method_404: () => unknown }) => {
            method_575: () => unknown;
        };

        // 783 obf: bootstrap._ssg
        method_583: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: bootstrap._ssd
        method_581: () => unknown;
    };
    let var4: { method_410: () => number; method_406: () => unknown; method_404: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('1197 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.method_386(); var11 !== undefined; var11 = arg1.method_387()) {
        if ((var11 as typeof var11 & { method_397: () => unknown }).method_397() !== undefined) {
            var4.push(var11 as { method_410: () => number; method_406: () => unknown; method_404: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 783 obf: bootstrap._mpb
                    method_397: () => number;
                },
                arg1: {
                    // 783 obf: bootstrap._mpb
                    method_397: () => number;
                }
            ) => number
        ) => { method_410: () => number; method_406: () => unknown; method_404: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_397() - arg1.method_397();
    });
    const method_7709 = (): boolean => {
        let var1: {
            // 783 obf: bootstrap._mpo
            method_406: () => unknown;

            // 783 obf: bootstrap._mpm
            method_404: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_410();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_406() === undefined ||
            (var1.method_404() !== undefined && (var1.method_404() as number) < (var1.method_406() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_7710 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_309(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_575() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_7709()) {
                return false;
            }
            return method_7710();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 783 obf: bootstrap.bsd._pf
        method_46() {
            for (let var1 = var8.method_386(); var1 !== undefined; var1 = var8.method_387()) {
                const var2_2: unknown = var3.method_583(
                    (var1 as typeof var1 & { field_633: unknown }).field_633,
                    (var1 as typeof var1 & { field_634: unknown }).field_634
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_581() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_410();
                        }
                        if (!method_7709()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_7710()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_583(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_384({
                            field_633: var4[var5],
                            field_634: var6![var7]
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

        // 783 obf: bootstrap.bsd._irg
        method_3680(): number {
            return var2;
        },

        // 783 obf: bootstrap.bsd._iri
        method_2661(arg0: number): void {
            var2 = arg0;
        },

        // 783 obf: bootstrap.bsd._bkr
        method_2047(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 783 obf: bootstrap.bsd._drb
        method_391(): string {
            return var19.method_3679() + '%';
        },

        // 783 obf: bootstrap.bsd._irj
        method_3679(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_410();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
