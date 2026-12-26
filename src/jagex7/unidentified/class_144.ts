// 783 obf: bootstrap.ru
export interface class_144 {
    // 783 obf: bootstrap.ru._faf
    method_3065(): boolean;

    // 783 obf: bootstrap.ru._kkl
    method_3067(value: boolean): void;

    // 783 obf: bootstrap.ru._hcz
    getInterfaceID(): number;

    // 783 obf: bootstrap.ru._hdh
    method_197(): number;

    // 783 obf: bootstrap.ru._kkn
    method_3068(value: number): void;

    // 783 obf: bootstrap.ru._kkp
    method_3069(): number;

    // 783 obf: bootstrap.ru._kkr
    method_3070(): boolean;

    // 783 obf: bootstrap.ru._og
    method_3071(): void;
}

// 783 obf: bootstrap.ru
export const class_144 = (arg0: {
    // 783 obf: bootstrap._haj
    field_170: number;
    // 783 obf: bootstrap._htf
    field_3381: number;
    // 783 obf: bootstrap._hth
    field_3382: number;
    // 783 obf: bootstrap._hti
    field_3383: boolean;
}): class_144 => {
    let var1 = false;

    const fields = {} as {
        // 783 obf: bootstrap._haj
        field_170: number;
        // 783 obf: bootstrap._htf
        field_3381: number;
        // 783 obf: bootstrap._hth
        field_3382: number;
        // 783 obf: bootstrap._hti
        field_3383: boolean;
    };

    const var2: class_144 = {
        // 783 obf: bootstrap.ru._faf
        method_3065() {
            return var1;
        },

        // 783 obf: bootstrap.ru._kkl
        method_3067(arg0: boolean) {
            var1 = arg0;
        },

        // 783 obf: bootstrap.ru._hcz
        getInterfaceID() {
            return fields.field_170;
        },

        // 783 obf: bootstrap.ru._hdh
        method_197() {
            return fields.field_3381;
        },

        // 783 obf: bootstrap.ru._kkn
        method_3068(arg0: number) {
            fields.field_3381 = arg0;
        },

        // 783 obf: bootstrap.ru._kkp
        method_3069() {
            return fields.field_3382;
        },

        // 783 obf: bootstrap.ru._kkr
        method_3070() {
            return fields.field_3383;
        },

        // 783 obf: bootstrap.ru._og
        method_3071() {}
    };
    if (arg0.field_170 !== undefined && arg0.field_3381 !== undefined && arg0.field_3382 !== undefined && arg0.field_3383 != undefined) {
        fields.field_170 = arg0.field_170;
        fields.field_3381 = arg0.field_3381;
        fields.field_3382 = arg0.field_3382;
        fields.field_3383 = arg0.field_3383;
    } else {
        throw new Error('1306 ');
    }
    return var2;
};
