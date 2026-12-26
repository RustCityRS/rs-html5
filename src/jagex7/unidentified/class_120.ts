// 789 obf: bootstrap.cj
export interface class_120 {
    // 789 obf: bootstrap.cj._ber
    getID(): number;

    // 789 obf: bootstrap.cj._csh
    method_3169(): number;

    // 789 obf: bootstrap.cj._bfh
    method_1072(): number;

    // 789 obf: bootstrap.cj._zr
    getFlags(): number;

    // 789 obf: bootstrap.cj._csj
    method_3170(): string | undefined;

    // 789 obf: bootstrap.cj._csk
    method_3171(): string | undefined;

    // 789 obf: bootstrap.cj._csl
    method_3172(): string | undefined;

    // 789 obf: bootstrap.cj._csm
    method_2328(): string | undefined;

    // 789 obf: bootstrap.cj._cso
    method_3173(): number | undefined;

    // 789 obf: bootstrap.cj._csp
    method_3174(): string | undefined;

    // 789 obf: bootstrap.cj._csr
    method_3175(options: {
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap._cst
        field_3522: number;
        // 789 obf: bootstrap.type
        type: number;
        // 789 obf: bootstrap.flags
        flags: number;
        // 789 obf: bootstrap._csu
        field_3523: string | undefined;
        // 789 obf: bootstrap._csv
        field_3524: string | undefined;
        // 789 obf: bootstrap._csx
        field_3525: string | undefined;
        // 789 obf: bootstrap._csy
        field_2731: string | undefined;
        // 789 obf: bootstrap._cta
        field_3526: number | undefined;
        // 789 obf: bootstrap._ctb
        field_3527: string | undefined;
    }): void;
}

// 789 obf: bootstrap.cj.a
// 789 obf: bootstrap.cj
export const class_120 = (arg0?: {
    // 789 obf: bootstrap.id
    id: number;
    // 789 obf: bootstrap._cst
    field_3522: number;
    // 789 obf: bootstrap.type
    type: number;
    // 789 obf: bootstrap.flags
    flags: number;
    // 789 obf: bootstrap._csu
    field_3523: string | undefined;
    // 789 obf: bootstrap._csv
    field_3524: string | undefined;
    // 789 obf: bootstrap._csx
    field_3525: string | undefined;
    // 789 obf: bootstrap._csy
    field_2731: string | undefined;
    // 789 obf: bootstrap._cta
    field_3526: number | undefined;
    // 789 obf: bootstrap._ctb
    field_3527: string | undefined;
}): class_120 => {
    if (arg0 === undefined) {
        throw new Error('494 ');
    }

    const fields = {} as {
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap._cst
        field_3522: number;
        // 789 obf: bootstrap.type
        type: number;
        // 789 obf: bootstrap.flags
        flags: number;
        // 789 obf: bootstrap._csu
        field_3523: string | undefined;
        // 789 obf: bootstrap._csv
        field_3524: string | undefined;
        // 789 obf: bootstrap._csx
        field_3525: string | undefined;
        // 789 obf: bootstrap._csy
        field_2731: string | undefined;
        // 789 obf: bootstrap._cta
        field_3526: number | undefined;
        // 789 obf: bootstrap._ctb
        field_3527: string | undefined;
    };

    const var1: class_120 = {
        // 789 obf: bootstrap.cj._ber
        getID() {
            return fields.id;
        },

        // 789 obf: bootstrap.cj._csh
        method_3169() {
            return fields.field_3522;
        },

        // 789 obf: bootstrap.cj._bfh
        method_1072() {
            return fields.type;
        },

        // 789 obf: bootstrap.cj._zr
        getFlags() {
            return fields.flags;
        },

        // 789 obf: bootstrap.cj._csj
        method_3170() {
            return fields.field_3523;
        },

        // 789 obf: bootstrap.cj._csk
        method_3171() {
            return fields.field_3524;
        },

        // 789 obf: bootstrap.cj._csl
        method_3172() {
            return fields.field_3525;
        },

        // 789 obf: bootstrap.cj._csm
        method_2328() {
            return fields.field_2731;
        },

        // 789 obf: bootstrap.cj._cso
        method_3173() {
            return fields.field_3526;
        },

        // 789 obf: bootstrap.cj._csp
        method_3174() {
            return fields.field_3527;
        },

        // 789 obf: bootstrap.cj._csr
        method_3175(arg0) {
            fields.id = arg0.id;
            fields.field_3522 = arg0.field_3522;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_3523 = arg0.field_3523;
            fields.field_3524 = arg0.field_3524;
            fields.field_3525 = arg0.field_3525;
            fields.field_2731 = arg0.field_2731;
            fields.field_3526 = arg0.field_3526;
            fields.field_3527 = arg0.field_3527;
        }
    };
    const var2 = var1.method_3175;
    var2(arg0);
    return var1;
};
