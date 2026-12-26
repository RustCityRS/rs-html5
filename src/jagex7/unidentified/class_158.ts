// 783 obf: bootstrap.vx

// 783 obf: bootstrap.vx.a
// 783 obf: bootstrap.vx
export const class_158 = <TPhraseType,>(arg0?: {
    // 783 obf: bootstrap._poc
    field_3687: number;
    // 783 obf: bootstrap._poe
    field_3688: TPhraseType;
    // 783 obf: bootstrap._pog
    field_3689?: number[];
}): {
    // 783 obf: bootstrap.vx._mgn
    method_3447(): number;

    // 783 obf: bootstrap.vx._pnz
    method_3448(): TPhraseType;

    // 783 obf: bootstrap.vx._poa
    method_3449(): number[];

    // 783 obf: bootstrap.vx._pob
    method_3450(index: number, value: number): void;
} => {
    const fields = {} as Required<{
        // 783 obf: bootstrap._poc
        field_3687: number;
        // 783 obf: bootstrap._poe
        field_3688: TPhraseType;
        // 783 obf: bootstrap._pog
        field_3689?: number[];
    }>;

    const var1: {
        // 783 obf: bootstrap.vx._mgn
        method_3447(): number;

        // 783 obf: bootstrap.vx._pnz
        method_3448(): TPhraseType;

        // 783 obf: bootstrap.vx._poa
        method_3449(): number[];

        // 783 obf: bootstrap.vx._pob
        method_3450(index: number, value: number): void;
    } = {
        // 783 obf: bootstrap.vx._mgn
        method_3447() {
            return fields.field_3687;
        },

        // 783 obf: bootstrap.vx._pnz
        method_3448() {
            return fields.field_3688;
        },

        // 783 obf: bootstrap.vx._poa
        method_3449() {
            return fields.field_3689;
        },

        // 783 obf: bootstrap.vx._pob
        method_3450(arg0: number, arg1: number) {
            fields.field_3689[arg0] = arg1;
        }
    };
    if (arg0 !== undefined && arg0.field_3687 !== undefined && arg0.field_3688 !== undefined) {
        fields.field_3687 = arg0.field_3687;
        fields.field_3688 = arg0.field_3688;
        if (arg0.field_3689 !== undefined) {
            fields.field_3689 = arg0.field_3689;
        } else {
            fields.field_3689 = [];
        }
    } else {
        throw new Error('1604 ');
    }
    return var1;
};
