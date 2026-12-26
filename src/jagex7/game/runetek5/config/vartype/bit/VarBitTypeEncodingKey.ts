// 822 obf: bootstrap.bxm
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 822 obf: bootstrap.bxm.a
const field_6308 = {
    // 822 obf: bootstrap.bxm._plm
    BASEVAR: { serialID: 1 },
    // 822 obf: bootstrap.bxm._pln
    BITS: { serialID: 2 }
};

// 822 mapped synthetic type
type Entry = (typeof field_6308)[keyof typeof field_6308];

// 822 obf: bootstrap.bxm.b
const method_4924 = (arg0: number): Entry | null => {
    for (const key of [field_6308.BASEVAR, field_6308.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 822 obf: bootstrap.bxm.getByID
(
    field_6308 as typeof field_6308 & {
        // 822 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4924;

// 822 obf: bootstrap.bxm
export const VarBitTypeEncodingKey = field_6308 as typeof field_6308 & {
    // 822 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
