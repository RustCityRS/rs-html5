// 822 obf: bootstrap.bv

// 822 obf: bootstrap.bv.a
// 822 obf: bootstrap.bv
export const class_70 = <TPhraseType,>(arg0?: {
    // 822 obf: bootstrap._qfj
    field_3488: number;
    // 822 obf: bootstrap._qfl
    field_3489: TPhraseType;
    // 822 obf: bootstrap._qfn
    field_3490?: number[];
}): {
    // 822 obf: bootstrap.bv._mqg
    method_3381(): number;

    // 822 obf: bootstrap.bv._qfe
    method_3382(): TPhraseType;

    // 822 obf: bootstrap.bv._qff
    method_3383(): number[];

    // 822 obf: bootstrap.bv._qfh
    method_3384(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 822 obf: bootstrap._qfj
        field_3488: number;
        // 822 obf: bootstrap._qfl
        field_3489: TPhraseType;
        // 822 obf: bootstrap._qfn
        field_3490?: number[];
    }>;

    const var1: {
        // 822 obf: bootstrap.bv._mqg
        method_3381(): number;

        // 822 obf: bootstrap.bv._qfe
        method_3382(): TPhraseType;

        // 822 obf: bootstrap.bv._qff
        method_3383(): number[];

        // 822 obf: bootstrap.bv._qfh
        method_3384(index: number, value: number): void;
    } = {
        // 822 obf: bootstrap.bv._mqg
        method_3381() {
            return fields.field_3488;
        },

        // 822 obf: bootstrap.bv._qfe
        method_3382() {
            return fields.field_3489;
        },

        // 822 obf: bootstrap.bv._qff
        method_3383() {
            return fields.field_3490;
        },

        // 822 obf: bootstrap.bv._qfh
        method_3384(arg0: number, arg1: number) {
            fields.field_3490[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_3488 !== undefined && arg0.field_3489 !== undefined) {
        fields.field_3488 = arg0.field_3488;
        fields.field_3489 = arg0.field_3489;
        if (arg0.field_3490 !== undefined) {
            fields.field_3490 = arg0.field_3490;
        } else {
            fields.field_3490 = [];
        }
    } else {
        throw new Error('1462 ');
    }
    return var1;
};
