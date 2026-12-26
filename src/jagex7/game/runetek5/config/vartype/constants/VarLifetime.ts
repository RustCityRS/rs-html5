// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.io.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 783 obf: bootstrap.io.PERMANENT
    PERMANENT: { serialID: 1 },
    // 783 obf: bootstrap.io._ump
    field_3057: { serialID: 2 }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 obf: bootstrap.io.a
// 783 obf: bootstrap.io
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 783 obf: bootstrap.io.b
const method_4575 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 783 obf: bootstrap.io.getByID
VarLifetime.getByID = method_4575;
