// 855 obf: bootstrap.tu
export interface class_113 {
    // 855 obf: bootstrap.tu._fcg
    method_2680(): boolean;

    // 855 obf: bootstrap.tu._kxo
    method_2903(value: boolean): void;

    // 855 obf: bootstrap.tu._hjz
    getInterfaceID(): number;

    // 855 obf: bootstrap.tu._hki
    method_2109(): number;

    // 855 obf: bootstrap.tu._kxp
    method_2904(value: number): void;

    // 855 obf: bootstrap.tu._kxq
    method_2905(): number;

    // 855 obf: bootstrap.tu._kxs
    method_2906(): boolean;

    // 855 obf: bootstrap.tu._oo
    method_2907(): void;
}

// 855 obf: bootstrap.tu
export const class_113 = (arg0: {
    // 855 obf: bootstrap._hhf
    field_2372: number;
    // 855 obf: bootstrap._ieo
    field_3135: number;
    // 855 obf: bootstrap._ieq
    field_3136: number;
    // 855 obf: bootstrap._ier
    field_3137: boolean;
}): class_113 => {
    let var1 = false;

    const fields = {} as {
        // 855 obf: bootstrap._hhf
        field_2372: number;
        // 855 obf: bootstrap._ieo
        field_3135: number;
        // 855 obf: bootstrap._ieq
        field_3136: number;
        // 855 obf: bootstrap._ier
        field_3137: boolean;
    };

    const var2: class_113 = {
        // 855 obf: bootstrap.tu._fcg
        method_2680() {
            return var1;
        },

        // 855 obf: bootstrap.tu._kxo
        method_2903(arg0: boolean) {
            var1 = arg0;
        },

        // 855 obf: bootstrap.tu._hjz
        getInterfaceID() {
            return fields.field_2372;
        },

        // 855 obf: bootstrap.tu._hki
        method_2109() {
            return fields.field_3135;
        },

        // 855 obf: bootstrap.tu._kxp
        method_2904(arg0: number) {
            fields.field_3135 = arg0;
        },

        // 855 obf: bootstrap.tu._kxq
        method_2905() {
            return fields.field_3136;
        },

        // 855 obf: bootstrap.tu._kxs
        method_2906() {
            return fields.field_3137;
        },

        // 855 obf: bootstrap.tu._oo
        method_2907() {}
    };
    if (arg0.field_2372 !== undefined && arg0.field_3135 !== undefined && arg0.field_3136 !== undefined && arg0.field_3137 != undefined) {
        fields.field_2372 = arg0.field_2372;
        fields.field_3135 = arg0.field_3135;
        fields.field_3136 = arg0.field_3136;
        fields.field_3137 = arg0.field_3137;
    } else {
        throw new Error('1207 ');
    }
    return var2;
};
