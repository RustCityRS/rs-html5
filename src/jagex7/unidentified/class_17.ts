// 780 obf: bootstrap.bdz

// 780 obf: bootstrap.bdz.a
// 780 obf: bootstrap.bdz
export const class_17 = <TPhraseType,>(arg0?: {
    // 780 obf: bootstrap._poc
    field_3476: number;
    // 780 obf: bootstrap._poe
    field_3477: TPhraseType;
    // 780 obf: bootstrap._pog
    field_3478?: number[];
}): {
    // 780 obf: bootstrap.bdz._mhd
    method_1812(): number;

    // 780 obf: bootstrap.bdz._pnx
    method_3143(): TPhraseType;

    // 780 obf: bootstrap.bdz._pnz
    method_3144(): number[];

    // 780 obf: bootstrap.bdz._poa
    method_3145(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 780 obf: bootstrap._poc
        field_3476: number;
        // 780 obf: bootstrap._poe
        field_3477: TPhraseType;
        // 780 obf: bootstrap._pog
        field_3478?: number[];
    }>;

    const var1: {
        // 780 obf: bootstrap.bdz._mhd
        method_1812(): number;

        // 780 obf: bootstrap.bdz._pnx
        method_3143(): TPhraseType;

        // 780 obf: bootstrap.bdz._pnz
        method_3144(): number[];

        // 780 obf: bootstrap.bdz._poa
        method_3145(index: number, value: number): void;
    } = {
        // 780 obf: bootstrap.bdz._mhd
        method_1812() {
            return fields.field_3476;
        },

        // 780 obf: bootstrap.bdz._pnx
        method_3143() {
            return fields.field_3477;
        },

        // 780 obf: bootstrap.bdz._pnz
        method_3144() {
            return fields.field_3478;
        },

        // 780 obf: bootstrap.bdz._poa
        method_3145(arg0: number, arg1: number) {
            fields.field_3478[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_3476 !== undefined && arg0.field_3477 !== undefined) {
        fields.field_3476 = arg0.field_3476;
        fields.field_3477 = arg0.field_3477;
        if (arg0.field_3478 !== undefined) {
            fields.field_3478 = arg0.field_3478;
        } else {
            fields.field_3478 = [];
        }
    } else {
        throw new Error('1320 ');
    }
    return var1;
};
