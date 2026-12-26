import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { ModelRaw_ } from '../../../graphics/runetek7/model/ModelRaw';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 858 obf: bootstrap.bos
// 858 obf: bootstrap.bos.a
export class Inventory {
    // 858 obf: bootstrap.bos._msd
    readonly getSlotItem: (arg0: number) => number;

    // 858 obf: bootstrap.bos._msf
    readonly getSlotTotal: (arg0: number) => number;

    // 858 obf: bootstrap.bos._msi
    readonly getTotalCat: (arg0: unknown) => number | null;

    // 858 obf: bootstrap.bos._msk
    readonly getTotalParam: (arg0: unknown, arg1: unknown) => number | null;

    // 858 obf: bootstrap.bos._msl
    readonly getFreeSpace: (arg0: {
        // 858 obf: bootstrap.getSize
        getSize: () => number;
    }) => number;

    // 858 obf: bootstrap.bos._msm
    readonly getUsedSpace: () => number;

    // 858 obf: bootstrap.bos._msn
    readonly getItemCount: (arg0: number) => number;

    // 858 obf: bootstrap.bos._mso
    readonly method_2110: (arg0: number, arg1: number, arg2: number) => void;

    // 858 obf: bootstrap.bos._kji
    readonly getBodyModel: (
        arg0: unknown,
        arg1?: { method_1952: (arg0: unknown) => void; method_1953: (arg0: unknown) => void }
    ) => unknown;

    // 858 obf: bootstrap.bos.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._msb
        field_1800: number;
    }) {
        if (arg0.configProvider === undefined || arg0.field_1800 === undefined) {
            throw new Error('1356 ');
        }
        let var1: typeof ConfigProvider;
        const var2 = new Array<number>(0);
        const var3 = new Array<number>(0);
        {
            var1 = arg0.configProvider;
            const var4 = arg0.field_1800;
        }
        this.getSlotItem = (arg0: number) => {
            if (arg0 < 0 || arg0 > var2.length) {
                return -1;
            } else if (var2[arg0] === undefined) {
                return -1;
            } else {
                return var2[arg0];
            }
        };
        this.getSlotTotal = (arg0: number) => {
            if (arg0 < 0 || arg0 > var3.length) {
                return 0;
            } else if (var3[arg0] === undefined) {
                return 0;
            } else {
                return var3[arg0];
            }
        };
        this.getTotalCat = (arg0: unknown) => {
            let var1_2 = 0;
            let var2_2 = true;
            for (let var3_2 = 0; var3_2 < var2.length; var3_2++) {
                if (var2[var3_2] === -1 || var2[var3_2] === undefined) {
                    continue;
                }
                const var4 = var1.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var2[var3_2]);
                if (var4 === null) {
                    var2_2 = false;
                    continue;
                }
                if ((var4 as typeof var4 & { getCategory: () => unknown }).getCategory() === arg0) {
                    var1_2 += var3[var3_2];
                }
            }
            if (!var2_2) {
                return null;
            }
            return var1_2;
        };
        this.getTotalParam = (arg0: unknown, arg1: unknown) => {
            let var1_2 = 0;
            let var2_2 = true;
            const var3_2 = var1.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, arg0);
            if (var3_2 === null) {
                return null;
            }
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === -1 || var2[var4] === undefined) {
                    continue;
                }
                const var5 = var1.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var2[var4]);
                if (var5 === null) {
                    var2_2 = false;
                    continue;
                }
                const var6 = (var5 as typeof var5 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(
                    arg0,
                    (var3_2 as typeof var3_2 & { method_1436: () => unknown }).method_1436()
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
        };
        this.getFreeSpace = (arg0): number => {
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === -1 || var2[var2_2] === undefined) {
                    var1++;
                }
            }
            var1 += arg0.getSize() - var2.length;
            return var1;
        };
        this.getUsedSpace = (): number => {
            let var1 = 0;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] !== -1 && var2[var2_2] !== undefined) {
                    var1++;
                }
            }
            return var1;
        };
        this.getItemCount = (arg0: number): number => {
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
        };
        this.method_2110 = (arg0: number, arg1: number, arg2: number): void => {
            var2[arg0] = arg1;
            var3[arg0] = arg2;
        };
        this.getBodyModel = (arg0: unknown, arg1?) => {
            let var1_2 = true;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                if (var2[var2_2] === undefined || var2[var2_2] === -1) {
                    continue;
                }
                const var3 = var1.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var2[var2_2]) as {
                    // 858 obf: bootstrap._kjg
                    areBodyModelsReady: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 858 obf: bootstrap._kji
                    getBodyModel: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                if (var3 === null || !var3.areBodyModelsReady(arg0, 0, null)) {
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
                const var6 = var1.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var2[var5]) as {
                    // 858 obf: bootstrap._kjg
                    areBodyModelsReady: (arg0: unknown, arg1: number, arg2: null) => unknown;

                    // 858 obf: bootstrap._kji
                    getBodyModel: (arg0: unknown, arg1: number, arg2: null) => unknown;
                };
                var4.push(var6.getBodyModel(arg0, 0, null));
            }
            const var7 = (ModelRaw_ as ((arg0: { field_570: unknown[] }) => ModelRaw_) & typeof ModelRaw_)({
                field_570: var4
            });
            if (arg1 !== undefined && arg1 !== null) {
                arg1.method_1952(var7);
                arg1.method_1953(var7);
            }
            return var7;
        };
    }
}
