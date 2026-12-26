// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.kj.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 780 obf: bootstrap.kj.PERMANENT
    PERMANENT: { serialID: 1 },
    // 780 obf: bootstrap.kj._ult
    field_2789: { serialID: 2 }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 obf: bootstrap.kj.a
// 780 obf: bootstrap.kj
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 780 obf: bootstrap.kj.b
const method_4464 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 780 obf: bootstrap.kj.getByID
VarLifetime.getByID = method_4464;
