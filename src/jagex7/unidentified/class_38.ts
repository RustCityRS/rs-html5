// 854 obf: bootstrap.bms

// 854 obf: bootstrap.bms.a
// 854 obf: bootstrap.bms
export const class_38 = <TPhraseType,>(arg0?: {
    // 854 obf: bootstrap._qof
    field_2860: number;
    // 854 obf: bootstrap._qoh
    field_2861: TPhraseType;
    // 854 obf: bootstrap._qoi
    field_2862?: number[];
}): {
    // 854 obf: bootstrap.bms._mvh
    method_2326(): number;

    // 854 obf: bootstrap.bms._qob
    method_2327(): TPhraseType;

    // 854 obf: bootstrap.bms._qod
    method_2328(): number[];

    // 854 obf: bootstrap.bms._qoe
    method_2329(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 854 obf: bootstrap._qof
        field_2860: number;
        // 854 obf: bootstrap._qoh
        field_2861: TPhraseType;
        // 854 obf: bootstrap._qoi
        field_2862?: number[];
    }>;

    const var1: {
        // 854 obf: bootstrap.bms._mvh
        method_2326(): number;

        // 854 obf: bootstrap.bms._qob
        method_2327(): TPhraseType;

        // 854 obf: bootstrap.bms._qod
        method_2328(): number[];

        // 854 obf: bootstrap.bms._qoe
        method_2329(index: number, value: number): void;
    } = {
        // 854 obf: bootstrap.bms._mvh
        method_2326() {
            return fields.field_2860;
        },

        // 854 obf: bootstrap.bms._qob
        method_2327() {
            return fields.field_2861;
        },

        // 854 obf: bootstrap.bms._qod
        method_2328() {
            return fields.field_2862;
        },

        // 854 obf: bootstrap.bms._qoe
        method_2329(arg0: number, arg1: number) {
            fields.field_2862[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_2860 !== undefined && arg0.field_2861 !== undefined) {
        fields.field_2860 = arg0.field_2860;
        fields.field_2861 = arg0.field_2861;
        if (arg0.field_2862 !== undefined) {
            fields.field_2862 = arg0.field_2862;
        } else {
            fields.field_2862 = [];
        }
    } else {
        throw new Error('1729 ');
    }
    return var1;
};
