// 822 obf: bootstrap.cbb
export interface class_88 {
    // 822 obf: bootstrap.cbb._ffw
    method_2250(): boolean;

    // 822 obf: bootstrap.cbb._ksn
    method_3035(value: boolean): void;

    // 822 obf: bootstrap.cbb._hjg
    getInterfaceID(): number;

    // 822 obf: bootstrap.cbb._hjo
    method_2788(): number;

    // 822 obf: bootstrap.cbb._kso
    method_3036(value: number): void;

    // 822 obf: bootstrap.cbb._ksq
    method_3037(): number;

    // 822 obf: bootstrap.cbb._kss
    method_3038(): boolean;

    // 822 obf: bootstrap.cbb._oi
    method_3039(): void;
}

// 822 obf: bootstrap.cbb
export const class_88 = (arg0: {
    // 822 obf: bootstrap._hgn
    field_3182: number;
    // 822 obf: bootstrap._iau
    field_3366: number;
    // 822 obf: bootstrap._iaw
    field_3367: number;
    // 822 obf: bootstrap._iax
    field_3368: boolean;
}): class_88 => {
    let var1 = false;

    const fields = {} as {
        // 822 obf: bootstrap._hgn
        field_3182: number;
        // 822 obf: bootstrap._iau
        field_3366: number;
        // 822 obf: bootstrap._iaw
        field_3367: number;
        // 822 obf: bootstrap._iax
        field_3368: boolean;
    };

    const var2: class_88 = {
        // 822 obf: bootstrap.cbb._ffw
        method_2250() {
            return var1;
        },

        // 822 obf: bootstrap.cbb._ksn
        method_3035(arg0: boolean) {
            var1 = arg0;
        },

        // 822 obf: bootstrap.cbb._hjg
        getInterfaceID() {
            return fields.field_3182;
        },

        // 822 obf: bootstrap.cbb._hjo
        method_2788() {
            return fields.field_3366;
        },

        // 822 obf: bootstrap.cbb._kso
        method_3036(arg0: number) {
            fields.field_3366 = arg0;
        },

        // 822 obf: bootstrap.cbb._ksq
        method_3037() {
            return fields.field_3367;
        },

        // 822 obf: bootstrap.cbb._kss
        method_3038() {
            return fields.field_3368;
        },

        // 822 obf: bootstrap.cbb._oi
        method_3039() {}
    };
    if (arg0.field_3182 !== undefined && arg0.field_3366 !== undefined && arg0.field_3367 !== undefined && arg0.field_3368 != undefined) {
        fields.field_3182 = arg0.field_3182;
        fields.field_3366 = arg0.field_3366;
        fields.field_3367 = arg0.field_3367;
        fields.field_3368 = arg0.field_3368;
    } else {
        throw new Error('1152 ');
    }
    return var2;
};
