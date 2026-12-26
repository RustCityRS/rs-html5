// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.yb.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 822 obf: bootstrap.yb.PERMANENT
    PERMANENT: { serialID: 1 },
    // 822 obf: bootstrap.yb._voe
    field_3350: { serialID: 2 }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 obf: bootstrap.yb.a
// 822 obf: bootstrap.yb
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 822 obf: bootstrap.yb.b
const method_4799 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 822 obf: bootstrap.yb.getByID
VarLifetime.getByID = method_4799;
