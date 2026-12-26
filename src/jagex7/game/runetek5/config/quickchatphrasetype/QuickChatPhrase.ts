// 858 obf: bootstrap.ow

// 858 obf: bootstrap.ow.a
// 858 obf: bootstrap.ow
export const QuickChatPhrase = <TPhraseType,>(arg0?: {
    // 858 obf: bootstrap._qnf
    field_1846: number;
    // 858 obf: bootstrap._qng
    field_1847: TPhraseType;
    // 858 obf: bootstrap._qni
    field_1848?: number[];
}): {
    // 858 obf: bootstrap.ow._mvf
    method_2140(): number;

    // 858 obf: bootstrap.ow._qnc
    method_2141(): TPhraseType;

    // 858 obf: bootstrap.ow._qnd
    method_2142(): number[];

    // 858 obf: bootstrap.ow._qne
    setDynamicValue(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 858 obf: bootstrap._qnf
        field_1846: number;
        // 858 obf: bootstrap._qng
        field_1847: TPhraseType;
        // 858 obf: bootstrap._qni
        field_1848?: number[];
    }>;

    const var1: {
        // 858 obf: bootstrap.ow._mvf
        method_2140(): number;

        // 858 obf: bootstrap.ow._qnc
        method_2141(): TPhraseType;

        // 858 obf: bootstrap.ow._qnd
        method_2142(): number[];

        // 858 obf: bootstrap.ow._qne
        setDynamicValue(index: number, value: number): void;
    } = {
        // 858 obf: bootstrap.ow._mvf
        method_2140() {
            return fields.field_1846;
        },

        // 858 obf: bootstrap.ow._qnc
        method_2141() {
            return fields.field_1847;
        },

        // 858 obf: bootstrap.ow._qnd
        method_2142() {
            return fields.field_1848;
        },

        // 858 obf: bootstrap.ow._qne
        setDynamicValue(arg0: number, arg1: number) {
            fields.field_1848[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_1846 !== undefined && arg0.field_1847 !== undefined) {
        fields.field_1846 = arg0.field_1846;
        fields.field_1847 = arg0.field_1847;
        if (arg0.field_1848 !== undefined) {
            fields.field_1848 = arg0.field_1848;
        } else {
            fields.field_1848 = [];
        }
    } else {
        throw new Error('1593 ');
    }
    return var1;
};
