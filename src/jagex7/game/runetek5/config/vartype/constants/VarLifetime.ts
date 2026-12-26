// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bql.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 789 obf: bootstrap.bql.PERMANENT
    PERMANENT: { serialID: 1 },
    // 789 obf: bootstrap.bql._uys
    field_3176: { serialID: 2 }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 obf: bootstrap.bql.a
// 789 obf: bootstrap.bql
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 789 obf: bootstrap.bql.b
const method_4656 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 789 obf: bootstrap.bql.getByID
VarLifetime.getByID = method_4656;
