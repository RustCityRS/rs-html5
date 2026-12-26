// 783 obf: bootstrap.bqi
export interface InterfaceDefinition {
    // 783 obf: bootstrap.bqi._hcz
    getInterfaceID: () => number;

    // 783 obf: bootstrap.bqi._kuv
    method_2528: () => { method_68: (arg0: unknown) => void }[];

    // 783 obf: bootstrap.bqi._kux
    getStaticComponent: (arg0: number) => { method_68: (arg0: unknown) => void };

    // 783 obf: bootstrap.bqi._kuy
    method_2529: () => unknown;

    // 783 obf: bootstrap.bqi._kuz
    getTopLevelComponents: () => unknown;

    // 783 obf: bootstrap.bqi._kvb
    method_2530: (arg0: unknown) => void;

    // 783 obf: bootstrap.bqi._kvd
    method_3436: () => unknown;

    // 783 obf: bootstrap.bqi._it
    method_68: (arg0: unknown) => void;
}

// 783 obf: bootstrap.bqi.a
// 783 obf: bootstrap.bqi
export const InterfaceDefinition = (arg0: {
    // 783 obf: bootstrap._haj
    field_170: number;
    // 783 obf: bootstrap._kve
    field_3700: { method_68: (arg0: unknown) => void }[];
    // 783 obf: bootstrap._kvg
    field_3701: boolean;
    // 783 obf: bootstrap._kvh
    field_3702: unknown;
}) => {
    let var1: number;

    let var2: { method_68: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_170 !== undefined && arg0.field_3700 !== undefined && arg0.field_3701 !== undefined && arg0.field_3702 !== undefined) {
        var1 = arg0.field_170;
        var2 = arg0.field_3700;
        var5 = arg0.field_3701;
        var3 = arg0.field_3702;
        var4 = var3;
    } else {
        throw new Error('1317 ');
    }
    const var6: InterfaceDefinition = {
        // 783 obf: bootstrap.bqi._hcz
        getInterfaceID(): number {
            return var1;
        },

        // 783 obf: bootstrap.bqi._kuv
        method_2528() {
            return var2;
        },

        // 783 obf: bootstrap.bqi._kux
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 783 obf: bootstrap.bqi._kuy
        method_2529() {
            return var3;
        },

        // 783 obf: bootstrap.bqi._kuz
        getTopLevelComponents() {
            return var4;
        },

        // 783 obf: bootstrap.bqi._kvb
        method_2530(arg0: unknown): void {
            var4 = arg0;
        },

        // 783 obf: bootstrap.bqi._kvd
        method_3436() {
            return var5;
        },

        // 783 obf: bootstrap.bqi._it
        method_68(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_68(arg0);
            }
        }
    };
    return var6;
};
