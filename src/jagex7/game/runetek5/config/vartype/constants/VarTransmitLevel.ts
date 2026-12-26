// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.lm._jbu
    field_1602: { serialID: 0 },
    // 858 obf: bootstrap.lm._nuh
    ON_SET_DIFFERENT: { serialID: 1 },
    // 858 obf: bootstrap.lm._nui
    ON_SET_ALWAYS: { serialID: 2 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 obf: bootstrap.lm.a
// 858 obf: bootstrap.lm
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 858 obf: bootstrap.lm.b
const method_3504 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 858 obf: bootstrap.lm.getByID
VarTransmitLevel.getByID = method_3504;
