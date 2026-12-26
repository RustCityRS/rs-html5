import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { ModelRaw_ } from '../../../graphics/runetek7/model/ModelRaw';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 783 obf: bootstrap.wt
export interface Inventory {
    // 783 obf: bootstrap.wt._mcz
    method_2548: (arg0: number) => number;

    // 783 obf: bootstrap.wt._mdb
    method_2549: (arg0: number) => number;

    // 783 obf: bootstrap.wt._mdc
    method_2550: (arg0: unknown) => number | null;

    // 783 obf: bootstrap.wt._mdd
    method_2551: (arg0: unknown, arg1: unknown) => number | null;

    // 783 obf: bootstrap.wt._mdf
    method_2546: (arg0: {
        // 783 obf: bootstrap.getSize
        getSize: () => number;
    }) => number;

    // 783 obf: bootstrap.wt._mdh
    method_2547: (arg0: number) => number;

    // 783 obf: bootstrap.wt._mdj
    method_3853: (arg0: number, arg1: number, arg2: number) => void;

    // 783 obf: bootstrap.wt._jyb
    method_1887: (arg0: unknown, arg1?: { method_2468: (arg0: unknown) => void }) => unknown;
}

// 783 obf: bootstrap.wt.a
// 783 obf: bootstrap.wt
export const Inventory = (arg0: {
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._mcx
    field_4060: number;
}) => {
    let var1: typeof ConfigProvider;

    const var2 = new Array<number>(0);
    const var3 = new Array<number>(0);
    if (arg0.field_2052 !== undefined && arg0.field_4060 !== undefined) {
        var1 = arg0.field_2052;
        const var4 = arg0.field_4060;
    } else {
        throw new Error('1385 ');
    }

    const var5: Inventory = {
        // 783 obf: bootstrap.wt._mcz
        method_2548(arg0: number) {
            if (arg0 < 0 || arg0 > var2.length) {
                return -1;
            } else if (var2[arg0] === undefined) {
                return -1;
            } else {
                return var2[arg0];
            }
        },

        method_2549(arg0: number) {
            if (arg0 < 0 || arg0 > var3.length) {
                return 0;
            } else if (var3[arg0] === undefined) {
                return 0;
            } else {
                return var3[arg0];
            }
        },

        method_2550(arg0: unknown) {
            let var1_2 = 0;
            let var2_2 = true;
            for (let var3_2 = 0; var3_2 < var2.length; var3_2++) {
                if (var2[var3_2] === -1 || var2[var3_2] === undefined) {
                    continue;
                }
                const var4 = var1.method_2019(Js5ConfigGroup_.field_1126.field_634, var2[var3_2]);
                if (var4 === null) {
                    var2_2 = false;
                    continue;
                }
                if ((var4 as typeof var4 & { method_2573: () => unknown }).method_2573() === arg0) {
                    var1_2 += var3[var3_2];
                }
            }
            if (!var2_2) {
                return null;
            }
            return var1_2;
        },

        method_2551(arg0: unknown, arg1: unknown) {
            let var1_2 = 0;
            let var2_2 = true;
            const var3_2 = var1.method_2019(Js5ConfigGroup_.field_1127.field_634, arg0);
            if (var3_2 === null) {
                return null;
            }
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === -1 || var2[var4] === undefined) {
                    continue;
                }
                const var5 = var1.method_2019(Js5ConfigGroup_.field_1126.field_634, var2[var4]);
                if (var5 === null) {
                    var2_2 = false;
                    continue;
                }
                const var6 = (var5 as typeof var5 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(
                    arg0,
                    (var3_2 as typeof var3_2 & { method_2265: () => unknown }).method_2265()
                );
                if (var6 !== undefined) {
                    if (arg1) {
                        var1_2 += (var6 as number) * var3[var4];
                    } else {
                        var1_2 += var6 as number;
                    }
                }
            }
            if (!var2_2) {
                return null;
            }
            return var1_2;
        },

        method_2546(arg0): number {
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === -1 || var2[var2_2] === undefined) {
                    var1++;
                }
            }
            var1 += arg0.getSize() - var2.length;
            return var1;
        },

        method_2547(arg0: number): number {
            if (arg0 === -1) {
                return 0;
            }
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var3.length; var2_2++) {
                if (var2[var2_2] === arg0) {
                    var1 += var3[var2_2];
                }
            }
            return var1;
        },

        method_3853(arg0: number, arg1: number, arg2: number): void {
            var2[arg0] = arg1;
            var3[arg0] = arg2;
        },

        method_1887(arg0: unknown, arg1?) {
            let var1_2 = true;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === undefined || var2[var2_2] === -1) {
                    continue;
                }
                const var3 = var1.method_2019(Js5ConfigGroup_.field_1126.field_634, var2[var2_2]) as {
                    // 783 obf: bootstrap._jxz
                    method_2451: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 783 obf: bootstrap._jyb
                    method_1887: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                if (var3 === null || !var3.method_2451(arg0, 0, null)) {
                    var1_2 = false;
                    continue;
                }
            }
            if (!var1_2) {
                return null;
            }
            const var4: unknown[] = [];
            for (let var5 = 0; var5 < var2.length; var5++) {
                if (var2[var5] === undefined || var2[var5] === -1) {
                    continue;
                }
                const var6 = var1.method_2019(Js5ConfigGroup_.field_1126.field_634, var2[var5]) as {
                    // 783 obf: bootstrap._jxz
                    method_2451: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 783 obf: bootstrap._jyb
                    method_1887: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                var4.push(var6.method_1887(arg0, 0, null));
            }
            const var7 = (ModelRaw_ as ((arg0: { field_1263: unknown[] }) => ModelRaw_) & typeof ModelRaw_)({
                field_1263: var4
            });
            if (arg1 !== undefined && arg1 !== null) {
                arg1.method_2468(var7);
            }
            return var7;
        }
    };

    const var6 = var5.method_2548;

    const var7 = var5.method_2549;

    const var8 = var5.method_2550;

    const var9 = var5.method_2551;

    const var10 = var5.method_2546;

    const var11 = var5.method_2547;

    const var12 = var5.method_3853;

    return var5;
};
