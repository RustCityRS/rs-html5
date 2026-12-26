// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bjg._wez
    field_3053: { id: 0 },
    // 783 obf: bootstrap.bjg._wfb
    field_3054: { id: 1 }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 obf: bootstrap.bjg.a
// 783 obf: bootstrap.bjg
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 783 obf: bootstrap.bjg.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
