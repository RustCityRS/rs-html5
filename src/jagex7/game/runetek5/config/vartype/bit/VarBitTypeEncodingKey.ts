// 858 obf: bootstrap.bsu
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 858 obf: bootstrap.bsu.a
const field_3034 = {
    // 858 obf: bootstrap.bsu._ptp
    BASEVAR: { serialID: 1 },
    // 858 obf: bootstrap.bsu._ptr
    BITS: { serialID: 2 }
};

// 858 mapped synthetic type
type Entry = (typeof field_3034)[keyof typeof field_3034];

// 858 obf: bootstrap.bsu.b
const method_3114 = (arg0: number): Entry | null => {
    for (const key of [field_3034.BASEVAR, field_3034.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 858 obf: bootstrap.bsu.getByID
(
    field_3034 as typeof field_3034 & {
        // 858 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_3114;

// 858 obf: bootstrap.bsu
export const VarBitTypeEncodingKey = field_3034 as typeof field_3034 & {
    // 858 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
