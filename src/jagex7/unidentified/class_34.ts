// 831 obf: bootstrap.bla

// 831 obf: bootstrap.bla.a
// 831 obf: bootstrap.bla
export const class_34 = <TPhraseType,>(arg0?: {
    // 831 obf: bootstrap._qmu
    field_2974: number;
    // 831 obf: bootstrap._qmv
    field_2975: TPhraseType;
    // 831 obf: bootstrap._qmw
    field_2976?: number[];
}): {
    // 831 obf: bootstrap.bla._mww
    method_1976(): number;

    // 831 obf: bootstrap.bla._qmp
    method_2501(): TPhraseType;

    // 831 obf: bootstrap.bla._qmr
    method_2502(): number[];

    // 831 obf: bootstrap.bla._qms
    method_2503(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 831 obf: bootstrap._qmu
        field_2974: number;
        // 831 obf: bootstrap._qmv
        field_2975: TPhraseType;
        // 831 obf: bootstrap._qmw
        field_2976?: number[];
    }>;

    const var1: {
        // 831 obf: bootstrap.bla._mww
        method_1976(): number;

        // 831 obf: bootstrap.bla._qmp
        method_2501(): TPhraseType;

        // 831 obf: bootstrap.bla._qmr
        method_2502(): number[];

        // 831 obf: bootstrap.bla._qms
        method_2503(index: number, value: number): void;
    } = {
        // 831 obf: bootstrap.bla._mww
        method_1976() {
            return fields.field_2974;
        },

        // 831 obf: bootstrap.bla._qmp
        method_2501() {
            return fields.field_2975;
        },

        // 831 obf: bootstrap.bla._qmr
        method_2502() {
            return fields.field_2976;
        },

        // 831 obf: bootstrap.bla._qms
        method_2503(arg0: number, arg1: number) {
            fields.field_2976[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_2974 !== undefined && arg0.field_2975 !== undefined) {
        fields.field_2974 = arg0.field_2974;
        fields.field_2975 = arg0.field_2975;
        if (arg0.field_2976 !== undefined) {
            fields.field_2976 = arg0.field_2976;
        } else {
            fields.field_2976 = [];
        }
    } else {
        throw new Error('724 ');
    }
    return var1;
};
