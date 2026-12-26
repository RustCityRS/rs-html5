// 831 obf: bootstrap.bsl
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 831 obf: bootstrap.bsl.a
const field_6004 = {
    // 831 obf: bootstrap.bsl._psr
    BASEVAR: { serialID: 1 },
    // 831 obf: bootstrap.bsl._psu
    BITS: { serialID: 2 }
};

// 831 mapped synthetic type
type Entry = (typeof field_6004)[keyof typeof field_6004];

// 831 obf: bootstrap.bsl.b
const method_4777 = (arg0: number): Entry | null => {
    for (const key of [field_6004.BASEVAR, field_6004.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 831 obf: bootstrap.bsl.getByID
(
    field_6004 as typeof field_6004 & {
        // 831 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4777;

// 831 obf: bootstrap.bsl
export const VarBitTypeEncodingKey = field_6004 as typeof field_6004 & {
    // 831 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
