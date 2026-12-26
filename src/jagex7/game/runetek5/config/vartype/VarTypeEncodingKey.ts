// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bu._itr
    field_3490: { serialID: 1 },
    // 789 obf: bootstrap.bu._itt
    field_3491: { serialID: 2 },
    // 789 obf: bootstrap.bu._itv
    field_3492: { serialID: 3 },
    // 789 obf: bootstrap.bu._itx
    field_3493: { serialID: 4 },
    // 789 obf: bootstrap.bu._itz
    field_3494: { serialID: 5 },
    // 789 obf: bootstrap.bu._iub
    field_3495: { serialID: 7 },
    // 789 obf: bootstrap.bu._iud
    field_3496: { serialID: 110 }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 obf: bootstrap.bu.a
// 789 obf: bootstrap.bu
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 789 obf: bootstrap.bu.b
const method_4752 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 789 obf: bootstrap.bu.getByID
VarTypeEncodingKey.getByID = method_4752;
