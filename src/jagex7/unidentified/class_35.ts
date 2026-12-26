// 789 obf: bootstrap.bgy
export interface class_35 {
    // 789 obf: bootstrap.bgy._fci
    method_2051(): boolean;

    // 789 obf: bootstrap.bgy._koo
    method_2067(value: boolean): void;

    // 789 obf: bootstrap.bgy._hfh
    getInterfaceID(): number;

    // 789 obf: bootstrap.bgy._hfo
    method_2068(): number;

    // 789 obf: bootstrap.bgy._koq
    method_2069(value: number): void;

    // 789 obf: bootstrap.bgy._kor
    method_2070(): number;

    // 789 obf: bootstrap.bgy._kos
    method_2071(): boolean;

    // 789 obf: bootstrap.bgy._of
    method_2072(): void;
}

// 789 obf: bootstrap.bgy
export const class_35 = (arg0: {
    // 789 obf: bootstrap._hcs
    field_2226: number;
    // 789 obf: bootstrap._hwg
    field_2227: number;
    // 789 obf: bootstrap._hwh
    field_2228: number;
    // 789 obf: bootstrap._hwj
    field_2229: boolean;
}): class_35 => {
    let var1 = false;

    const fields = {} as {
        // 789 obf: bootstrap._hcs
        field_2226: number;
        // 789 obf: bootstrap._hwg
        field_2227: number;
        // 789 obf: bootstrap._hwh
        field_2228: number;
        // 789 obf: bootstrap._hwj
        field_2229: boolean;
    };

    const var2: class_35 = {
        // 789 obf: bootstrap.bgy._fci
        method_2051() {
            return var1;
        },

        // 789 obf: bootstrap.bgy._koo
        method_2067(arg0: boolean) {
            var1 = arg0;
        },

        // 789 obf: bootstrap.bgy._hfh
        getInterfaceID() {
            return fields.field_2226;
        },

        // 789 obf: bootstrap.bgy._hfo
        method_2068() {
            return fields.field_2227;
        },

        // 789 obf: bootstrap.bgy._koq
        method_2069(arg0: number) {
            fields.field_2227 = arg0;
        },

        // 789 obf: bootstrap.bgy._kor
        method_2070() {
            return fields.field_2228;
        },

        // 789 obf: bootstrap.bgy._kos
        method_2071() {
            return fields.field_2229;
        },

        // 789 obf: bootstrap.bgy._of
        method_2072() {}
    };
    if (arg0.field_2226 !== undefined && arg0.field_2227 !== undefined && arg0.field_2228 !== undefined && arg0.field_2229 != undefined) {
        fields.field_2226 = arg0.field_2226;
        fields.field_2227 = arg0.field_2227;
        fields.field_2228 = arg0.field_2228;
        fields.field_2229 = arg0.field_2229;
    } else {
        throw new Error('844 ');
    }
    return var2;
};
