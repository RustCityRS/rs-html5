import { IndexedList } from '../datastructure/IndexedList';

// 789 obf: bootstrap.uz
export interface Js5Preloader {
    // 789 obf: bootstrap.uz._ph
    method_138: () => undefined;

    // 789 obf: bootstrap.uz._itn
    method_3592: () => number;

    // 789 obf: bootstrap.uz._ito
    method_2810: (arg0: number) => void;

    // 789 obf: bootstrap.uz._bks
    method_1541: () => void;

    // 789 obf: bootstrap.uz._dsm
    method_1126: () => string;

    // 789 obf: bootstrap.uz._itq
    method_3593: () => number;
}

// 789 obf: bootstrap.uz.a
// 789 obf: bootstrap.uz
export const Js5Preloader = (
    arg0?: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: { method_224: () => number; method_220: () => unknown; method_149: () => unknown }) => {
            method_1168: () => unknown;
        };

        // 789 obf: bootstrap._tcl
        method_1182: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: bootstrap._tcj
        method_1181: () => unknown;
    },
    arg1?: { method_150: () => unknown; method_151: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: { method_224: () => number; method_220: () => unknown; method_149: () => unknown }) => {
            method_1168: () => unknown;
        };

        // 789 obf: bootstrap._tcl
        method_1182: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: bootstrap._tcj
        method_1181: () => unknown;
    };
    let var4: { method_224: () => number; method_220: () => unknown; method_149: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('735 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.method_150(); var11 !== undefined; var11 = arg1.method_151()) {
        if ((var11 as typeof var11 & { method_213: () => unknown }).method_213() !== undefined) {
            var4.push(var11 as { method_224: () => number; method_220: () => unknown; method_149: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 789 obf: bootstrap._mwx
                    method_213: () => number;
                },
                arg1: {
                    // 789 obf: bootstrap._mwx
                    method_213: () => number;
                }
            ) => number
        ) => { method_224: () => number; method_220: () => unknown; method_149: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_213() - arg1.method_213();
    });
    const method_7788 = (): boolean => {
        let var1: {
            // 789 obf: bootstrap._mxl
            method_220: () => unknown;

            // 789 obf: bootstrap._mxi
            method_149: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_224();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_220() === undefined ||
            (var1.method_149() !== undefined && (var1.method_149() as number) < (var1.method_220() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_7789 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_131(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_1168() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_7788()) {
                return false;
            }
            return method_7789();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 789 obf: bootstrap.uz._ph
        method_138() {
            for (let var1 = var8.method_150(); var1 !== undefined; var1 = var8.method_151()) {
                const var2_2: unknown = var3.method_1182(
                    (var1 as typeof var1 & { field_1278: unknown }).field_1278,
                    (var1 as typeof var1 & { field_480: unknown }).field_480
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_1181() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_224();
                        }
                        if (!method_7788()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_7789()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_1182(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_519({
                            field_1278: var4[var5],
                            field_480: var6![var7]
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

        // 789 obf: bootstrap.uz._itn
        method_3592(): number {
            return var2;
        },

        // 789 obf: bootstrap.uz._ito
        method_2810(arg0: number): void {
            var2 = arg0;
        },

        // 789 obf: bootstrap.uz._bks
        method_1541(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 789 obf: bootstrap.uz._dsm
        method_1126(): string {
            return var19.method_3593() + '%';
        },

        // 789 obf: bootstrap.uz._itq
        method_3593(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_224();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
