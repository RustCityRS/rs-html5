// 855 obf: bootstrap.ck
export interface InterfaceDefinition {
    // 855 obf: bootstrap.ck._hjz
    getInterfaceID: () => number;

    // 855 obf: bootstrap.ck._lit
    method_2777: () => { method_93: (arg0: unknown) => void }[];

    // 855 obf: bootstrap.ck._liv
    getStaticComponent: (arg0: number) => { method_93: (arg0: unknown) => void };

    // 855 obf: bootstrap.ck._lix
    method_3262: () => unknown;

    // 855 obf: bootstrap.ck._liy
    getTopLevelComponents: () => unknown;

    // 855 obf: bootstrap.ck._lja
    method_3263: (arg0: unknown) => void;

    // 855 obf: bootstrap.ck._ljb
    method_3264: () => unknown;

    // 855 obf: bootstrap.ck._jd
    method_93: (arg0: unknown) => void;
}

// 855 obf: bootstrap.ck.a
// 855 obf: bootstrap.ck
export const InterfaceDefinition = (arg0: {
    // 855 obf: bootstrap._hhf
    field_2372: number;
    // 855 obf: bootstrap._ljd
    field_3461: { method_93: (arg0: unknown) => void }[];
    // 855 obf: bootstrap._ljf
    field_3462: boolean;
    // 855 obf: bootstrap._ljg
    field_3463: unknown;
}) => {
    let var1: number;

    let var2: { method_93: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_2372 !== undefined && arg0.field_3461 !== undefined && arg0.field_3462 !== undefined && arg0.field_3463 !== undefined) {
        var1 = arg0.field_2372;
        var2 = arg0.field_3461;
        var5 = arg0.field_3462;
        var3 = arg0.field_3463;
        var4 = var3;
    } else {
        throw new Error('1218 ');
    }
    const var6: InterfaceDefinition = {
        // 855 obf: bootstrap.ck._hjz
        getInterfaceID(): number {
            return var1;
        },

        // 855 obf: bootstrap.ck._lit
        method_2777() {
            return var2;
        },

        // 855 obf: bootstrap.ck._liv
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 855 obf: bootstrap.ck._lix
        method_3262() {
            return var3;
        },

        // 855 obf: bootstrap.ck._liy
        getTopLevelComponents() {
            return var4;
        },

        // 855 obf: bootstrap.ck._lja
        method_3263(arg0: unknown): void {
            var4 = arg0;
        },

        // 855 obf: bootstrap.ck._ljb
        method_3264() {
            return var5;
        },

        // 855 obf: bootstrap.ck._jd
        method_93(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_93(arg0);
            }
        }
    };
    return var6;
};
