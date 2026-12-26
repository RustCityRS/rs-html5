// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.bdh._irp
    field_2653: { serialID: 1 },
    // 780 obf: bootstrap.bdh._irr
    field_2654: { serialID: 2 },
    // 780 obf: bootstrap.bdh._irt
    field_2655: { serialID: 3 },
    // 780 obf: bootstrap.bdh._irv
    field_2656: { serialID: 4 },
    // 780 obf: bootstrap.bdh._irx
    field_2657: { serialID: 5 },
    // 780 obf: bootstrap.bdh._iry
    field_2658: { serialID: 7 },
    // 780 obf: bootstrap.bdh._irz
    field_2659: { serialID: 110 }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 obf: bootstrap.bdh.a
// 780 obf: bootstrap.bdh
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 780 obf: bootstrap.bdh.b
const method_4448 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 780 obf: bootstrap.bdh.getByID
VarTypeEncodingKey.getByID = method_4448;
