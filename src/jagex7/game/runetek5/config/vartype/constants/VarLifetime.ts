// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bmq.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 831 obf: bootstrap.bmq.PERMANENT
    PERMANENT: { serialID: 1 },
    // 831 obf: bootstrap.bmq._vye
    field_4129: { serialID: 2 }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 obf: bootstrap.bmq.a
// 831 obf: bootstrap.bmq
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 831 obf: bootstrap.bmq.b
const method_5064 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 831 obf: bootstrap.bmq.getByID
VarLifetime.getByID = method_5064;
