// 780 obf: bootstrap.bn
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 780 obf: bootstrap.bn.a
const field_5404 = {
    // 780 obf: bootstrap.bn._owv
    BASEVAR: { serialID: 1 },
    // 780 obf: bootstrap.bn._owx
    BITS: { serialID: 2 }
};

// 780 mapped synthetic type
type Entry = (typeof field_5404)[keyof typeof field_5404];

// 780 obf: bootstrap.bn.b
const method_4458 = (arg0: number): Entry | null => {
    for (const key of [field_5404.BASEVAR, field_5404.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 780 obf: bootstrap.bn.getByID
(
    field_5404 as typeof field_5404 & {
        // 780 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4458;

// 780 obf: bootstrap.bn
export const VarBitTypeEncodingKey = field_5404 as typeof field_5404 & {
    // 780 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
