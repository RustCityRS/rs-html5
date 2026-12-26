// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bci._ewr
    field_1405: {
        serialID: 0,
        field_4172: -1,
        field_4173: false,
        field_4174: true
    },
    // 789 obf: bootstrap.bci._iqh
    field_4175: {
        serialID: 1,
        field_4172: 0,
        field_4173: true,
        field_4174: true
    },
    // 789 obf: bootstrap.bci._iqj
    field_4176: {
        serialID: 2,
        field_4172: 1,
        field_4173: true,
        field_4174: false
    },
    // 789 obf: bootstrap.bci._iqk
    field_4177: {
        serialID: 3,
        field_4172: 8,
        field_4173: true,
        field_4174: true
    },
    // 789 obf: bootstrap.bci._iqm
    field_4178: {
        serialID: 4,
        field_4172: 9,
        field_4173: false,
        field_4174: true
    },
    // 789 obf: bootstrap.bci._iqn
    field_4179: {
        serialID: 5,
        field_4172: 10,
        field_4173: true,
        field_4174: true
    }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 obf: bootstrap.bci.a
// 789 obf: bootstrap.bci
export const class_12 = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 789 obf: bootstrap.bci.b
const method_5221 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 789 obf: bootstrap.bci.getByID
class_12.getByID = method_5221;
