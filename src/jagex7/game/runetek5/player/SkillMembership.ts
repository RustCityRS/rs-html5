// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.wn._xva
    field_3172: { id: 0 },
    // 831 obf: bootstrap.wn._xvb
    field_3173: { id: 1 }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 obf: bootstrap.wn.a
// 831 obf: bootstrap.wn
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 831 obf: bootstrap.wn.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
