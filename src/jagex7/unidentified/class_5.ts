// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bci._fag
    field_1573: {
        serialID: 0,
        field_3467: -1,
        field_3468: false,
        field_3469: true
    },
    // 822 obf: bootstrap.bci._ivg
    field_3470: {
        serialID: 1,
        field_3467: 0,
        field_3468: true,
        field_3469: true
    },
    // 822 obf: bootstrap.bci._ivi
    field_3471: {
        serialID: 2,
        field_3467: 1,
        field_3468: true,
        field_3469: false
    },
    // 822 obf: bootstrap.bci._ivj
    field_3472: {
        serialID: 3,
        field_3467: 8,
        field_3468: true,
        field_3469: true
    },
    // 822 obf: bootstrap.bci._ivk
    field_3473: {
        serialID: 4,
        field_3467: 9,
        field_3468: false,
        field_3469: true
    },
    // 822 obf: bootstrap.bci._ivl
    field_3474: {
        serialID: 5,
        field_3467: 10,
        field_3468: true,
        field_3469: true
    }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 obf: bootstrap.bci.a
// 822 obf: bootstrap.bci
export const class_5 = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 822 obf: bootstrap.bci.b
const method_4853 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 822 obf: bootstrap.bci.getByID
class_5.getByID = method_4853;
