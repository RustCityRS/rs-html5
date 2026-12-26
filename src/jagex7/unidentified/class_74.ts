// 854 obf: bootstrap.byg
export interface class_74 {
    // 854 obf: bootstrap.byg._fdc
    method_1528(): boolean;

    // 854 obf: bootstrap.byg._kwx
    method_2768(value: boolean): void;

    // 854 obf: bootstrap.byg._hjm
    getInterfaceID(): number;

    // 854 obf: bootstrap.byg._hjt
    method_2625(): number;

    // 854 obf: bootstrap.byg._kwy
    method_2769(value: number): void;

    // 854 obf: bootstrap.byg._kxa
    method_2770(): number;

    // 854 obf: bootstrap.byg._kxc
    method_2771(): boolean;

    // 854 obf: bootstrap.byg._oo
    method_2772(): void;
}

// 854 obf: bootstrap.byg
export const class_74 = (arg0: {
    // 854 obf: bootstrap._hgv
    field_3241: number;
    // 854 obf: bootstrap._ieg
    field_3331: number;
    // 854 obf: bootstrap._iei
    field_3332: number;
    // 854 obf: bootstrap._iej
    field_3333: boolean;
}): class_74 => {
    let var1 = false;

    const fields = {} as {
        // 854 obf: bootstrap._hgv
        field_3241: number;
        // 854 obf: bootstrap._ieg
        field_3331: number;
        // 854 obf: bootstrap._iei
        field_3332: number;
        // 854 obf: bootstrap._iej
        field_3333: boolean;
    };

    const var2: class_74 = {
        // 854 obf: bootstrap.byg._fdc
        method_1528() {
            return var1;
        },

        // 854 obf: bootstrap.byg._kwx
        method_2768(arg0: boolean) {
            var1 = arg0;
        },

        // 854 obf: bootstrap.byg._hjm
        getInterfaceID() {
            return fields.field_3241;
        },

        // 854 obf: bootstrap.byg._hjt
        method_2625() {
            return fields.field_3331;
        },

        // 854 obf: bootstrap.byg._kwy
        method_2769(arg0: number) {
            fields.field_3331 = arg0;
        },

        // 854 obf: bootstrap.byg._kxa
        method_2770() {
            return fields.field_3332;
        },

        // 854 obf: bootstrap.byg._kxc
        method_2771() {
            return fields.field_3333;
        },

        // 854 obf: bootstrap.byg._oo
        method_2772() {}
    };
    if (arg0.field_3241 !== undefined && arg0.field_3331 !== undefined && arg0.field_3332 !== undefined && arg0.field_3333 != undefined) {
        fields.field_3241 = arg0.field_3241;
        fields.field_3331 = arg0.field_3331;
        fields.field_3332 = arg0.field_3332;
        fields.field_3333 = arg0.field_3333;
    } else {
        throw new Error('1416 ');
    }
    return var2;
};
