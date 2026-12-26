import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { ModelRaw_ } from '../../../graphics/runetek7/model/ModelRaw';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 822 obf: bootstrap.byx
export interface Inventory {
    // 822 obf: bootstrap.byx._mne
    method_3723: (arg0: number) => number;

    // 822 obf: bootstrap.byx._mng
    method_3724: (arg0: number) => number;

    // 822 obf: bootstrap.byx._mnh
    method_3725: (arg0: unknown) => number | null;

    // 822 obf: bootstrap.byx._mni
    method_3726: (arg0: unknown, arg1: unknown) => number | null;

    // 822 obf: bootstrap.byx._mnj
    method_3721: (arg0: {
        // 822 obf: bootstrap.getSize
        getSize: () => number;
    }) => number;

    // 822 obf: bootstrap.byx._mnk
    method_3727: () => number;

    // 822 obf: bootstrap.byx._mnl
    method_3722: (arg0: number) => number;

    // 822 obf: bootstrap.byx._mnm
    method_3093: (arg0: number, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap.byx._kfh
    method_1111: (arg0: unknown, arg1?: { method_1581: (arg0: unknown) => void }) => unknown;
}

// 822 obf: bootstrap.byx.a
// 822 obf: bootstrap.byx
export const Inventory = (arg0: {
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._mnd
    field_3828: number;
}) => {
    let var1: typeof ConfigProvider;

    const var2 = new Array<number>(0);
    const var3 = new Array<number>(0);
    if (arg0.field_1488 !== undefined && arg0.field_3828 !== undefined) {
        var1 = arg0.field_1488;
        const var4 = arg0.field_3828;
    } else {
        throw new Error('1228 ');
    }

    const var5: Inventory = {
        // 822 obf: bootstrap.byx._mne
        method_3723(arg0: number) {
            if (arg0 < 0 || arg0 > var2.length) {
                return -1;
            } else if (var2[arg0] === undefined) {
                return -1;
            } else {
                return var2[arg0];
            }
        },

        method_3724(arg0: number) {
            if (arg0 < 0 || arg0 > var3.length) {
                return 0;
            } else if (var3[arg0] === undefined) {
                return 0;
            } else {
                return var3[arg0];
            }
        },

        method_3725(arg0: unknown) {
            let var1_2 = 0;
            let var2_2 = true;
            for (let var3_2 = 0; var3_2 < var2.length; var3_2++) {
                if (var2[var3_2] === -1 || var2[var3_2] === undefined) {
                    continue;
                }
                const var4 = var1.method_1505(Js5ConfigGroup_.field_624.field_614, var2[var3_2]);
                if (var4 === null) {
                    var2_2 = false;
                    continue;
                }
                if ((var4 as typeof var4 & { method_2460: () => unknown }).method_2460() === arg0) {
                    var1_2 += var3[var3_2];
                }
            }
            if (!var2_2) {
                return null;
            }
            return var1_2;
        },

        method_3726(arg0: unknown, arg1: unknown) {
            let var1_2 = 0;
            let var2_2 = true;
            const var3_2 = var1.method_1505(Js5ConfigGroup_.field_625.field_614, arg0);
            if (var3_2 === null) {
                return null;
            }
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === -1 || var2[var4] === undefined) {
                    continue;
                }
                const var5 = var1.method_1505(Js5ConfigGroup_.field_624.field_614, var2[var4]);
                if (var5 === null) {
                    var2_2 = false;
                    continue;
                }
                const var6 = (var5 as typeof var5 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(
                    arg0,
                    (var3_2 as typeof var3_2 & { method_2463: () => unknown }).method_2463()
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

        method_3721(arg0): number {
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === -1 || var2[var2_2] === undefined) {
                    var1++;
                }
            }
            var1 += arg0.getSize() - var2.length;
            return var1;
        },

        // 822 obf: bootstrap.byx._mnk
        method_3727(): number {
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] !== -1 && var2[var2_2] !== undefined) {
                    var1++;
                }
            }
            return var1;
        },

        // 822 obf: bootstrap.byx._mnl
        method_3722(arg0: number): number {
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

        method_3093(arg0: number, arg1: number, arg2: number): void {
            var2[arg0] = arg1;
            var3[arg0] = arg2;
        },

        method_1111(arg0: unknown, arg1?) {
            let var1_2 = true;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === undefined || var2[var2_2] === -1) {
                    continue;
                }
                const var3 = var1.method_1505(Js5ConfigGroup_.field_624.field_614, var2[var2_2]) as {
                    // 822 obf: bootstrap._kfg
                    method_1110: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 822 obf: bootstrap._kfh
                    method_1111: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                if (var3 === null || !var3.method_1110(arg0, 0, null)) {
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
                const var6 = var1.method_1505(Js5ConfigGroup_.field_624.field_614, var2[var5]) as {
                    // 822 obf: bootstrap._kfg
                    method_1110: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 822 obf: bootstrap._kfh
                    method_1111: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                var4.push(var6.method_1111(arg0, 0, null));
            }
            const var7 = (ModelRaw_ as ((arg0: { field_966: unknown[] }) => ModelRaw_) & typeof ModelRaw_)({
                field_966: var4
            });
            if (arg1 !== undefined && arg1 !== null) {
                arg1.method_1581(var7);
            }
            return var7;
        }
    };

    const var6 = var5.method_3723;

    const var7 = var5.method_3724;

    const var8 = var5.method_3725;

    const var9 = var5.method_3726;

    const var10 = var5.method_3721;

    const var11 = var5.method_3722;

    const var12 = var5.method_3093;

    return var5;
};
