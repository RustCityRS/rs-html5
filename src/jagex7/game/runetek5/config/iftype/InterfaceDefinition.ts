// 854 obf: bootstrap.bbh
export interface InterfaceDefinition {
    // 854 obf: bootstrap.bbh._hjm
    getInterfaceID: () => number;

    // 854 obf: bootstrap.bbh._lii
    method_2739: () => { method_302: (arg0: unknown) => void }[];

    // 854 obf: bootstrap.bbh._lij
    getStaticComponent: (arg0: number) => { method_302: (arg0: unknown) => void };

    // 854 obf: bootstrap.bbh._lik
    method_2740: () => unknown;

    // 854 obf: bootstrap.bbh._lim
    getTopLevelComponents: () => unknown;

    // 854 obf: bootstrap.bbh._lin
    method_2741: (arg0: unknown) => void;

    // 854 obf: bootstrap.bbh._liq
    method_3176: () => unknown;

    // 854 obf: bootstrap.bbh._jl
    method_302: (arg0: unknown) => void;
}

// 854 obf: bootstrap.bbh.a
// 854 obf: bootstrap.bbh
export const InterfaceDefinition = (arg0: {
    // 854 obf: bootstrap._hgv
    field_3241: number;
    // 854 obf: bootstrap._lis
    field_3736: { method_302: (arg0: unknown) => void }[];
    // 854 obf: bootstrap._lit
    field_3737: boolean;
    // 854 obf: bootstrap._liv
    field_3738: unknown;
}) => {
    let var1: number;

    let var2: { method_302: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_3241 !== undefined && arg0.field_3736 !== undefined && arg0.field_3737 !== undefined && arg0.field_3738 !== undefined) {
        var1 = arg0.field_3241;
        var2 = arg0.field_3736;
        var5 = arg0.field_3737;
        var3 = arg0.field_3738;
        var4 = var3;
    } else {
        throw new Error('1427 ');
    }
    const var6: InterfaceDefinition = {
        // 854 obf: bootstrap.bbh._hjm
        getInterfaceID(): number {
            return var1;
        },

        // 854 obf: bootstrap.bbh._lii
        method_2739() {
            return var2;
        },

        // 854 obf: bootstrap.bbh._lij
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 854 obf: bootstrap.bbh._lik
        method_2740() {
            return var3;
        },

        // 854 obf: bootstrap.bbh._lim
        getTopLevelComponents() {
            return var4;
        },

        // 854 obf: bootstrap.bbh._lin
        method_2741(arg0: unknown): void {
            var4 = arg0;
        },

        // 854 obf: bootstrap.bbh._liq
        method_3176() {
            return var5;
        },

        // 854 obf: bootstrap.bbh._jl
        method_302(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_302(arg0);
            }
        }
    };
    return var6;
};
