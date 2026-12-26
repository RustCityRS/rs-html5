// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.xu._jbw
    field_2249: { serialID: 0 },
    // 855 obf: bootstrap.xu._nul
    field_2995: { serialID: 1 },
    // 855 obf: bootstrap.xu._nun
    field_2996: { serialID: 2 }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 obf: bootstrap.xu.a
// 855 obf: bootstrap.xu
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 855 obf: bootstrap.xu.b
const method_4776 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 855 obf: bootstrap.xu.getByID
VarTransmitLevel.getByID = method_4776;
