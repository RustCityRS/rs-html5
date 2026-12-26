// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.cbh._xzn
    field_3604: { id: 0 },
    // 855 obf: bootstrap.cbh._xzp
    field_3605: { id: 1 }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 obf: bootstrap.cbh.a
// 855 obf: bootstrap.cbh
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 855 obf: bootstrap.cbh.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
