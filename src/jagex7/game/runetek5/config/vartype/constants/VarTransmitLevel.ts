// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.vm._ita
    field_3110: { serialID: 0 },
    // 789 obf: bootstrap.vm._nhv
    field_3995: { serialID: 1 },
    // 789 obf: bootstrap.vm._nhx
    field_3996: { serialID: 2 }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 obf: bootstrap.vm.a
// 789 obf: bootstrap.vm
export const VarTransmitLevel = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 789 obf: bootstrap.vm.b
const method_5066 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 789 obf: bootstrap.vm.getByID
VarTransmitLevel.getByID = method_5066;
