// 783 obf: bootstrap.tj
export interface class_150 {
    // 783 obf: bootstrap.tj._bev
    getID(): number;

    // 783 obf: bootstrap.tj._crf
    method_3359(): number;

    // 783 obf: bootstrap.tj._bfk
    method_199(): number;

    // 783 obf: bootstrap.tj._zy
    getFlags(): number;

    // 783 obf: bootstrap.tj._crh
    method_3360(): string | undefined;

    // 783 obf: bootstrap.tj._cri
    method_3361(): string | undefined;

    // 783 obf: bootstrap.tj._crk
    method_3362(): string | undefined;

    // 783 obf: bootstrap.tj._crl
    method_2916(): string | undefined;

    // 783 obf: bootstrap.tj._crn
    method_3363(): number | undefined;

    // 783 obf: bootstrap.tj._cro
    method_3364(): string | undefined;

    // 783 obf: bootstrap.tj._crp
    method_3365(options: {
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap._crr
        field_3636: number;
        // 783 obf: bootstrap.type
        type: number;
        // 783 obf: bootstrap.flags
        flags: number;
        // 783 obf: bootstrap._crt
        field_3637: string | undefined;
        // 783 obf: bootstrap._crv
        field_3638: string | undefined;
        // 783 obf: bootstrap._crx
        field_3639: string | undefined;
        // 783 obf: bootstrap._cry
        field_3263: string | undefined;
        // 783 obf: bootstrap._csa
        field_3640: number | undefined;
        // 783 obf: bootstrap._csb
        field_3641: string | undefined;
    }): void;
}

// 783 obf: bootstrap.tj.a
// 783 obf: bootstrap.tj
export const class_150 = (arg0?: {
    // 783 obf: bootstrap.id
    id: number;
    // 783 obf: bootstrap._crr
    field_3636: number;
    // 783 obf: bootstrap.type
    type: number;
    // 783 obf: bootstrap.flags
    flags: number;
    // 783 obf: bootstrap._crt
    field_3637: string | undefined;
    // 783 obf: bootstrap._crv
    field_3638: string | undefined;
    // 783 obf: bootstrap._crx
    field_3639: string | undefined;
    // 783 obf: bootstrap._cry
    field_3263: string | undefined;
    // 783 obf: bootstrap._csa
    field_3640: number | undefined;
    // 783 obf: bootstrap._csb
    field_3641: string | undefined;
}): class_150 => {
    if (arg0 === undefined) {
        throw new Error('956 ');
    }

    const fields = {} as {
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap._crr
        field_3636: number;
        // 783 obf: bootstrap.type
        type: number;
        // 783 obf: bootstrap.flags
        flags: number;
        // 783 obf: bootstrap._crt
        field_3637: string | undefined;
        // 783 obf: bootstrap._crv
        field_3638: string | undefined;
        // 783 obf: bootstrap._crx
        field_3639: string | undefined;
        // 783 obf: bootstrap._cry
        field_3263: string | undefined;
        // 783 obf: bootstrap._csa
        field_3640: number | undefined;
        // 783 obf: bootstrap._csb
        field_3641: string | undefined;
    };

    const var1: class_150 = {
        // 783 obf: bootstrap.tj._bev
        getID() {
            return fields.id;
        },

        // 783 obf: bootstrap.tj._crf
        method_3359() {
            return fields.field_3636;
        },

        // 783 obf: bootstrap.tj._bfk
        method_199() {
            return fields.type;
        },

        // 783 obf: bootstrap.tj._zy
        getFlags() {
            return fields.flags;
        },

        // 783 obf: bootstrap.tj._crh
        method_3360() {
            return fields.field_3637;
        },

        // 783 obf: bootstrap.tj._cri
        method_3361() {
            return fields.field_3638;
        },

        // 783 obf: bootstrap.tj._crk
        method_3362() {
            return fields.field_3639;
        },

        // 783 obf: bootstrap.tj._crl
        method_2916() {
            return fields.field_3263;
        },

        // 783 obf: bootstrap.tj._crn
        method_3363() {
            return fields.field_3640;
        },

        // 783 obf: bootstrap.tj._cro
        method_3364() {
            return fields.field_3641;
        },

        // 783 obf: bootstrap.tj._crp
        method_3365(arg0) {
            fields.id = arg0.id;
            fields.field_3636 = arg0.field_3636;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_3637 = arg0.field_3637;
            fields.field_3638 = arg0.field_3638;
            fields.field_3639 = arg0.field_3639;
            fields.field_3263 = arg0.field_3263;
            fields.field_3640 = arg0.field_3640;
            fields.field_3641 = arg0.field_3641;
        }
    };
    const var2 = var1.method_3365;
    var2(arg0);
    return var1;
};
