// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bes._iqu
    field_3230: { serialID: 0 },
    // 783 obf: bootstrap.bes._nae
    field_3744: { serialID: 1 },
    // 783 obf: bootstrap.bes._naf
    field_3745: { serialID: 2 }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 obf: bootstrap.bes.a
// 783 obf: bootstrap.bes
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 783 obf: bootstrap.bes.b
const method_4914 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 783 obf: bootstrap.bes.getByID
VarTransmitLevel.getByID = method_4914;
