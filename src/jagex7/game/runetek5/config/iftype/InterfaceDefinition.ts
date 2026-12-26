// 789 obf: bootstrap.qu
export interface InterfaceDefinition {
    // 789 obf: bootstrap.qu._hfh
    getInterfaceID: () => number;

    // 789 obf: bootstrap.qu._kzc
    method_3111: () => { method_135: (arg0: unknown) => void }[];

    // 789 obf: bootstrap.qu._kze
    getStaticComponent: (arg0: number) => { method_135: (arg0: unknown) => void };

    // 789 obf: bootstrap.qu._kzg
    method_3415: () => unknown;

    // 789 obf: bootstrap.qu._kzh
    getTopLevelComponents: () => unknown;

    // 789 obf: bootstrap.qu._kzi
    method_3416: (arg0: unknown) => void;

    // 789 obf: bootstrap.qu._kzk
    method_3417: () => unknown;

    // 789 obf: bootstrap.qu._jc
    method_135: (arg0: unknown) => void;
}

// 789 obf: bootstrap.qu.a
// 789 obf: bootstrap.qu
export const InterfaceDefinition = (arg0: {
    // 789 obf: bootstrap._hcs
    field_2226: number;
    // 789 obf: bootstrap._kzl
    field_3760: { method_135: (arg0: unknown) => void }[];
    // 789 obf: bootstrap._kzn
    field_3761: boolean;
    // 789 obf: bootstrap._kzo
    field_3762: unknown;
}) => {
    let var1: number;

    let var2: { method_135: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_2226 !== undefined && arg0.field_3760 !== undefined && arg0.field_3761 !== undefined && arg0.field_3762 !== undefined) {
        var1 = arg0.field_2226;
        var2 = arg0.field_3760;
        var5 = arg0.field_3761;
        var3 = arg0.field_3762;
        var4 = var3;
    } else {
        throw new Error('855 ');
    }
    const var6: InterfaceDefinition = {
        // 789 obf: bootstrap.qu._hfh
        getInterfaceID(): number {
            return var1;
        },

        // 789 obf: bootstrap.qu._kzc
        method_3111() {
            return var2;
        },

        // 789 obf: bootstrap.qu._kze
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 789 obf: bootstrap.qu._kzg
        method_3415() {
            return var3;
        },

        // 789 obf: bootstrap.qu._kzh
        getTopLevelComponents() {
            return var4;
        },

        // 789 obf: bootstrap.qu._kzi
        method_3416(arg0: unknown): void {
            var4 = arg0;
        },

        // 789 obf: bootstrap.qu._kzk
        method_3417() {
            return var5;
        },

        // 789 obf: bootstrap.qu._jc
        method_135(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_135(arg0);
            }
        }
    };
    return var6;
};
