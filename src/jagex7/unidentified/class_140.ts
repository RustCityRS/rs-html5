// 780 obf: bootstrap.mz
export interface class_140 {
    // 780 obf: bootstrap.mz._bfj
    getID(): number;

    // 780 obf: bootstrap.mz._cro
    method_3155(): number;

    // 780 obf: bootstrap.mz._bfv
    method_1099(): number;

    // 780 obf: bootstrap.mz._baf
    getFlags(): number;

    // 780 obf: bootstrap.mz._crq
    method_3156(): string | undefined;

    // 780 obf: bootstrap.mz._crr
    method_3157(): string | undefined;

    // 780 obf: bootstrap.mz._crt
    method_3158(): string | undefined;

    // 780 obf: bootstrap.mz._crv
    method_2813(): string | undefined;

    // 780 obf: bootstrap.mz._crx
    method_3159(): number | undefined;

    // 780 obf: bootstrap.mz._crz
    method_3160(): string | undefined;

    // 780 obf: bootstrap.mz._csb
    method_3207(options: {
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap._csd
        field_3532: number;
        // 780 obf: bootstrap.type
        type: number;
        // 780 obf: bootstrap.flags
        flags: number;
        // 780 obf: bootstrap._cse
        field_3533: string | undefined;
        // 780 obf: bootstrap._csg
        field_3534: string | undefined;
        // 780 obf: bootstrap._csh
        field_3535: string | undefined;
        // 780 obf: bootstrap._csj
        field_3536: string | undefined;
        // 780 obf: bootstrap._csl
        field_3537: number | undefined;
        // 780 obf: bootstrap._csn
        field_3510: string | undefined;
    }): void;
}

// 780 obf: bootstrap.mz.a
// 780 obf: bootstrap.mz
export const class_140 = (arg0?: {
    // 780 obf: bootstrap.id
    id: number;
    // 780 obf: bootstrap._csd
    field_3532: number;
    // 780 obf: bootstrap.type
    type: number;
    // 780 obf: bootstrap.flags
    flags: number;
    // 780 obf: bootstrap._cse
    field_3533: string | undefined;
    // 780 obf: bootstrap._csg
    field_3534: string | undefined;
    // 780 obf: bootstrap._csh
    field_3535: string | undefined;
    // 780 obf: bootstrap._csj
    field_3536: string | undefined;
    // 780 obf: bootstrap._csl
    field_3537: number | undefined;
    // 780 obf: bootstrap._csn
    field_3510: string | undefined;
}): class_140 => {
    if (arg0 === undefined) {
        throw new Error('680 ');
    }

    const fields = {} as {
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap._csd
        field_3532: number;
        // 780 obf: bootstrap.type
        type: number;
        // 780 obf: bootstrap.flags
        flags: number;
        // 780 obf: bootstrap._cse
        field_3533: string | undefined;
        // 780 obf: bootstrap._csg
        field_3534: string | undefined;
        // 780 obf: bootstrap._csh
        field_3535: string | undefined;
        // 780 obf: bootstrap._csj
        field_3536: string | undefined;
        // 780 obf: bootstrap._csl
        field_3537: number | undefined;
        // 780 obf: bootstrap._csn
        field_3510: string | undefined;
    };

    const var1: class_140 = {
        // 780 obf: bootstrap.mz._bfj
        getID() {
            return fields.id;
        },

        // 780 obf: bootstrap.mz._cro
        method_3155() {
            return fields.field_3532;
        },

        // 780 obf: bootstrap.mz._bfv
        method_1099() {
            return fields.type;
        },

        // 780 obf: bootstrap.mz._baf
        getFlags() {
            return fields.flags;
        },

        // 780 obf: bootstrap.mz._crq
        method_3156() {
            return fields.field_3533;
        },

        // 780 obf: bootstrap.mz._crr
        method_3157() {
            return fields.field_3534;
        },

        // 780 obf: bootstrap.mz._crt
        method_3158() {
            return fields.field_3535;
        },

        // 780 obf: bootstrap.mz._crv
        method_2813() {
            return fields.field_3536;
        },

        // 780 obf: bootstrap.mz._crx
        method_3159() {
            return fields.field_3537;
        },

        // 780 obf: bootstrap.mz._crz
        method_3160() {
            return fields.field_3510;
        },

        // 780 obf: bootstrap.mz._csb
        method_3207(arg0) {
            fields.id = arg0.id;
            fields.field_3532 = arg0.field_3532;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_3533 = arg0.field_3533;
            fields.field_3534 = arg0.field_3534;
            fields.field_3535 = arg0.field_3535;
            fields.field_3536 = arg0.field_3536;
            fields.field_3537 = arg0.field_3537;
            fields.field_3510 = arg0.field_3510;
        }
    };
    const var2 = var1.method_3207;
    var2(arg0);
    return var1;
};
