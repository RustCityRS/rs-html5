// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.eq._iqz
    field_2320: { serialID: 0 },
    // 780 obf: bootstrap.eq._nbc
    field_2358: { serialID: 1 },
    // 780 obf: bootstrap.eq._nbd
    field_2359: { serialID: 2 }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 obf: bootstrap.eq.a
// 780 obf: bootstrap.eq
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 780 obf: bootstrap.eq.b
const method_4434 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 780 obf: bootstrap.eq.getByID
VarTransmitLevel.getByID = method_4434;
