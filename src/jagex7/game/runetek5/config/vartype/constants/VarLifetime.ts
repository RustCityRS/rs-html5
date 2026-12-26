// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.zu.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 855 obf: bootstrap.zu.PERMANENT
    PERMANENT: { serialID: 1 },
    // 855 obf: bootstrap.zu._waj
    field_2783: { serialID: 2 }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 obf: bootstrap.zu.a
// 855 obf: bootstrap.zu
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 855 obf: bootstrap.zu.b
const method_4753 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 855 obf: bootstrap.zu.getByID
VarLifetime.getByID = method_4753;
