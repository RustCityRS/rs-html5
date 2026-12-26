// 783 obf: bootstrap.bvh
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 783 obf: bootstrap.bvh.a
const field_6266 = {
    // 783 obf: bootstrap.bvh._owe
    BASEVAR: { serialID: 1 },
    // 783 obf: bootstrap.bvh._owf
    BITS: { serialID: 2 }
};

// 783 mapped synthetic type
type Entry = (typeof field_6266)[keyof typeof field_6266];

// 783 obf: bootstrap.bvh.b
const method_4956 = (arg0: number): Entry | null => {
    for (const key of [field_6266.BASEVAR, field_6266.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 783 obf: bootstrap.bvh.getByID
(
    field_6266 as typeof field_6266 & {
        // 783 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4956;

// 783 obf: bootstrap.bvh
export const VarBitTypeEncodingKey = field_6266 as typeof field_6266 & {
    // 783 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
