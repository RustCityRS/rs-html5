// 855 obf: bootstrap.qq

// 855 obf: bootstrap.qq.a
// 855 obf: bootstrap.qq
export const class_103 = <TPhraseType,>(arg0?: {
    // 855 obf: bootstrap._qof
    field_3643: number;
    // 855 obf: bootstrap._qog
    field_3644: TPhraseType;
    // 855 obf: bootstrap._qoh
    field_3645?: number[];
}): {
    // 855 obf: bootstrap.qq._mvi
    method_3608(): number;

    // 855 obf: bootstrap.qq._qoc
    method_3609(): TPhraseType;

    // 855 obf: bootstrap.qq._qod
    method_3610(): number[];

    // 855 obf: bootstrap.qq._qoe
    method_3611(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 855 obf: bootstrap._qof
        field_3643: number;
        // 855 obf: bootstrap._qog
        field_3644: TPhraseType;
        // 855 obf: bootstrap._qoh
        field_3645?: number[];
    }>;

    const var1: {
        // 855 obf: bootstrap.qq._mvi
        method_3608(): number;

        // 855 obf: bootstrap.qq._qoc
        method_3609(): TPhraseType;

        // 855 obf: bootstrap.qq._qod
        method_3610(): number[];

        // 855 obf: bootstrap.qq._qoe
        method_3611(index: number, value: number): void;
    } = {
        // 855 obf: bootstrap.qq._mvi
        method_3608() {
            return fields.field_3643;
        },

        // 855 obf: bootstrap.qq._qoc
        method_3609() {
            return fields.field_3644;
        },

        // 855 obf: bootstrap.qq._qod
        method_3610() {
            return fields.field_3645;
        },

        // 855 obf: bootstrap.qq._qoe
        method_3611(arg0: number, arg1: number) {
            fields.field_3645[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_3643 !== undefined && arg0.field_3644 !== undefined) {
        fields.field_3643 = arg0.field_3643;
        fields.field_3644 = arg0.field_3644;
        if (arg0.field_3645 !== undefined) {
            fields.field_3645 = arg0.field_3645;
        } else {
            fields.field_3645 = [];
        }
    } else {
        throw new Error('1520 ');
    }
    return var1;
};
