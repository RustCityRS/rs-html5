// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bld._jet
    field_3175: { serialID: 1 },
    // 831 obf: bootstrap.bld._jeu
    field_3176: { serialID: 2 },
    // 831 obf: bootstrap.bld._jew
    field_3177: { serialID: 3 },
    // 831 obf: bootstrap.bld._jey
    field_3178: { serialID: 4 },
    // 831 obf: bootstrap.bld._jez
    field_3179: { serialID: 5 },
    // 831 obf: bootstrap.bld._jfa
    field_3180: { serialID: 7 },
    // 831 obf: bootstrap.bld._jfc
    field_3181: { serialID: 110 }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 obf: bootstrap.bld.a
// 831 obf: bootstrap.bld
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 831 obf: bootstrap.bld.b
const method_4783 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 831 obf: bootstrap.bld.getByID
VarTypeEncodingKey.getByID = method_4783;
