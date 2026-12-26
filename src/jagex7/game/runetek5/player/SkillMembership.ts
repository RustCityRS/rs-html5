// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bdo._xkj
    field_2794: { id: 0 },
    // 822 obf: bootstrap.bdo._xkl
    field_2795: { id: 1 }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 obf: bootstrap.bdo.a
// 822 obf: bootstrap.bdo
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 822 obf: bootstrap.bdo.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
