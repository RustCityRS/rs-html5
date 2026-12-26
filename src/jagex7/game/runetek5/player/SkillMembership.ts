// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.bls._xyk
    field_3342: { id: 0 },
    // 854 obf: bootstrap.bls._xym
    field_3343: { id: 1 }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 obf: bootstrap.bls.a
// 854 obf: bootstrap.bls
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 854 obf: bootstrap.bls.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
