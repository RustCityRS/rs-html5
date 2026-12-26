// 789 obf: bootstrap.rd

// 789 obf: bootstrap.rd.a
// 789 obf: bootstrap.rd
export const class_159 = <TPhraseType,>(arg0?: {
    // 789 obf: bootstrap._pwl
    field_4133: number;
    // 789 obf: bootstrap._pwm
    field_4134: TPhraseType;
    // 789 obf: bootstrap._pwo
    field_4135?: number[];
}): {
    // 789 obf: bootstrap.rd._mll
    method_3598(): number;

    // 789 obf: bootstrap.rd._pwg
    method_3840(): TPhraseType;

    // 789 obf: bootstrap.rd._pwi
    method_3841(): number[];

    // 789 obf: bootstrap.rd._pwj
    method_3842(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 789 obf: bootstrap._pwl
        field_4133: number;
        // 789 obf: bootstrap._pwm
        field_4134: TPhraseType;
        // 789 obf: bootstrap._pwo
        field_4135?: number[];
    }>;

    const var1: {
        // 789 obf: bootstrap.rd._mll
        method_3598(): number;

        // 789 obf: bootstrap.rd._pwg
        method_3840(): TPhraseType;

        // 789 obf: bootstrap.rd._pwi
        method_3841(): number[];

        // 789 obf: bootstrap.rd._pwj
        method_3842(index: number, value: number): void;
    } = {
        // 789 obf: bootstrap.rd._mll
        method_3598() {
            return fields.field_4133;
        },

        // 789 obf: bootstrap.rd._pwg
        method_3840() {
            return fields.field_4134;
        },

        // 789 obf: bootstrap.rd._pwi
        method_3841() {
            return fields.field_4135;
        },

        // 789 obf: bootstrap.rd._pwj
        method_3842(arg0: number, arg1: number) {
            fields.field_4135[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_4133 !== undefined && arg0.field_4134 !== undefined) {
        fields.field_4133 = arg0.field_4133;
        fields.field_4134 = arg0.field_4134;
        if (arg0.field_4135 !== undefined) {
            fields.field_4135 = arg0.field_4135;
        } else {
            fields.field_4135 = [];
        }
    } else {
        throw new Error('1145 ');
    }
    return var1;
};
