// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.tv.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 858 obf: bootstrap.tv.PERMANENT
    PERMANENT: { serialID: 1 },
    // 858 obf: bootstrap.tv._vzz
    SERVERPERMANENT: { serialID: 2 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 obf: bootstrap.tv.a
// 858 obf: bootstrap.tv
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 858 obf: bootstrap.tv.b
const method_4033 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 858 obf: bootstrap.tv.getByID
VarLifetime.getByID = method_4033;
