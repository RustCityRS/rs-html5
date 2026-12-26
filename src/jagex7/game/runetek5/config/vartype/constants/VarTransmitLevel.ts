// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bjk._jea
    field_3327: { serialID: 0 },
    // 831 obf: bootstrap.bjk._nvg
    field_3328: { serialID: 1 },
    // 831 obf: bootstrap.bjk._nvi
    field_3329: { serialID: 2 }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 obf: bootstrap.bjk.a
// 831 obf: bootstrap.bjk
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 831 obf: bootstrap.bjk.b
const method_4792 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 831 obf: bootstrap.bjk.getByID
VarTransmitLevel.getByID = method_4792;
