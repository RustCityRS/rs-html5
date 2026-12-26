// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bgm._wsk
    field_3177: { id: 0 },
    // 789 obf: bootstrap.bgm._wsm
    field_3178: { id: 1 }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 obf: bootstrap.bgm.a
// 789 obf: bootstrap.bgm
export const SkillMembership = records as typeof records & {
    getByID(id: number): Entry | undefined;
};

// 789 obf: bootstrap.bgm.getByID
SkillMembership.getByID = (id: number): Entry | undefined => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return undefined;
};
