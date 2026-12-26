// 854 obf: bootstrap.bev
export type VarBitTypeEncodingKey = NonNullable<ReturnType<typeof VarBitTypeEncodingKey.getByID>>;

// 854 obf: bootstrap.bev.a
const field_6162 = {
    // 854 obf: bootstrap.bev._pui
    BASEVAR: { serialID: 1 },
    // 854 obf: bootstrap.bev._puj
    BITS: { serialID: 2 }
};

// 854 mapped synthetic type
type Entry = (typeof field_6162)[keyof typeof field_6162];

// 854 obf: bootstrap.bev.b
const method_4851 = (arg0: number): Entry | null => {
    for (const key of [field_6162.BASEVAR, field_6162.BITS]) {
        if (key.serialID === arg0) {
            return key;
        }
    }
    return null;
};
// 854 obf: bootstrap.bev.getByID
(
    field_6162 as typeof field_6162 & {
        // 854 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4851;

// 854 obf: bootstrap.bev
export const VarBitTypeEncodingKey = field_6162 as typeof field_6162 & {
    // 854 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
