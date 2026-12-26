// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.cy.TEMPORARY
    TEMPORARY: { serialID: 0 },
    // 854 obf: bootstrap.cy.PERMANENT
    PERMANENT: { serialID: 1 },
    // 854 obf: bootstrap.cy._wbe
    field_3398: { serialID: 2 }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 obf: bootstrap.cy.a
// 854 obf: bootstrap.cy
export const VarLifetime = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 854 obf: bootstrap.cy.b
const method_4838 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 854 obf: bootstrap.cy.getByID
VarLifetime.getByID = method_4838;
