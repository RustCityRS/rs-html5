// 822 obf: bootstrap.bfi
export interface class_18 {
    // 822 obf: bootstrap.bfi._bfm
    getID(): number;

    // 822 obf: bootstrap.bfi._csv
    method_23(): number;

    // 822 obf: bootstrap.bfi._xr
    method_24(): number;

    // 822 obf: bootstrap.bfi._bah
    getFlags(): number;

    // 822 obf: bootstrap.bfi._csx
    method_25(): string | undefined;

    // 822 obf: bootstrap.bfi._csz
    method_26(): string | undefined;

    // 822 obf: bootstrap.bfi._ctb
    method_27(): string | undefined;

    // 822 obf: bootstrap.bfi._ctc
    method_28(): string | undefined;

    // 822 obf: bootstrap.bfi._cte
    method_29(): number | undefined;

    // 822 obf: bootstrap.bfi._ctf
    method_30(): string | undefined;

    // 822 obf: bootstrap.bfi._cth
    method_31(options: {
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap._cti
        field_44: number;
        // 822 obf: bootstrap.type
        type: number;
        // 822 obf: bootstrap.flags
        flags: number;
        // 822 obf: bootstrap._ctk
        field_45: string | undefined;
        // 822 obf: bootstrap._ctl
        field_46: string | undefined;
        // 822 obf: bootstrap._ctm
        field_47: string | undefined;
        // 822 obf: bootstrap._cto
        field_48: string | undefined;
        // 822 obf: bootstrap._ctp
        field_49: number | undefined;
        // 822 obf: bootstrap._ctq
        field_50: string | undefined;
    }): void;
}

// 822 obf: bootstrap.bfi.a
// 822 obf: bootstrap.bfi
export const class_18 = (arg0?: {
    // 822 obf: bootstrap.id
    id: number;
    // 822 obf: bootstrap._cti
    field_44: number;
    // 822 obf: bootstrap.type
    type: number;
    // 822 obf: bootstrap.flags
    flags: number;
    // 822 obf: bootstrap._ctk
    field_45: string | undefined;
    // 822 obf: bootstrap._ctl
    field_46: string | undefined;
    // 822 obf: bootstrap._ctm
    field_47: string | undefined;
    // 822 obf: bootstrap._cto
    field_48: string | undefined;
    // 822 obf: bootstrap._ctp
    field_49: number | undefined;
    // 822 obf: bootstrap._ctq
    field_50: string | undefined;
}): class_18 => {
    if (arg0 === undefined) {
        throw new Error('791 ');
    }

    const fields = {} as {
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap._cti
        field_44: number;
        // 822 obf: bootstrap.type
        type: number;
        // 822 obf: bootstrap.flags
        flags: number;
        // 822 obf: bootstrap._ctk
        field_45: string | undefined;
        // 822 obf: bootstrap._ctl
        field_46: string | undefined;
        // 822 obf: bootstrap._ctm
        field_47: string | undefined;
        // 822 obf: bootstrap._cto
        field_48: string | undefined;
        // 822 obf: bootstrap._ctp
        field_49: number | undefined;
        // 822 obf: bootstrap._ctq
        field_50: string | undefined;
    };

    const var1: class_18 = {
        // 822 obf: bootstrap.bfi._bfm
        getID() {
            return fields.id;
        },

        // 822 obf: bootstrap.bfi._csv
        method_23() {
            return fields.field_44;
        },

        // 822 obf: bootstrap.bfi._xr
        method_24() {
            return fields.type;
        },

        // 822 obf: bootstrap.bfi._bah
        getFlags() {
            return fields.flags;
        },

        // 822 obf: bootstrap.bfi._csx
        method_25() {
            return fields.field_45;
        },

        // 822 obf: bootstrap.bfi._csz
        method_26() {
            return fields.field_46;
        },

        // 822 obf: bootstrap.bfi._ctb
        method_27() {
            return fields.field_47;
        },

        // 822 obf: bootstrap.bfi._ctc
        method_28() {
            return fields.field_48;
        },

        // 822 obf: bootstrap.bfi._cte
        method_29() {
            return fields.field_49;
        },

        // 822 obf: bootstrap.bfi._ctf
        method_30() {
            return fields.field_50;
        },

        // 822 obf: bootstrap.bfi._cth
        method_31(arg0) {
            fields.id = arg0.id;
            fields.field_44 = arg0.field_44;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_45 = arg0.field_45;
            fields.field_46 = arg0.field_46;
            fields.field_47 = arg0.field_47;
            fields.field_48 = arg0.field_48;
            fields.field_49 = arg0.field_49;
            fields.field_50 = arg0.field_50;
        }
    };
    const var2 = var1.method_31;
    var2(arg0);
    return var1;
};
