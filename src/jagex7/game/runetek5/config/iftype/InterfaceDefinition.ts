// 780 obf: bootstrap.bhq
export interface InterfaceDefinition {
    // 780 obf: bootstrap.bhq._hdf
    getInterfaceID: () => number;

    // 780 obf: bootstrap.bhq._kvh
    method_2661: () => { method_607: (arg0: unknown) => void }[];

    // 780 obf: bootstrap.bhq._kvi
    getStaticComponent: (arg0: number) => { method_607: (arg0: unknown) => void };

    // 780 obf: bootstrap.bhq._kvk
    method_2662: () => unknown;

    // 780 obf: bootstrap.bhq._kvm
    getTopLevelComponents: () => unknown;

    // 780 obf: bootstrap.bhq._kvn
    method_2663: (arg0: unknown) => void;

    // 780 obf: bootstrap.bhq._kvo
    method_2664: () => unknown;

    // 780 obf: bootstrap.bhq._iq
    method_607: (arg0: unknown) => void;
}

// 780 obf: bootstrap.bhq.a
// 780 obf: bootstrap.bhq
export const InterfaceDefinition = (arg0: {
    // 780 obf: bootstrap._hap
    field_2128: number;
    // 780 obf: bootstrap._kvq
    field_3098: { method_607: (arg0: unknown) => void }[];
    // 780 obf: bootstrap._kvr
    field_3099: boolean;
    // 780 obf: bootstrap._kvt
    field_3100: unknown;
}) => {
    let var1: number;

    let var2: { method_607: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_2128 !== undefined && arg0.field_3098 !== undefined && arg0.field_3099 !== undefined && arg0.field_3100 !== undefined) {
        var1 = arg0.field_2128;
        var2 = arg0.field_3098;
        var5 = arg0.field_3099;
        var3 = arg0.field_3100;
        var4 = var3;
    } else {
        throw new Error('1040 ');
    }
    const var6: InterfaceDefinition = {
        // 780 obf: bootstrap.bhq._hdf
        getInterfaceID(): number {
            return var1;
        },

        // 780 obf: bootstrap.bhq._kvh
        method_2661() {
            return var2;
        },

        // 780 obf: bootstrap.bhq._kvi
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 780 obf: bootstrap.bhq._kvk
        method_2662() {
            return var3;
        },

        // 780 obf: bootstrap.bhq._kvm
        getTopLevelComponents() {
            return var4;
        },

        // 780 obf: bootstrap.bhq._kvn
        method_2663(arg0: unknown): void {
            var4 = arg0;
        },

        // 780 obf: bootstrap.bhq._kvo
        method_2664() {
            return var5;
        },

        // 780 obf: bootstrap.bhq._iq
        method_607(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_607(arg0);
            }
        }
    };
    return var6;
};
