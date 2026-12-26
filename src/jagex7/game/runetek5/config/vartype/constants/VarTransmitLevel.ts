// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.ri._jbw
    field_3214: { serialID: 0 },
    // 854 obf: bootstrap.ri._nug
    field_3432: { serialID: 1 },
    // 854 obf: bootstrap.ri._nuh
    field_3433: { serialID: 2 }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 obf: bootstrap.ri.a
// 854 obf: bootstrap.ri
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 854 obf: bootstrap.ri.b
const method_4852 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 854 obf: bootstrap.ri.getByID
VarTransmitLevel.getByID = method_4852;
