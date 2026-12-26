// 831 obf: bootstrap.bjm
export interface InterfaceDefinition {
    // 831 obf: bootstrap.bjm._hlj
    getInterfaceID: () => number;

    // 831 obf: bootstrap.bjm._ljv
    method_2316: () => { method_420: (arg0: unknown) => void }[];

    // 831 obf: bootstrap.bjm._ljx
    getStaticComponent: (arg0: number) => { method_420: (arg0: unknown) => void };

    // 831 obf: bootstrap.bjm._ljz
    method_2324: () => unknown;

    // 831 obf: bootstrap.bjm._lkb
    getTopLevelComponents: () => unknown;

    // 831 obf: bootstrap.bjm._lkc
    method_2325: (arg0: unknown) => void;

    // 831 obf: bootstrap.bjm._lkd
    method_3644: () => unknown;

    // 831 obf: bootstrap.bjm._je
    method_420: (arg0: unknown) => void;
}

// 831 obf: bootstrap.bjm.a
// 831 obf: bootstrap.bjm
export const InterfaceDefinition = (arg0: {
    // 831 obf: bootstrap._hit
    field_2352: number;
    // 831 obf: bootstrap._lkf
    field_4057: { method_420: (arg0: unknown) => void }[];
    // 831 obf: bootstrap._lkh
    field_4058: boolean;
    // 831 obf: bootstrap._lki
    field_4059: unknown;
}) => {
    let var1: number;

    let var2: { method_420: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_2352 !== undefined && arg0.field_4057 !== undefined && arg0.field_4058 !== undefined && arg0.field_4059 !== undefined) {
        var1 = arg0.field_2352;
        var2 = arg0.field_4057;
        var5 = arg0.field_4058;
        var3 = arg0.field_4059;
        var4 = var3;
    } else {
        throw new Error('426 ');
    }
    const var6: InterfaceDefinition = {
        // 831 obf: bootstrap.bjm._hlj
        getInterfaceID(): number {
            return var1;
        },

        // 831 obf: bootstrap.bjm._ljv
        method_2316() {
            return var2;
        },

        // 831 obf: bootstrap.bjm._ljx
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 831 obf: bootstrap.bjm._ljz
        method_2324() {
            return var3;
        },

        // 831 obf: bootstrap.bjm._lkb
        getTopLevelComponents() {
            return var4;
        },

        // 831 obf: bootstrap.bjm._lkc
        method_2325(arg0: unknown): void {
            var4 = arg0;
        },

        // 831 obf: bootstrap.bjm._lkd
        method_3644() {
            return var5;
        },

        // 831 obf: bootstrap.bjm._je
        method_420(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].method_420(arg0);
            }
        }
    };
    return var6;
};
