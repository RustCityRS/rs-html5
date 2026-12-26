// 855 obf: bootstrap.buf
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 855 obf: bootstrap.buf.a
const field_6113 = {
    // 855 obf: bootstrap.buf._pup
    BASEVAR: { serialID: 1 },
    // 855 obf: bootstrap.buf._pur
    BITS: { serialID: 2 }
};

// 855 mapped synthetic type
type Entry = (typeof field_6113)[keyof typeof field_6113];

// 855 obf: bootstrap.buf.b
const method_4894 = (arg0: number): Entry | null => {
    for (const key of [field_6113.BASEVAR, field_6113.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 855 obf: bootstrap.buf.getByID
(
    field_6113 as typeof field_6113 & {
        // 855 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4894;

// 855 obf: bootstrap.buf
export const VarBitTypeEncodingKey = field_6113 as typeof field_6113 & {
    // 855 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
