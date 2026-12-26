// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.ow._iyf
    field_3374: { serialID: 0 },
    // 822 obf: bootstrap.ow._npp
    field_3375: { serialID: 1 },
    // 822 obf: bootstrap.ow._npq
    field_3376: { serialID: 2 }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 obf: bootstrap.ow.a
// 822 obf: bootstrap.ow
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 822 obf: bootstrap.ow.b
const method_4820 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 822 obf: bootstrap.ow.getByID
VarTransmitLevel.getByID = method_4820;
