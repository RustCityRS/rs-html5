// 789 obf: bootstrap.cad
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 789 obf: bootstrap.cad.a
const field_6260 = {
    // 789 obf: bootstrap.cad._pdq
    BASEVAR: { serialID: 1 },
    // 789 obf: bootstrap.cad._pds
    BITS: { serialID: 2 }
};

// 789 mapped synthetic type
type Entry = (typeof field_6260)[keyof typeof field_6260];

// 789 obf: bootstrap.cad.b
const method_4853 = (arg0: number): Entry | null => {
    for (const key of [field_6260.BASEVAR, field_6260.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 789 obf: bootstrap.cad.getByID
(
    field_6260 as typeof field_6260 & {
        // 789 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4853;

// 789 obf: bootstrap.cad
export const VarBitTypeEncodingKey = field_6260 as typeof field_6260 & {
    // 789 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
