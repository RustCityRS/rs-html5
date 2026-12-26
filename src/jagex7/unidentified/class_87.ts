// 780 obf: bootstrap.buw
export interface class_87 {
    // 780 obf: bootstrap.buw._fai
    method_1791(): boolean;

    // 780 obf: bootstrap.buw._kkz
    method_2784(value: boolean): void;

    // 780 obf: bootstrap.buw._hdf
    getInterfaceID(): number;

    // 780 obf: bootstrap.buw._hdm
    method_1688(): number;

    // 780 obf: bootstrap.buw._klb
    method_2783(value: number): void;

    // 780 obf: bootstrap.buw._kld
    method_2786(): number;

    // 780 obf: bootstrap.buw._klf
    method_2785(): boolean;

    // 780 obf: bootstrap.buw._oc
    method_2787(): void;
}

// 780 obf: bootstrap.buw
export const class_87 = (arg0: {
    // 780 obf: bootstrap._hap
    field_2128: number;
    // 780 obf: bootstrap._hua
    field_3139: number;
    // 780 obf: bootstrap._hub
    field_3140: number;
    // 780 obf: bootstrap._hud
    field_3141: boolean;
}): class_87 => {
    let var1 = false;

    const fields = {} as {
        // 780 obf: bootstrap._hap
        field_2128: number;
        // 780 obf: bootstrap._hua
        field_3139: number;
        // 780 obf: bootstrap._hub
        field_3140: number;
        // 780 obf: bootstrap._hud
        field_3141: boolean;
    };

    const var2: class_87 = {
        // 780 obf: bootstrap.buw._fai
        method_1791() {
            return var1;
        },

        // 780 obf: bootstrap.buw._kkz
        method_2784(arg0: boolean) {
            var1 = arg0;
        },

        // 780 obf: bootstrap.buw._hdf
        getInterfaceID() {
            return fields.field_2128;
        },

        // 780 obf: bootstrap.buw._hdm
        method_1688() {
            return fields.field_3139;
        },

        // 780 obf: bootstrap.buw._klb
        method_2783(arg0: number) {
            fields.field_3139 = arg0;
        },

        // 780 obf: bootstrap.buw._kld
        method_2786() {
            return fields.field_3140;
        },

        // 780 obf: bootstrap.buw._klf
        method_2785() {
            return fields.field_3141;
        },

        // 780 obf: bootstrap.buw._oc
        method_2787() {}
    };
    if (arg0.field_2128 !== undefined && arg0.field_3139 !== undefined && arg0.field_3140 !== undefined && arg0.field_3141 != undefined) {
        fields.field_2128 = arg0.field_2128;
        fields.field_3139 = arg0.field_3139;
        fields.field_3140 = arg0.field_3140;
        fields.field_3141 = arg0.field_3141;
    } else {
        throw new Error('1029 ');
    }
    return var2;
};
