// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.brl._wek
    field_4004: { id: 0 },
    // 780 obf: bootstrap.brl._wem
    field_4005: { id: 1 }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 obf: bootstrap.brl.a
// 780 obf: bootstrap.brl
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 780 obf: bootstrap.brl.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
