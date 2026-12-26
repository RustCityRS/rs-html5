// 822 obf: bootstrap.gq
export interface InterfaceDefinition {
    // 822 obf: bootstrap.gq._hjg
    getInterfaceID: () => number;

    // 822 obf: bootstrap.gq._ldp
    method_3145: () => { method_150: (arg0: unknown) => void }[];

    // 822 obf: bootstrap.gq._ldq
    getStaticComponent: (arg0: number) => { method_150: (arg0: unknown) => void };

    // 822 obf: bootstrap.gq._ldr
    method_3146: () => unknown;

    // 822 obf: bootstrap.gq._lds
    getTopLevelComponents: () => unknown;

    // 822 obf: bootstrap.gq._ldu
    method_3147: (arg0: unknown) => void;

    // 822 obf: bootstrap.gq._ldw
    method_3148: () => unknown;

    // 822 obf: bootstrap.gq._jk
    method_150: (arg0: unknown) => void;
}

// 822 obf: bootstrap.gq.a
// 822 obf: bootstrap.gq
export const InterfaceDefinition = (arg0: {
    // 822 obf: bootstrap._hgn
    field_3182: number;
    // 822 obf: bootstrap._ldx
    field_3418: { method_150: (arg0: unknown) => void }[];
    // 822 obf: bootstrap._ldz
    field_3419: boolean;
    // 822 obf: bootstrap._leb
    field_3420: unknown;
}) => {
    let var1: number;

    let var2: { method_150: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_3182 !== undefined && arg0.field_3418 !== undefined && arg0.field_3419 !== undefined && arg0.field_3420 !== undefined) {
        var1 = arg0.field_3182;
        var2 = arg0.field_3418;
        var5 = arg0.field_3419;
        var3 = arg0.field_3420;
        var4 = var3;
    } else {
        throw new Error('1163 ');
    }
    const var6: InterfaceDefinition = {
        // 822 obf: bootstrap.gq._hjg
        getInterfaceID(): number {
            return var1;
        },

        // 822 obf: bootstrap.gq._ldp
        method_3145() {
            return var2;
        },

        // 822 obf: bootstrap.gq._ldq
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 822 obf: bootstrap.gq._ldr
        method_3146() {
            return var3;
        },

        // 822 obf: bootstrap.gq._lds
        getTopLevelComponents() {
            return var4;
        },

        // 822 obf: bootstrap.gq._ldu
        method_3147(arg0: unknown): void {
            var4 = arg0;
        },

        // 822 obf: bootstrap.gq._ldw
        method_3148() {
            return var5;
        },

        // 822 obf: bootstrap.gq._jk
        method_150(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_150(arg0);
            }
        }
    };
    return var6;
};
