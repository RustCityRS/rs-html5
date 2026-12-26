// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bqv._xyt
    FREE: { id: 0 },
    // 858 obf: bootstrap.bqv._xyv
    MEMBERS: { id: 1 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 obf: bootstrap.bqv.a
// 858 obf: bootstrap.bqv
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 858 obf: bootstrap.bqv.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
