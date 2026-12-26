// 831 obf: bootstrap.blg
export interface class_35 {
    // 831 obf: bootstrap.blg._fgf
    method_1906(): boolean;

    // 831 obf: bootstrap.blg._kyp
    method_1907(value: boolean): void;

    // 831 obf: bootstrap.blg._hlj
    getInterfaceID(): number;

    // 831 obf: bootstrap.blg._hls
    method_1908(): number;

    // 831 obf: bootstrap.blg._kyq
    method_1909(value: number): void;

    // 831 obf: bootstrap.blg._kyr
    method_1910(): number;

    // 831 obf: bootstrap.blg._kys
    method_1911(): boolean;

    // 831 obf: bootstrap.blg._or
    _or(): void;
}

// 831 obf: bootstrap.blg
export const class_35 = (arg0: {
    // 831 obf: bootstrap._hit
    field_2352: number;
    // 831 obf: bootstrap._igg
    field_2353: number;
    // 831 obf: bootstrap._igh
    field_2354: number;
    // 831 obf: bootstrap._igi
    field_2355: boolean;
}): class_35 => {
    let var1 = false;

    const fields = {} as {
        // 831 obf: bootstrap._hit
        field_2352: number;
        // 831 obf: bootstrap._igg
        field_2353: number;
        // 831 obf: bootstrap._igh
        field_2354: number;
        // 831 obf: bootstrap._igi
        field_2355: boolean;
    };

    const var2: class_35 = {
        // 831 obf: bootstrap.blg._fgf
        method_1906() {
            return var1;
        },

        // 831 obf: bootstrap.blg._kyp
        method_1907(arg0: boolean) {
            var1 = arg0;
        },

        // 831 obf: bootstrap.blg._hlj
        getInterfaceID() {
            return fields.field_2352;
        },

        // 831 obf: bootstrap.blg._hls
        method_1908() {
            return fields.field_2353;
        },

        // 831 obf: bootstrap.blg._kyq
        method_1909(arg0: number) {
            fields.field_2353 = arg0;
        },

        // 831 obf: bootstrap.blg._kyr
        method_1910() {
            return fields.field_2354;
        },

        // 831 obf: bootstrap.blg._kys
        method_1911() {
            return fields.field_2355;
        },

        // 831 obf: bootstrap.blg._or
        _or() {}
    };
    if (arg0.field_2352 !== undefined && arg0.field_2353 !== undefined && arg0.field_2354 !== undefined && arg0.field_2355 != undefined) {
        fields.field_2352 = arg0.field_2352;
        fields.field_2353 = arg0.field_2353;
        fields.field_2354 = arg0.field_2354;
        fields.field_2355 = arg0.field_2355;
    } else {
        throw new Error('415 ');
    }
    return var2;
};
